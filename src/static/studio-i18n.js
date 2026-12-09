// Lightweight UI language switch for PartMode. Geometry, document data and API identifiers are untouched.
(() => {
  const KEY = 'partmode.ui.language';
  const dictionaries = {
    'zh-CN': {
      'Application bar':'应用栏','Current document':'当前文档','Edit history':'编辑历史','Project and export':'项目与导出',
      'Template library':'模板库','Configurations':'配置','Save':'保存','Open':'打开','Recover':'恢复','Clear':'清空',
      'Sign in':'登录','Help':'帮助','Full screen':'全屏','CAD ribbon':'CAD 功能区','Ribbon tabs':'功能选项卡',
      'Home':'主页','Sketch':'草图','3D Tools':'三维工具','Assembly':'装配','View':'视图','Manage':'管理','Output':'输出',
      '3D modeling':'三维建模','Create and refine solid bodies':'创建和编辑实体','Create':'创建','Modify':'修改','Project':'项目',
      'Extrude':'拉伸','Cut':'切除','Revolve':'旋转','Fillet edge':'圆角','Chamfer edge':'倒角','Shell body':'抽壳',
      'Part Design':'零件设计','Untitled part':'未命名零件','Saved locally':'已保存到本地','Saving…':'正在保存…',
      'Storage unavailable':'本地存储不可用','Undo':'撤销','Redo':'重做','Template':'模板','Part':'零件',
      'New sketch':'新建草图','Select':'选择','Move':'移动','Rotate':'旋转','Delete':'删除','Cancel':'取消',
      'Apply':'应用','Close':'关闭','Done':'完成','Update':'更新','Add':'添加','Remove':'移除','Reset':'重置',
      'Settings':'设置','Properties':'属性','Feature tree':'特征树','Model':'模型','Bodies':'实体','Parameters':'参数',
      'Dimensions':'尺寸','Constraints':'约束','Geometry':'几何','Inspection':'检查','Measurements':'测量',
      'Export':'导出','Import':'导入','Drawing':'工程图','Drawings':'工程图','Section view':'剖视图',
      'Exploded view':'爆炸视图','Material':'材料','Mass properties':'质量属性','Volume':'体积','Surface area':'表面积',
      'Keyboard shortcuts':'键盘快捷键','Keyboard shortcuts reset.':'键盘快捷键已重置。',
      'Open the Template library':'打开模板库','Manage part configurations and design table':'管理零件配置和设计表',
      'Download project file':'下载项目文件','Open project file':'打开项目文件','Recover a local project state':'恢复本地项目状态',
      'Clear part':'清空零件','Export STEP':'导出 STEP','Export STL':'导出 STL','Export SVG drawing sheet':'导出 SVG 工程图',
      'Print':'打印','Download PDF':'下载 PDF','Versions and releases':'版本与发布','Lifecycle':'生命周期',
      'Add symbol':'添加符号','Add table':'添加表格','Add alignment':'添加对齐','Apply sheet':'应用图纸',
      'Move up':'上移','Move down':'下移','Delete sheet':'删除图纸','New reusable block':'新建可复用块',
      'New drawing table':'新建工程图表格','No authored alignment':'尚无已创建的对齐关系',
      'Select one or more active structural-member features. Length and start/end cuts resolve from current exact geometry.':'选择一个或多个有效结构构件特征。长度及起止切口将根据当前精确几何计算。',
      'Awaiting structured CAD events…':'等待 CAD 事件…','Saved locally':'已保存到本地'
    },
    en: {}
  };
  const translateValue = (value, lang) => {
    if (lang === 'en') return value;
    const key = value.trim();
    const translated = dictionaries['zh-CN'][key];
    if (!translated) return value;
    const leading = value.match(/^\s*/)?.[0] || '';
    const trailing = value.match(/\s*$/)?.[0] || '';
    return leading + translated + trailing;
  };
  let language = (() => {
    try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'zh-CN'; } catch { return 'zh-CN'; }
  })();
  const apply = () => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (!node.__partmodeOriginal) node.__partmodeOriginal = node.nodeValue;
      const translated = translateValue(node.__partmodeOriginal, language);
      if (node.nodeValue !== translated) node.nodeValue = translated;
    }
    document.querySelectorAll('[title],[aria-label],[placeholder]').forEach((el) => {
      for (const attr of ['title','aria-label','placeholder']) {
        if (!el.hasAttribute(attr)) continue;
        const marker = 'partmodeOriginal' + attr.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        if (!el.dataset[marker]) el.dataset[marker] = el.getAttribute(attr);
        el.setAttribute(attr, translateValue(el.dataset[marker], language));
      }
    });
    const toggle = document.getElementById('pm-language-toggle');
    if (toggle) {
      toggle.textContent = language === 'zh-CN' ? 'EN' : '中文';
      toggle.title = language === 'zh-CN' ? 'Switch to English' : '切换到简体中文';
      toggle.setAttribute('aria-label', toggle.title);
    }
  };
  const install = () => {
    const actions = document.querySelector('.ws-app-actions');
    if (!actions || document.getElementById('pm-language-toggle')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'pm-language-toggle';
    button.className = 'ws-quick-btn';
    button.style.minWidth = '42px';
    button.style.fontWeight = '700';
    button.addEventListener('click', () => {
      language = language === 'zh-CN' ? 'en' : 'zh-CN';
      try { localStorage.setItem(KEY, language); } catch {}
      apply();
    });
    actions.insertBefore(button, actions.firstChild);
    apply();
  };
  const start = () => {
    install();
    apply();
    new MutationObserver(() => {
      install();
      apply();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
