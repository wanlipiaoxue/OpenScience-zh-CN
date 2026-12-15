// OpenScience 2.0.154, desktop UI strings only, local workspace only. Unofficial Chinese language overlay.
;(() => {
  if (location.hostname !== '127.0.0.1' || window.top !== window) return
  const phrases = new Map(Object.entries({
    'Quick access':'快速访问','Quick Access':'快速访问','New project':'新建项目','New Project':'新建项目',
    'Open project':'打开项目','Open Project':'打开项目','Recent projects':'最近的项目','Search projects':'搜索项目',
    'Search projects...':'搜索项目…','Search projects…':'搜索项目…','No projects yet':'暂无项目',
    'New window':'新建窗口','New session':'新建会话','New chat':'新建对话','Projects':'项目',
    'Settings':'设置','Models':'模型','New task':'新建任务','Open folder':'打开文件夹',
    'Open file':'打开文件','Add folder':'添加文件夹','Copy path':'复制路径','Copy link':'复制链接',
    'Copy code':'复制代码','Copy message':'复制消息','Copy as Markdown':'复制为 Markdown',
    'Connect a provider':'连接服务提供商','Connect provider':'连接服务提供商','Add provider':'添加服务提供商',
    'Manage models':'管理模型','Select model':'选择模型','Search models':'搜索模型',
    'Search models...':'搜索模型…','Search models…':'搜索模型…','No models found':'未找到模型',
    'Price & limits':'价格与限制','Pricing & limits':'价格与限制','Context window':'上下文窗口',
    'Reasoning':'推理','Reasoning effort':'推理强度','Reasoning Effort':'推理强度',
    'Low':'低','Medium':'中','High':'高','Extra high':'极高','Extra High':'极高','XHigh':'极高',
    'Fast mode':'快速模式','Fast':'快速','Standard':'标准','Ultrafast':'极速','Default':'默认',
    'Temperature':'采样温度','Latest':'最新','Pinned':'已置顶','Pin model':'置顶模型','Unpin model':'取消置顶模型',
    'Input':'输入','Output':'输出','Cached input':'缓存输入','Cache read':'缓存读取','Max output':'最大输出',
    'Wallet maximum input and output rates':'钱包最高输入与输出费率','Wallet rates':'钱包费率',
    'Catalog estimate · billed by your provider':'目录估价 · 由服务提供商计费',
    'Included with an eligible ChatGPT subscription.':'符合条件的 ChatGPT 订阅已包含此模型。',
    'Usage-based pricing. Rates update from your account.':'按用量计费，费率随账号信息更新。',
    'ChatGPT subscription':'ChatGPT 订阅','Sign in with ChatGPT':'使用 ChatGPT 登录',
    'Connected':'已连接','Disconnected':'未连接','Sign in':'登录','Sign out':'退出登录',
    'Open settings':'打开设置','Show more':'显示更多','Show less':'收起','Close':'关闭',
    'Cancel':'取消','Confirm':'确认','Save':'保存','Done':'完成','Edit':'编辑','Retry':'重试',
    'Delete':'删除','Rename':'重命名','Refresh':'刷新','Search':'搜索','Back':'返回','Next':'下一步',
    'Send':'发送','Stop':'停止','Attach files':'添加附件','Add files':'添加文件','Expand':'展开',
    'Collapse':'折叠','Toggle sidebar':'切换侧边栏','Open sidebar':'展开侧边栏','Close sidebar':'收起侧边栏',
    'New':'新建','Creating…':'正在创建…','Import':'导入','Customize':'自定义','Workspace':'工作区',
    'Files':'文件','Terminal':'终端','Compute':'算力','Autoresearch':'自动研究','Sessions':'会话','No sessions yet.':'暂无会话。',
    'Start a session':'新建会话','New research':'新建研究','From Claude Code or Codex':'从 Claude Code 或 Codex 导入',
    'Import a Claude Code or Codex conversation':'导入 Claude Code 或 Codex 对话','Files, messages, and actions':'文件、消息和操作',
    'Search this project':'搜索此项目','Customize OpenScience':'自定义 OpenScience','Project files':'项目文件',
    'Open project files':'打开项目文件','Project shell':'项目终端','Open project terminal':'打开项目终端',
    'Runtimes and jobs':'运行环境与作业','Open project compute':'查看项目算力','Studies and tracked runs':'研究与运行记录',
    'Open project autoresearch':'打开项目自动研究','Show sessions':'显示会话','Close sessions':'关闭会话栏','Back to projects':'返回项目列表',
    'Research navigation':'研究导航','Research sessions':'研究会话','Resize sessions sidebar':'调整会话侧栏宽度',
    'Expand sessions sidebar':'展开会话侧栏','Collapse sessions sidebar':'收起会话侧栏','Expand sidebar':'展开侧栏','Collapse sidebar':'收起侧栏',
    'Rename session':'重命名会话','Delete session':'删除会话','Archive session':'归档会话','Pin session':'置顶会话','Unpin session':'取消置顶会话',
    'Double-click to rename':'双击重命名','Archived':'已归档','Restore':'恢复','Archive':'归档','Pin':'置顶','Unpin':'取消置顶',
    'Tools':'工具','Composer tools':'输入工具','Model, effort, and send':'模型、推理强度与发送','Research roles':'研究角色',
    'Open sessions':'已打开的会话','Recorded accounting':'已记录的费用','May include estimates; subscription fees excluded.':'可能包含估算值，不含订阅费。',
    'Last research activity; opening a project does not change this date':'上次研究活动时间，打开项目不会改变该时间','session':'个会话','sessions':'个会话',
    'Max':'最高','Included in your ChatGPT subscription.':'已包含在你的 ChatGPT 订阅中。','Wallet':'钱包','Subscription':'订阅',
    'Drag or use arrow keys to resize. Shift resizes faster. Home/End sets the minimum/maximum. Double-click to reset sidebar width. Escape cancels a drag.':'拖动或按方向键调整宽度，按住 Shift 可加快调整。Home 和 End 分别设为最窄和最宽。双击重置侧栏宽度，按 Esc 取消拖动。',
    'Delegation':'任务委派','Off':'关闭','Auto':'自动','Independence':'自主程度','Interactive':'交互','Balanced':'均衡','Independent':'自主',
    'Asks every question, with one recommended option':'每次都询问，并推荐一个选项',
    'Takes the recommended plan; asks before consequential decisions':'采用推荐方案，重要决策前先询问',
    'Takes the recommended option; asks only when input or authority is missing':'采用推荐选项，仅在缺少信息或授权时询问',
    'Action approval':'操作审批','Ask risky':'高风险时询问','Ask always':'始终询问','Full access':'完全访问','Restricted access':'受限访问',
    'Ask before actions that change files, use the network, run compute, or incur provider costs':'更改文件、访问网络、运行计算或产生服务商费用前均需询问',
    'Read approved public sources and run reversible work; ask before new network hosts, spending, or risky actions':'可读取已批准的公开来源并执行可撤销的操作。访问新主机、付费或执行高风险操作前需询问',
    'Run without routine prompts; paid compute asks once per time allowance':'常规操作无需询问。使用付费算力时，每个授权时段询问一次',
    'How should OpenScience actions be approved?':'如何审批 OpenScience 的操作？','Saving…':'保存中…',
    'Access settings unavailable · Retry':'无法获取访问设置 · 重试','MCP servers':'MCP 服务器','None configured':'未配置',
    'Working folder':'工作文件夹',"Where this conversation's files go.":'此对话的文件保存在这里。','Scratch':'临时目录','Temporary, only this conversation':'仅本次对话临时使用',
    'Conversations':'对话','No other conversations in this project':'此项目中没有其他对话','Attached files':'附件','Files and folders':'文件和文件夹',
    'Choose a model to start':'选择模型以开始','Connect a provider in Settings to choose a model.':'先在设置中连接服务商，再选择模型。','Set up model':'设置模型',
    'More models':'更多模型','All models':'全部模型','Model':'模型','Available models':'可用模型','Model options':'模型选项','Options':'选项',
    'Find a model or provider':'查找模型或服务商','Browse models from your connected providers.':'浏览已连接服务商提供的模型。',
    'Choose which models appear here.':'选择要在这里显示的模型。','Choose which connected models appear here.':'选择要在这里显示的已连接模型。',
    'Back to model shortcuts':'返回常用模型','Context':'上下文','Speed':'速度','Thinking budget':'思考预算','Effort':'推理强度',
    'Rate':'费率','Past':'超过','/1M tokens':'/ 百万 Token','Showing':'已显示','of':'/','Loading models…':'模型加载中…',
    'Refresh options':'刷新选项','Refreshing…':'刷新中…','Current rates unavailable':'当前费率不可用','Model options unavailable':'模型选项不可用',
    'Could not refresh model options. Try again.':'无法刷新模型选项，请重试。','Model options unavailable. Refresh model options':'模型选项不可用。刷新模型选项',
    'Clear search':'清空搜索','Project controls':'项目操作','Search projects by name, folder, or ID':'按名称、文件夹或 ID 搜索项目',
    'Research workspaces, sessions, and files in one place.':'集中管理研究工作区、会话和文件。','Local workspace unavailable':'本地工作区不可用',
    'Check the selected server, then try the connection again.':'请检查所选服务器，然后重新连接。','Try again':'重试','Create your first project':'创建第一个项目',
    'Open a research folder or start blank, then send your first message.':'打开研究文件夹或创建空白项目，然后发送第一条消息。',
    'Archived projects':'已归档的项目','No matching projects':'没有匹配的项目','No active projects':'暂无进行中的项目',
    'Restore an archived project below or start a new one.':'从下方恢复已归档的项目，或新建一个项目。','Archive project':'归档项目',
    'Unpin project':'取消置顶项目','Pin project':'置顶项目','Loading projects':'正在加载项目','Syncing…':'同步中…','Local server':'本地服务器',
    'Create project':'创建项目','Add source folder':'添加源文件夹','Add source folders':'添加源文件夹','Switch server':'切换服务器',
    'Import a conversation':'导入对话','Continue a Claude Code or Codex conversation in OpenScience.':'在 OpenScience 中继续 Claude Code 或 Codex 对话。',
    'Imported sessions get read and write access to their folders.':'导入的会话将获得对应文件夹的读写权限。','Search by folder or message':'按文件夹或消息搜索',
    'No conversations found.':'未找到对话。','Loading…':'加载中…','Loading':'加载中','Importing…':'正在导入…','Open session':'打开会话',
    'Read and write':'读写','Read only':'只读',"Don't connect":'不连接','Import all from this project':'导入此项目的全部对话',
    'Your earlier import has been continued in OpenScience, so this is a separate copy.':'此前导入的对话在 OpenScience 中已有后续内容，因此本次另存一份。',
    'The conversation was rewound or edited since the last import, so this is a separate copy.':'上次导入后对话有回退或编辑，因此本次另存一份。',
    'Nothing new to import; the existing session is up to date.':'现有会话已是最新，无需再次导入。',
    'General':'常规','Workspaces':'工作区','Usage':'用量','Local models':'本地模型','Skills':'技能','Connectors':'连接器',
    'Credentials':'凭证','Permissions':'权限','Network':'网络','Sandbox':'沙箱','Storage':'存储','Account':'账户','Research':'研究','System':'系统',
    'Loading settings':'加载设置中','Open Ace account':'打开 Ace 账户','Base URL':'基础 URL','Waiting for ChatGPT…':'等待 ChatGPT 响应…',
    'Workspace layout':'工作区布局','Equal split':'均分','Wider conversation':'加宽对话区','Wider inspector':'加宽检查面板','Reset width':'重置宽度',
    'Focus conversation':'专注对话','Keep files and tabs open':'保留已打开的文件和标签页','Restore inspector':'恢复检查面板',
    'Open inspector full screen':'全屏打开检查面板','Back to conversation':'返回对话','Close context':'关闭上下文面板','Session files':'会话文件',
    'Research inspector':'研究检查面板','Contextual work tabs':'工作标签页','Trace':'跟踪记录','Folder':'文件夹','File':'文件',
    'Search artifacts':'搜索产物','Search trash':'搜索回收站','Filter this folder':'筛选此文件夹','Clear file search':'清空文件搜索','Loading files':'正在加载文件',
    'Connect a folder':'连接文件夹','Connected folder':'已连接的文件夹','Read & write':'读写','Connect':'连接','Connecting…':'连接中…','Browse…':'浏览…',
    'Available to every conversation in this project.':'此项目的所有对话均可使用。','Folder path':'文件夹路径','Access':'访问权限','Folder access':'文件夹访问权限',
    'Close folder connection form':'关闭文件夹连接表单','Project file locations':'项目文件位置','Saved results':'已保存的结果','Trash':'回收站',
    'Trash is empty.':'回收站为空。','No deleted artifacts match this search.':'没有符合搜索条件的已删除产物。','Delete permanently':'永久删除',
    'Deleted files, folders, and saved results remain recoverable for 30 days.':'删除的文件、文件夹和已保存的结果可在 30 天内恢复。',
    'Project compute':'项目算力','Current local compute':'当前本地算力','This computer':'本机','Local compute resources':'本地计算资源','Memory':'内存',
    'Reading compute…':'正在读取算力信息…','Usage unavailable':'用量不可用','Other sessions':'其他会话','Current':'当前','Compute unavailable':'算力不可用',
    'No active compute':'暂无运行中的计算任务','Project jobs':'项目作业','Runtimes and jobs appear here while agents work.':'智能体工作时，运行环境和作业将显示在这里。',
    'No studies yet':'暂无研究','Studies':'研究','No runs yet':'暂无运行记录','No finished runs yet':'暂无已完成的运行',
    'Ask in the session for an autoresearch study: the metric to improve, the budget, and the script to run. Each study appears here with its score, its runs and its queue.':'在对话中发起自动研究，说明要优化的指标、预算和运行脚本。这里会显示每项研究的得分、运行记录和队列。'
  }))
  const model='[class*="model-settings"],[class*="model-picker"],[class*="model-selector"],[class*="model-popover"],[class*="model-info"],[class*="settings-model"],[data-component*="model"]'
// Only static interface surfaces. Keep named resources, user input and output out of scope.
  const scope=[
    model,'[data-model-effort-chip]','#workspace-session-tab-new .workspace-tab__name','.session-sidebar__action-copy','.session-sidebar__group-label','.session-sidebar__label','.session-sidebar__empty',
    '.science-home__project-meta time','.science-home__sessions','.science-home__results-summary','.science-home__state--empty>div>span',
    '.session-sidebar__archived>summary','.session-sidebar__archived-row>button','.workspace-composer__research-tools',
    '.workspace-composer__setup','.workspace-composer__suggestion-heading','.workspace-composer__suggestion-empty',
    '.working-folder__hint','.working-folder__menu>.working-folder__option:first-of-type .working-folder__option-copy',
    '.science-home__heading','.science-home__search','.science-home__button','.science-home__state strong','.science-home__state--empty:not(:has(.science-home__button))',
    '.science-home__state--error','.science-home__archived>summary','.science-home__refreshing','.science-home__heading-copy',
    '.settings-nav__item','.settings-nav__label','.settings-nav__title','.settings-nav__mobile-trigger',
    '.settings-panel-action','.settings-panel-slot :is(h2,h3,h4)', '.settings-list-header','.settings-icon-action',
    '.import-session-dialog','.files-workspace-switcher','.files-connect','.files-empty','.files-loading','.files-notice__retry',
    '.files-trash__section','.files-trash__note','.files-trash__actions','.research-inspector__layout-menu',
    '.research-inspector__control','.kernel-panel__empty','.kernel-panel__message','.ar-empty__copy',
    '.workspace-header h1.sr-only','[role="tooltip"]','[data-slot="tooltip-content"]'
  ].join(',')
  const skip=[
    'pre','code','textarea','script','style','svg','kbd','[contenteditable]:not([contenteditable="false"])',
    '[role="textbox"]','[class*="markdown"]','[class*="message-content"]','[class*="project-name"]',
    '[class*="project-title"]','.science-home__project-copy>strong','[class*="session-title"]','[class*="file-name"]',
    '[class*="monaco-editor"]','.cm-editor','.xterm','.workspace-tab:not(#workspace-session-tab-new) .workspace-tab__name','.inspector-tab__name',
    '.working-folder__label','.import-session__row','.import-session__folder>p','.import-session__error',
    '.session-sidebar__project strong','.session-sidebar__archived-row>span','.files-row__name',
    '.model-settings-model>strong','.models-model-identity strong','.settings-nav__identity',
    '.workspace-composer__attachment','.workspace-composer__context','.workspace-composer__at-row'
  ].join(',')
  const controls=[
    scope,'.session-sidebar__action','.session-sidebar__project','.session-sidebar__collapse','.session-sidebar__session-input',
    '.session-sidebar__resize','.session-sidebar__actions','.session-sidebar','.workspace-header__back','.workspace-header__sessions',
    '.workspace-composer__controls','.workspace-composer__actions','.working-folder__menu','.working-folder>summary','.science-home__icon',
    '.workspace-tabs','.session-empty','.science-home__project','#workspace-session-tab-new','.workspace-session-tab:has(>#workspace-session-tab-new)',
    '.science-home__project-action','.science-home__toolbar','.science-home__server','.files-search__input','.files-search__clear',
    '.files-refresh','.kernel-panel','.autoresearch','.settings-nav__footer','.settings-panel-loading','.inspector-tabs','.inspector-tab__close'
  ].join(',')
  function translate(s,el) {
    const key=s.trim()
    if(!key || key.length>320 || !/[a-z]/i.test(key))return s
    if(el.matches('#workspace-session-tab-new,.workspace-session-tab') && key.startsWith('New session'))
      return s.replace(/^New session/,'新建会话').replace(', draft saved','，草稿已保存').replace('. Press F2 to rename','，按 F2 重命名')
    if(el.matches('.inspector-tab__close') && /^Close (Files|Compute|Terminal|Autoresearch|Trace)$/.test(key))
      return '关闭'+phrases.get(key.slice(6))
    if(el.matches('.science-home__state--empty>div>span') && el.childNodes.length>1) return s
    if(el.matches('.science-home__project,.science-home__project-action') && /^(Open|Pin|Unpin|Archive) /.test(key) && !['Pin project','Unpin project','Archive project'].includes(key))
      return s.replace(/^(Open|Pin|Unpin|Archive) /,(_,v)=>({Open:'打开',Pin:'置顶',Unpin:'取消置顶',Archive:'归档'})[v]+' ')
    if(el.matches('.science-home__project-meta time') && /^(Active|Created) /.test(key))
      return s.replace(/^Active (.+)$/,'最近活动 · $1').replace(/^Created (.+)$/,'创建于 $1')
    if(el.matches('.science-home__results-summary'))return s.replace(/^(\d+) projects?$/,'$1 个项目')
    if(el.matches('.science-home__server'))return s.replace(/^Server · /,'服务器 · ')
    let result=phrases.get(key)
    if(!result && el.matches('.working-folder>summary') && key.startsWith('Working in '))result='当前工作目录为 '+key.slice(11)
    if(!result && el.closest('.workspace-composer__research-tools')){
      result=key.replace(/^(\d+) configured$/,'已配置 $1 个')
        .replace(/^Action approval, (Ask risky|Ask always|Full access|Restricted access)$/,(_,mode)=>'操作审批，'+phrases.get(mode))
        .replace(/^Fail-closed until setup: no sandbox backend for platform "win32"$/,'Windows 平台没有可用的沙箱后端，配置完成前禁止执行。')
        .replace(/^Fail-closed until setup: /,'配置完成前禁止执行，原因是')
        .replace('sandbox backend not installed','未安装沙箱后端')
    }
    if(!result && el.closest(model+',[data-model-effort-chip]')){
      result=key.replace(/^Reasoning(?=$|\s*[·•|])/,'推理')
        .replace(/^Model: /,'模型为 ')
        .replace(/^Reasoning effort: (Low|Medium|High|Extra high|Extra High|Max)\. Reasoning options$/,(_,level)=>'推理强度为'+phrases.get(level)+'，打开推理选项')
        .replace(/^(Wallet|Subscription)(?=\s*·)/,v=>phrases.get(v))
        .replace(/, (Wallet|Subscription)$/,(_,v)=>'，'+phrases.get(v))
        .replace(/(\d[\d,.]*\s*[KMB]?)\s+context\b/gi,'$1 上下文')
        .replace(/^context(?=$|\s*[·•|])/,'上下文')
        .replace(/^USD per 1M tokens/,'每百万 Token（美元）')
        .replace('Wallet rates.','钱包费率。')
        .replace('catalog estimate; billed by your provider.','目录估价，由服务提供商计费。')
        .replace(/^Up to (?=\d)/,'最高 ')
    }
    return result && result!==key?s.replace(key,()=>result):s
  }
  const approval=new Map(Object.entries({
    'Enable Full access?':'启用完全访问？','Enable Full access':'启用完全访问',
    'Full access disables the execution sandbox and routine action prompts, including package installs. Paid compute still asks once: approve a Modal job for the session or project and its time allowance covers the jobs that follow, until it is spent.':'完全访问会关闭执行沙箱和常规操作提示，安装软件包也不会再询问。付费算力仍需确认一次。为会话或项目批准一项 Modal 作业后，后续作业将共用这次授权的时长，直至用完。',
    'Full access enabled':'已启用完全访问','Ask risky enabled':'已启用高风险时询问','Ask always enabled':'已启用始终询问',
    'Access is limited by managed settings':'访问受管理设置限制',"Couldn't update action approval":'无法更新操作审批设置'
  }))
  const settingsPanel='.settings-panel-slot,[data-settings-panel]'
  const settingsSafe=[
    '.workspace-project option','.workspace-folders__copy>strong','.workspace-folders__copy>span','.models-model-identity strong','.models-provider-identity strong',
    '.settings-compute-host-notes-copy','.settings-compute-host-copy strong','.skills-workspace__details-slug',
    '.skills-workspace__sources code','.settings-storage-location code','.settings-storage-metric strong',
    '.settings-nav__identity','option:not([value])','.settings-field[type="password"] + code',
    '[data-component="markdown"]','.break-all','.settings-skills textarea','.skills-workspace__identity code'
  ].join(',')
  const panelWords=new Map(Object.entries(/*SETTINGS_JSON*/{}))
  const library=new Map(Object.entries(/*LIBRARY_JSON*/{}))
  const panelName=el=>el.closest(settingsPanel)?.dataset.settingsPanel
  function settingsText(s,el,attr=''){
    const k=s.trim()
    if(!k||!/[a-z]/i.test(k)||el.closest(settingsSafe))return s
    const tab=panelName(el)
    if(!tab)return s
    if(attr==='title' && el.closest('input,textarea,select,.workspace-folders__item,.skills-workspace__identity,.models-model-identity'))return s
    if(el.matches('.workspace-folders__path'))return s
    if(el.matches('option')){
      if(!el.hasAttribute('value'))return s
      const allowed=(tab==='general'&&el.value===''&&k==='Same as calling agent')||
        (tab==='workspaces'&&['write','read','','scratch'].includes(el.value))||
        (tab==='usage'&&['7','30','90','custom','all','tokens','calls','cost','wallet_receipt','provider_response','catalog_estimate','imported_billing','imported_credit','wallet_calculated','recorded_unclassified','subscription','no_provider_charge','unknown'].includes(el.value))||
        (tab==='skills'&&['global','project','session'].includes(el.value))
      if(!allowed)return s
    }
    if(attr&&/ logo$/.test(k))return k.slice(0,-5)+' 标志'
    if(attr&&tab==='network'&&/^(Expand|Collapse) /.test(k))return k.replace(/^(Expand|Collapse) (.+)$/,(_,x,y)=>panelWords.get(x)+(panelWords.get(y)||y))
    if(tab==='storage'&&el.closest('.settings-storage-metric')&&!attr)return s
    if(tab==='storage')return panelWords.get(k)||s.replace(' · Updating…',' · 正在更新…').replace(/ relative disk usage$/,' 的磁盘占用比例')
    if(tab==='credentials'&&/^\d+ saved\.$/.test(k))return '已保存 '+parseInt(k,10)+' 项。'
    if(tab==='compute'&&k.startsWith('Broker field '))return k.replace('Broker field ','代理字段 ').replace(' · aliases ',' · 别名 ')
    if(tab==='ace'&&k.startsWith('Optional: add $'))return k.replace(/^Optional: add \$(\d[\d,.]*) below \$(\d[\d,.]*) with separate consent and a saved card\. Turning on Ace does not enable auto-reload\.$/,'可选设置。余额低于 $2 美元时充值 $1 美元。需另行同意并保存支付卡。启用 Ace 不会自动开启自动充值。')
    if(tab==='skills'&&k==='s'&&el.closest('.skills-workspace__shelf-toggle,.skills-workspace__summary,.skills-workspace__sources'))return ''
    if(el.closest('.skills-workspace__row')){
      const row=el.closest('.skills-workspace__row')
      if(!el.closest('.skills-workspace__actions,.skills-workspace__state') && row.dataset.source!=='default')return s
      const slug=row.querySelector('.skills-workspace__details-slug')?.textContent.trim().replace(/^\//,'')
      const pair=library.get(slug)
      if(attr==='aria-label'&&/^(Pin|Unpin) /.test(k))return k.replace(/^(Pin|Unpin) /,(_,a)=>a==='Pin'?'置顶 ':'取消置顶 ')
      if(attr==='title'&&el.matches('.skills-workspace__details')){
        const summary=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.data.trim()).find(v=>v.length>8)
        return pair?.[1]||panelWords.get(summary)||summary||s
      }
      if(pair&&!attr&&el.matches('.skills-workspace__identity strong'))return pair[0]
      if(pair&&!attr&&el.matches('.skills-workspace__details'))return pair[1]
      if(el.closest('.skills-workspace__identity')&&!el.matches('strong'))return s
    }
    const tr=x=>panelWords.get(x)||phrases.get(x)||x
    let t=tr(k)
    if(t===k){
      if(tab==='general'){
        t=k.replace(/^(v\d+\.\d+\.\d+)\s+(Models and conversations|Usage and sessions|Core)$/,(_,v,a)=>v+' '+tr(a))
          .replace(/^(Paid allowance|Subscription allowance|USD increase amount|Token increase amount) must be a positive (number|whole number within the supported range), or left blank to use the recommended default\.$/,(_,x,y)=>tr(x)+'必须为'+(y==='number'?'正数':'有效范围内的正整数')+'，留空则使用推荐值。')
          .replace(/^Not installed\. /,'尚未安装。')
      }else if(tab==='scientific-tools'){
        t=k.replace(/^(\d+) hosted tools\./,'共 $1 个托管工具。')
           .replace(/(\d+) have no packaged environment for this device and run on Modal once Compute is connected\./,'其中 $1 个在本机没有预打包环境，连接算力后可在 Modal 上运行。')
           .replace(/(\d+) tools share one exact Python environment on this device\. Install it once\./,'本机的 $1 个工具共用同一套 Python 环境，只需安装一次。')
           .replace(/NVIDIA tools share one API key in Credentials; runs use your NVIDIA account, not your Ace balance\./,v=>tr(v))
           .replace(/^Open (.+) source$/,'查看 $1 的来源')
      }else if(tab==='compute'){
        t=k.replace(/^Available to agents only after Test connection approves an administrator-managed (.+) CLI; user-owned CLI installs and generic shells never receive it\.$/,'连接测试确认由管理员管理的 $1 命令行工具后，智能体才可使用此凭据。用户自行安装的命令行工具和通用 Shell 均不会获得该凭据。')
          .replace(/^Remove (.+) credential$/,'移除 $1 凭据').replace(/^(\d+) concurrent jobs?$/,'$1 个并发作业')
      }else if(tab==='workspaces'){
        t=k.replace(/^Use (.+) by default$/,'默认使用 $1').replace(/^Access to (.+)$/,'$1 的访问权限').replace(/^Disconnect (.+)$/,'断开与 $1 的连接')
      }else if(tab==='permissions'){
        t=k.replace(/^(\d+) queued · (\d+) acknowledged · (\d+) need attention$/,'$1 条排队中 · $2 条已确认 · $3 条需要处理')
          .replace(/^(.+) permission$/,(_,x)=>tr(x)+'权限')
          .replace(/ · waiting more than five minutes for acknowledgement$/,' · 等待确认已超过 5 分钟')
      }else if(tab==='network'){
        t=k.replace(/^Only (\d+) approved domains may be reached\.$/,'仅允许访问 $1 个已批准的域名。')
          .replace(/^Allow (.+)$/,(_,x)=>'允许访问'+tr(x)).replace(/^(.+) domains$/,(_,x)=>tr(x)+'域名')
          .replace(/^Remove (.+)$/,'移除 $1')
      }else if(tab==='skills'){
        t=k.replace(/^(Activate|Turn off|Edit|Delete) (.+)$/,(_,a,x)=>({Activate:'启用', 'Turn off':'关闭',Edit:'编辑',Delete:'删除'})[a]+' '+x)
          .replace(/^(\d+) skills?$/,'$1 个技能').replace(/^· (\d+) off$/,'· $1 个已关闭')
      }else if(tab==='sandbox'){
        t=k.replace(/^Show (\d+) checks$/,'显示 $1 项检查').replace(/^Remove writable path (.+)$/,'移除可写路径 $1')
      }else if(tab==='local-models'){
        t=k.replace(/^(\d+) local or self-hosted providers? in the catalog\.$/,'目录中有 $1 个本地或自托管服务商。')
          .replace(/^Running · (\d+) model\(s\)$/,'运行中 · $1 个模型').replace(/^Not installed · /,'未安装 · ')
          .replace(/^Choose (.+) models$/,'选择 $1 模型')
      }else if(tab==='credentials'){
        t=k.replace(/^Remove (.+) credentials$/,'移除 $1 凭据').replace(/^· (\d+) fields$/,'· $1 个字段')
      }else if(tab==='usage'){
        t=k.replace(/(\d[\d,]*) recorded tokens, (\d+) requests/,'已记录 $1 Token，$2 次请求')
          .replace(/ · (\d+) requests · /,' · $1 次请求 · ')
      }
      if(t===k && el.closest(model))return translate(s,el)
    }
    return t===k?s:s.replace(k,()=>t)
  }

  function start(){
    const style=document.createElement('style')
    style.textContent='[data-settings-panel="skills"] .skills-workspace__row[data-source="default"] .skills-workspace__details { white-space:normal; overflow-wrap:anywhere; -webkit-line-clamp:unset; max-height:none; } [data-settings-panel="skills"] .skills-workspace__row[data-source="default"] { height:auto; }'
    document.head.appendChild(style)
    const attrs=['aria-label','placeholder','title','data-tooltip','aria-description']
    const filter=attrs.map(a=>'['+a+']').join(',')
    function attribute(e){
      const isPanel=e.closest(settingsPanel)
      if(!isPanel&&!e.matches(controls) && !e.closest(scope))return
      if(e.closest(skip))return
      for(const a of attrs){
        const v=e.getAttribute(a)
        if(!v)continue
        const t=isPanel?settingsText(v,e,a):translate(v,e)
        if(t!==v)e.setAttribute(a,t)
      }
    }
    function text(n){
      const e=n.parentElement
      if(!e||!n.data||n.data.length>1300||!/[a-z]/i.test(n.data))return
      if(e.closest(settingsPanel)){
        if(!e.closest(skip)){
          const t=settingsText(n.data,e)
          if(t!==n.data)n.data=t
        }
        return
      }
      if(approval.has(n.data) && e.closest('[role="dialog"],[role="alertdialog"],[data-component="dialog"],[id^="toast-"]')&&!e.closest(skip)){
        n.data=approval.get(n.data)
        return
      }
      if(!e.closest(scope)||e.closest(skip))return
      const t=e.closest('.settings-nav__item,.settings-nav__mobile-trigger')?(panelWords.get(n.data.trim())||translate(n.data,e)):translate(n.data,e)
      if(t!==n.data)n.data=t
    }
    function scan(n){
      if(n.nodeType===3)return text(n)
      if(n.nodeType!==1||n.closest(skip))return
      if(n.matches(filter))attribute(n)
      for(const e of n.querySelectorAll(filter))attribute(e)
      const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT)
      while(w.nextNode())text(w.currentNode)
    }
    scan(document.body)
    new MutationObserver(list=>{
      for(const m of list){
        if(m.type==='attributes'){if(m.attributeName==='data-settings-panel')scan(m.target);else attribute(m.target)}
        else if(m.type==='characterData')text(m.target)
        else for(const n of m.addedNodes)scan(n)
      }
    }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:[...attrs,'data-settings-panel']})
  }
  if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',start,{once:true})
  else start()
})()
