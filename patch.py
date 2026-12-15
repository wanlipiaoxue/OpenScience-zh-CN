"""Offline Chinese UI patch for the Windows OpenScience 2.0.154 desktop build."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import struct
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
STOCK = "918868963451ce108307bb495b50af86b7a53709c0cb38ae7923fc033074d79e"
PATCHED = "a7bf9e7b5e416cc7c0860ed7a3be1db2c51f0d811240eac36f0dcee8fd967c2f"
BACKUP = "app.asar.zh-CN-2.0.154.original"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def encode(obj):
    return json.dumps(obj, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def overlay():
    src = read("localize.cjs")
    for tag, filename in [("SETTINGS", "panel-zh.json"), ("LIBRARY", "library.json")]:
        token = "/*" + tag + "_JSON*/{}"
        if src.count(token) != 1:
            raise ValueError("补丁模板标记无效")
        data = json.loads(read(filename))
        value = (encode(data).decode("utf-8") if tag == "SETTINGS"
                 else json.dumps(data, ensure_ascii=False, indent=2))
        src = src.replace(token, value)
    # The tested Windows preload uses CRLF regardless of Git checkout settings.
    return src.replace("\n", "\r\n").encode("utf-8")


def menu(data):
    src = data.decode("utf-8")
    for en, zh in zip(["New Window", "File", "Edit", "View", "Quit"],
                      ["新建窗口", "文件", "编辑", "视图", "退出"]):
        src = src.replace('label: "' + en + '"', 'label: "' + zh + '"')
    roles = "undo redo cut copy paste selectAll resetZoom zoomIn zoomOut togglefullscreen"
    labels = "撤销 重做 剪切 复制 粘贴 全选 重置缩放 放大 缩小 切换全屏"
    for role, label in zip(roles.split(), labels.split()):
        src = src.replace('{ role: "' + role + '" }',
                          '{ role: "' + role + '", label: "' + label + '" }')
    src = src.replace('{ role: "windowMenu" }',
                      '{ label: "窗口", submenu: [{role:"minimize",label:"最小化"},'
                      '{role:"zoom",label:"缩放"},{role:"close",label:"关闭窗口"}] }')
    return src.encode("utf-8")


def entries(node, prefix=""):
    for name, item in node["files"].items():
        if "files" in item:
            yield from entries(item, prefix + name + "/")
        elif "offset" in item:
            yield prefix + name, item


def build(raw):
    if sha(raw) != STOCK:
        raise ValueError("资源不是已验证的原版，拒绝写入。")
    _, size, _, length = struct.unpack_from("<4I", raw)
    header = json.loads(raw[16:16 + length])
    body = bytearray()
    for name, item in sorted(entries(header), key=lambda pair: int(pair[1]["offset"])):
        pos = 8 + size + int(item["offset"])
        data = raw[pos:pos + item["size"]]
        if name == "src/preload.cjs":
            data += b"\n" + overlay()
        elif name == "src/main.mjs":
            data = menu(data)
        item.update(offset=str(len(body)), size=len(data))
        if "integrity" in item:
            q = item["integrity"]
            step = q["blockSize"]
            q.update(hash=sha(data), blocks=[sha(data[i:i + step])
                                            for i in range(0, len(data), step)])
        body.extend(data)
    meta = encode(header)
    padded = meta + b"\0" * (-len(meta) % 4)
    result = struct.pack("<4I", 4, len(padded) + 8, len(padded) + 4, len(meta)) + padded + body
    if sha(result) != PATCHED:
        raise ValueError("生成的补丁校验失败。请使用同一发行版的完整文件。")
    return result


def apply_action(target, action):
    backup = target.with_name(BACKUP)
    if target.is_symlink() or backup.is_symlink():
        raise ValueError("请使用普通文件，不能使用符号链接。")
    raw = target.read_bytes()
    digest = sha(raw)
    if digest not in (STOCK, PATCHED):
        raise ValueError("未知版本或已修改的资源，未写入。SHA-256 " + digest)
    print("原版" if digest == STOCK else "已汉化", target, digest)
    if action == "check":
        if digest == STOCK:
            build(raw)
            print("可生成已核验的汉化版本。")
        else:
            print("原版备份有效。" if backup.is_file() and sha(backup.read_bytes()) == STOCK
                  else "未找到有效的配套备份。")
        return
    if (action == "install") == (digest == PATCHED):
        print("已是目标状态，无需写入。")
        return
    if action == "install":
        result = build(raw)
        if not backup.exists():
            with backup.open("xb") as stream:
                stream.write(raw)
                stream.flush()
                os.fsync(stream.fileno())
    if not backup.is_file() or sha(backup.read_bytes()) != STOCK:
        raise ValueError("缺少有效原版备份，未替换资源。")
    if action == "restore":
        result = backup.read_bytes()
    expected = PATCHED if action == "install" else STOCK
    with tempfile.NamedTemporaryFile(dir=target.parent, prefix=".zh-stage-", delete=False) as tmp:
        staged = Path(tmp.name)
        tmp.write(result)
        tmp.flush()
        os.fsync(tmp.fileno())
    try:
        if sha(staged.read_bytes()) != expected or sha(target.read_bytes()) != digest:
            raise ValueError("写入前校验失败，原文件未替换。")
        os.replace(staged, target)
    finally:
        if staged.exists():
            staged.unlink()
    if sha(target.read_bytes()) != expected:
        raise ValueError("写入后校验失败，请保留备份并检查安装目录。")
    print("安装完成。" if action == "install" else "已恢复原版。", "备份", backup)


def main():
    parser = argparse.ArgumentParser(description="OpenScience 2.0.154 Windows 简体中文补丁")
    parser.add_argument("action", choices=["check", "install", "restore"])
    parser.add_argument("--app-dir", type=Path, help="包含 openscience.exe 的安装目录")
    args = parser.parse_args()
    if sys.platform != "win32":
        raise ValueError("仅支持已验证的 Windows 桌面版本。")
    base = args.app_dir or Path(os.environ["LOCALAPPDATA"]) / "Programs" / "openscience"
    if args.action != "check":
        tasklist = Path(os.environ["SystemRoot"]) / "System32" / "tasklist.exe"
        output = subprocess.check_output([str(tasklist), "/FI", "IMAGENAME eq openscience.exe",
                                          "/FO", "CSV", "/NH"])
        if b'openscience.exe' in output.lower():
            raise ValueError("请先正常退出 OpenScience，等待相关进程结束后再操作。")
    apply_action(base / "resources" / "app.asar", args.action)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, subprocess.SubprocessError) as exc:
        print("操作中止。", exc, file=sys.stderr)
        sys.exit(1)
