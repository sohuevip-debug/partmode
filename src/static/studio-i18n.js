// Simplified Chinese UI layer for PartMode. CAD identifiers, model data and geometry APIs remain unchanged.
(() => {
  'use strict';
  const STORAGE_KEY = 'partmode.ui.language';
  const ORIGINAL_DOCUMENT_TITLE = document.title;
  const ZH = Object.freeze({
    'Application bar':'应用栏','Current document':'当前文档','Edit history':'编辑历史','Project and export':'项目与导出',
    'Template library':'模板库','Configurations':'配置','Save':'保存','Open':'打开','Recover':'恢复','Clear':'清空',
    'Sign in':'登录','Help':'帮助','Full screen':'全屏','CAD ribbon':'CAD 功能区','Ribbon tabs':'功能选项卡',
    'Home':'主页','Sketch':'草图','3D Tools':'三维工具','Assembly':'装配','View':'视图','Manage':'管理','Output':'输出',
    '3D modeling':'三维建模','Create and refine solid bodies':'创建和编辑实体','Create':'创建','Modify':'修改','Project':'项目',
    'Extrude':'拉伸','Cut':'切除','Revolve':'旋转','Fillet edge':'边圆角','Chamfer edge':'倒角','Shell body':'抽壳',
    'Part Design':'零件设计','Untitled part':'未命名零件','Saved locally':'已保存到本地','Saving…':'正在保存…',
    'Storage unavailable':'本地存储不可用','Undo':'撤销','Redo':'重做','Template':'模板','Part':'零件',
    'New sketch':'新建草图','Select':'选择','Move':'移动','Rotate':'旋转','Delete':'删除','Cancel':'取消',
    'Apply':'应用','Close':'关闭','Done':'完成','Update':'更新','Add':'添加','Remove':'移除','Reset':'重置',
    'Settings':'设置','Properties':'属性','Feature tree':'特征树','Model':'模型','Bodies':'实体','Parameters':'参数',
    'Dimensions':'尺寸','Constraints':'约束','Geometry':'几何','Inspection':'检查','Measurements':'测量',
    'Export':'导出','Import':'导入','Drawing':'工程图','Drawings':'工程图','Section view':'剖视图',
    'Exploded view':'爆炸视图','Material':'材料','Mass & health':'质量与健康检查','Mass properties':'质量属性',
    'Volume':'体积','Surface area':'表面积','Keyboard shortcuts':'键盘快捷键','Keyboard shortcuts reset.':'键盘快捷键已重置。',
    'Open the Template library':'打开模板库','Manage part configurations and design table':'管理零件配置和设计表',
    'Download project file':'下载项目文件','Open project file':'打开项目文件','Recover a local project state':'恢复本地项目状态',
    'Clear part':'清空零件','Export STEP':'导出 STEP','Export STL':'导出 STL','Export SVG drawing sheet':'导出 SVG 工程图',
    'Export named AMF in millimetres':'导出 AMF（毫米）','Export named 3MF package in millimetres':'导出 3MF（毫米）',
    'Export DXF drawing sheet (R12, millimetres)':'导出 DXF 工程图（R12，毫米）',
    'Print or download a scaled PDF drawing':'打印或下载按比例 PDF 工程图','Print':'打印','Download PDF':'下载 PDF',
    'Versions and releases':'版本与发布','Lifecycle':'生命周期','Add symbol':'添加符号','Add table':'添加表格',
    'Add alignment':'添加对齐','Apply sheet':'应用图纸','Move up':'上移','Move down':'下移','Delete sheet':'删除图纸',
    'New reusable block':'新建可复用块','New drawing table':'新建工程图表格','No authored alignment':'尚无已创建的对齐关系',
    'Select one or more active structural-member features. Length and start/end cuts resolve from current exact geometry.':'选择一个或多个有效结构构件特征。长度及起止切口将根据当前精确几何计算。',
    'Awaiting structured CAD events…':'等待 CAD 事件…','PartMode home':'PartMode 首页','Undo (Ctrl+Z)':'撤销（Ctrl+Z）',
    'Redo (Ctrl+Shift+Z)':'重做（Ctrl+Shift+Z）','Sign in or create account':'登录或创建账户',
    'Extrude a closed profile':'拉伸封闭轮廓','Remove material with a profile':'使用轮廓切除材料',
    'Revolve a profile around its axis':'将轮廓绕轴旋转','Fillet edge':'边圆角','Chamfer edge':'倒角',
    'Create':'创建','Modeling':'建模','Hole Wizard':'孔向导','Thread':'螺纹','Structural member':'结构构件',
    'Structural treatment':'结构处理','Weld bead':'焊缝','Sheet metal':'钣金','Solid editing':'实体编辑',
    'Split body':'分割实体','Direct Push/Pull':'直接推拉','Replace Face':'替换面','Delete Face':'删除面',
    'Reference':'参考','Plane':'基准面','Coordinates':'坐标','Curve point':'曲线点','Reference curve':'参考曲线',
    'Sketch reuse':'草图复用','Align':'对齐','Path':'路径','Advanced shape':'高级形状',
    'Loft':'放样','Sweep':'扫掠','Partial revolve':'部分旋转','Draft':'拔模','Thicken':'加厚',
    'Variable fillet':'可变圆角','Face fillet':'面圆角','Pattern':'阵列','Transform':'变换','Copy':'复制',
    'Mirror':'镜像','Scale':'缩放','Navigation':'导航','Top view':'俯视图','Isometric':'等轴测','Fit model':'缩放至模型',
    'PDF / Print':'PDF / 打印','Draw and constrain':'绘制与约束','Line':'直线','Arc':'圆弧','Spline':'样条曲线',
    'Rectangle':'矩形','Circle':'圆','Polygon':'多边形','Offset':'偏移','Trim':'修剪','Pan':'平移',
    'Structure':'结构','Create assembly':'创建装配','Insert component':'插入组件','Smart Fastener':'智能紧固件',
    'Assembly Cut / Hole':'装配切除 / 孔','Linked duplicate':'关联副本','Make independent':'转为独立副本',
    'Replace':'替换','Component variant':'组件变体','Drag with mates':'使用配合拖动','Rigid mates':'刚性配合',
    'Fixed':'固定','Coincident':'重合','Concentric':'同心','Distance':'距离','Angle':'角度','Parallel':'平行',
    'Perpendicular':'垂直','Tangent':'相切','Revolute':'旋转配合','Slider':'滑动配合','Advanced mates':'高级配合',
    'Width':'宽度','Symmetry':'对称','Linear coupler':'线性耦合','Limit distance':'距离限制','Limit angle':'角度限制',
    'Mechanical mates':'机械配合','Gear':'齿轮','Hinge':'铰链','Context':'上下文','Edit component':'编辑组件',
    'Return to assembly':'返回装配','Component pattern':'组件阵列','Inspect':'检查','Section':'剖切','Explode':'爆炸视图',
    'Axial stages':'轴向阶段','Save measure':'保存测量','Measurements':'测量','Clearance':'间隙','Interference':'干涉',
    'Shaded + edges':'着色 + 边线','Wireframe':'线框','Hidden line':'隐藏线','Ghost':'幽灵显示','Fit assembly':'缩放至装配',
    'Assembly STEP':'装配 STEP','Named views':'命名视图','Top':'顶视','Front':'前视','Right':'右视',
    'Saved view state':'已保存视图状态','Name':'名称','Save orientation':'保存方向','Save display':'保存显示状态',
    'Orientations':'方向','Display states':'显示状态','Scene and lighting':'场景与光照','Preset':'预设',
    'CAD studio':'CAD 工作台','Softbox':'柔光箱','Daylight':'日光','Dark room':'暗室','Exposure':'曝光',
    'RealView-style':'RealView 风格','Contact shadows':'接触阴影','Apply scene':'应用场景','Viewport':'视口',
    'Navigation help':'导航帮助','Add-ins':'插件','PDM':'产品数据管理','History':'历史记录','Design check':'设计检查',
    'Export model':'导出模型','Cut list':'切割清单','Project file':'项目文件','Start':'开始',
    'Parametric body':'参数化实体','Origin':'原点','Reference geometry':'参考几何','Base plane':'基准面',
    'Datums':'基准元素','Sketches':'草图','Body patterns':'实体阵列','Components':'组件','Mates':'配合',
    'Views & stages':'视图与阶段','No active body':'没有活动实体','The first solid feature creates a body.':'第一个实体特征将创建一个实体。',
    'Feature history':'特征历史','No features yet. Start with Extrude.':'暂无特征。请从“拉伸”开始。',
    'Ready':'就绪','Editing in assembly context':'正在装配上下文中编辑','Orbit':'旋转视图','Fit':'缩放至适合',
    'Filter':'筛选','Auto':'自动','Faces':'面','Edges':'边','Vertices':'顶点','Select other':'选择其他',
    'Box select':'框选','Edit':'编辑','Suppress / restore':'压缩 / 恢复','Hide':'隐藏','Isolate':'隔离',
    'Show all':'显示全部','Suppress':'压缩','New part':'新建零件','Choose a starting point':'选择起点',
    'Browse all templates':'浏览全部模板','Blank sketch':'空白草图','Open a project':'打开项目',
    'Preparing Studio tools…':'正在准备工作台工具…','Help and keyboard reference':'帮助与快捷键参考',
    'Next face':'下一个面','Use this face':'使用此面','Use the base plane':'使用基准面',
    'Click edges on the part to pick them':'单击零件边以选择','Radius':'半径','Height':'高度',
    'More options':'更多选项','Result':'结果','new body':'新实体','subtract':'减去','intersect':'相交',
    'Target':'目标','Closed profile recognised':'已识别封闭轮廓','Press / Pull':'按压 / 拉动',
    'Drag on the shaded solid, or type an exact distance.':'在着色实体上拖动，或输入精确距离。',
    'Finish solid':'完成实体','Back to sketch':'返回草图','Selection properties':'选择属性',
    'Agent flight recorder':'智能体活动记录','Standby':'待命','LIVE CAD EVENTS':'实时 CAD 事件',
    'No feature or body selected':'未选择特征或实体','Feature properties':'特征属性',
    'Reusable dimensions':'可复用尺寸','Enter to apply · Esc to cancel':'Enter 应用 · Esc 取消',
    'Grid 1 mm · Angle 15°':'网格 1 mm · 角度 15°','Local kernel':'本地内核',
    'Show guided walkthrough':'显示操作引导','Open full Help':'打开完整帮助','About PartMode':'关于 PartMode',
    'Start a sketch.':'开始草图。','Choose':'选择','for the base plane, or choose':'作为基准面，或选择',
    'to select a supported flat face.':'以选择支持的平面。','Draw a closed profile.':'绘制封闭轮廓。',
    'Place a rectangle, circle, or polygon. Select it to type exact dimensions.':'放置矩形、圆或多边形。选中后可输入精确尺寸。',
    'Make it solid.':'生成实体。','Enter the height and choose':'输入高度并选择','Every later feature appears in History.':'后续特征都会显示在“历史记录”中。',
    'Configure it.':'配置零件。','when a design table defines named part variants.':'在设计表中定义命名零件变体。',
    'Export it.':'导出模型。','Insert a component.':'插入组件。','Place the component.':'放置组件。',
    'Add a mate.':'添加配合。','Check freedom.':'检查自由度。','Inspect and export.':'检查并导出。',
    'For agents':'面向智能体','Set up hosted MCP':'设置托管 MCP','Pair local agent':'连接本地智能体',
    'Open agent reference':'打开智能体参考','Typed access, visible authority:':'类型化访问与可见权限：',
    'Sketching':'草图绘制','Features':'特征','Your files':'你的文件','Configurations and drawings':'配置与工程图',
    'Keyboard and pointer':'键盘与鼠标','Cancel the current operation':'取消当前操作','Apply the current operation':'应用当前操作',

    'Reset keyboard shortcuts':'重置键盘快捷键','Straight answers':'常见问题','Is it really free?':'真的免费吗？',
    'Who makes PartMode?':'PartMode 由谁开发？','Where does my design go?':'我的设计文件存放在哪里？',
    'Privacy and cookies?':'隐私与 Cookie？','Will it replace Fusion or SolidWorks?':'它能替代 Fusion 或 SolidWorks 吗？',
    'What runs underneath?':'底层使用什么技术？','Need the complete workflow?':'需要完整工作流程吗？',
    'Made something worth keeping?':'完成了值得保存的设计？','PARTS CABINET':'零件库','Editable by design':'专为可编辑而设计',
    'Search components':'搜索组件','Choose a part':'选择零件','Select a component to see its parameters and feature recipe.':'选择组件以查看参数和特征方案。',
    'FEATURE RECIPE':'特征方案','Open editable template':'打开可编辑模板','Unfinished edit':'未完成的编辑',
    'Finish this edit?':'完成此次编辑？','Apply the unfinished edit before continuing, discard only the draft, or keep editing.':'继续前请应用未完成的编辑、仅丢弃草稿，或继续编辑。',
    'Keep editing':'继续编辑','Discard draft':'丢弃草稿','Apply and continue':'应用并继续',
    'Clear this part?':'清空此零件？','The feature history and parameters will be removed. Undo can restore the cleared part.':'特征历史和参数将被移除。可通过撤销恢复已清空的零件。',
    'Construction plane':'构造平面','EXACT PREVIEW':'精确预览','Ready to preview':'准备预览','Run exact preview':'运行精确预览',
    'Feature name':'特征名称','Target body':'目标实体','Target planar face':'目标平面','Signed distance (mm)':'有符号距离（mm）',
    'Replacement body':'替换实体','Replacement planar face':'替换平面','Patch-to planar face':'修补目标平面',
    'Delete feature':'删除特征','Apply direct edit':'应用直接编辑','Part design table':'零件设计表',
    'Control named part variants through exact parameter overrides and feature suppression states.':'通过精确参数覆盖和特征压缩状态管理命名零件变体。',
    'No configuration':'无配置','Variants':'变体','No rows yet. Create a configuration from the part’s current values.':'暂无数据行。请使用零件当前值创建配置。',
    'SELECTED ROW':'已选数据行','No configuration selected':'未选择配置','Activate':'激活',
    'Configuration name':'配置名称','Parameter overrides':'参数覆盖','Unchecked values inherit the part definition.':'未勾选的值继承零件定义。',
    'Feature suppression':'特征压缩','Inherit, include, or suppress each feature in this row.':'在此行中为每个特征选择继承、包含或压缩。',
    'This part has no features to suppress.':'此零件没有可压缩的特征。','Save configuration':'保存配置',
    'Design table CSV':'设计表 CSV','Export current table':'导出当前表格','Import edited table':'导入已编辑表格',
    'Editable design table CSV':'可编辑设计表 CSV','Skip tour':'跳过引导','Your feature recipe':'你的特征方案',
    'Recover local work':'恢复本地工作','No committed recovery states yet.':'尚无已提交的恢复状态。',
    'Extensibility':'可扩展性','Third-party add-ins':'第三方插件','Load local add-in':'加载本地插件',
    'No third-party add-ins are registered in this session.':'当前会话未注册第三方插件。',
    'Drawing output':'工程图输出','Print-ready PDF':'可打印 PDF','Named projection views':'命名投影视图',
    'New named view':'新建命名视图','Direction X,Y,Z':'方向 X、Y、Z','Add named view':'添加命名视图',
    'Advanced · derived drawing views':'高级 · 派生工程图视图','Saved derived view':'已保存派生视图',
    'New derived view':'新建派生视图','Kind':'类型','Full section':'全剖视图','Half section':'半剖视图',
    'Aligned section':'旋转剖视图','Broken-out section':'局部剖视图','Detail':'局部放大视图',
    'Auxiliary':'斜视图','Crop':'裁剪视图','Break':'断裂视图','Cutting planes':'剖切平面',
    'Hatch angle °':'剖面线角度 °','Split axis':'分割轴','Exterior side':'外侧','Positive':'正向','Negative':'反向',
    'Boundary':'边界','Minimum X':'最小 X','Minimum Y':'最小 Y','Magnification':'放大倍率','Cut depth mm':'剖切深度 mm',
    'Initialize drawing set':'初始化工程图集','Add sheet':'添加图纸','Sheet':'图纸','Sheet name':'图纸名称',
    'Format':'格式','ISO A4 landscape':'ISO A4 横向','ISO A3 landscape':'ISO A3 横向','ISO A2 landscape':'ISO A2 横向',
    'ANSI A landscape':'ANSI A 横向','ANSI B landscape':'ANSI B 横向','DIN A4 landscape':'DIN A4 横向',
    'DIN A3 landscape':'DIN A3 横向','Custom size':'自定义尺寸','Width mm':'宽度 mm','Height mm':'高度 mm',
    'Exact views':'精确视图','Left':'左视图','Bottom':'底视图','Tangent edges':'相切边','Visible':'可见',
    'Removed':'移除','Phantom line font':'假想线线型','Drawing standard and layers':'工程图标准与图层',
    'ANSI / ASME':'ANSI / ASME','DIN':'DIN','Apply profile defaults':'应用配置默认值',
    'Border and title block':'图框与标题栏','Visible geometry':'可见几何','Hidden geometry':'隐藏几何',
    'Annotations and balloons':'注释与序号球标','Tables and BOM':'表格与 BOM','Line font':'线型',
    'Apply layer':'应用图层','Custom line fonts':'自定义线型','Saved line font':'已保存线型',
    'New custom line font':'新建自定义线型','Dash mm':'划线长度 mm','Add line font':'添加线型',
    'Notes, balloons, revision clouds, and blocks':'注释、球标、修订云线与图块',
    'Authored annotation':'已创建注释','New annotation':'新建注释','Note':'备注','Manual balloon':'手动球标',
    'Revision cloud':'修订云线','Text / revision':'文字 / 修订','Sheet position X,Y mm':'图纸位置 X、Y mm',
    'Exact view':'精确视图','Projection anchor X,Y':'投影锚点 X、Y','Cloud width,height mm':'云线宽、高 mm',
    'Reusable block':'可复用图块','Choose a block':'选择图块','Add annotation':'添加注释',
    'Associative placed dimensions':'关联标注尺寸','Saved dimension':'已保存尺寸','New placed dimension':'新建标注尺寸',
    'Projected distance':'投影距离','Horizontal distance':'水平距离','Vertical distance':'垂直距离',
    'Use two selected subshapes':'使用两个已选子形状','Persistent references':'持久化引用',
    'Sheet label X,Y mm':'图纸标注位置 X、Y mm','Add placed dimension':'添加标注尺寸',
    'GD&T and tolerance stacks':'几何尺寸与公差（GD&T）及公差链','Saved record':'已保存记录',
    'New GD&T record':'新建 GD&T 记录','Datum symbol':'基准符号','Feature-control frame':'形位公差框格',
    'Tolerance stack':'公差链','Use selected subshape':'使用选定子形状','Persistent topology reference':'持久化拓扑引用',
    'Datum identifier / stack name':'基准标识 / 公差链名称','Characteristic':'特征项目','Straightness':'直线度',
    'Flatness':'平面度','Circularity':'圆度','Cylindricity':'圆柱度','Profile of a line':'线轮廓度',
    'Profile of a surface':'面轮廓度','Parallelism':'平行度','Perpendicularity':'垂直度','Angularity':'倾斜度',
    'Circular runout':'圆跳动','Total runout':'全跳动','Tolerance mm':'公差 mm','Diameter zone':'直径公差带',
    'Material condition':'材料状态','Regardless of feature size':'独立原则','Maximum material':'最大实体要求',
    'Least material':'最小实体要求','Tolerance-stack terms':'公差链项','Add GD&T record':'添加 GD&T 记录',
    'Imported model dimensions':'导入模型尺寸','New imported dimension':'新建导入尺寸','Persistent feature ID':'持久化特征 ID',
    'Driving field':'驱动字段','Depth (h)':'深度（h）','Radius (r)':'半径（r）','Thickness (t)':'厚度（t）',
    'Import dimension':'导入尺寸','Manufacturing callouts and symbols':'制造标注与符号',
    'Saved symbol':'已保存符号','New manufacturing symbol':'新建制造符号','Hole callout':'孔标注',
    'Center mark':'中心标记','Centerline':'中心线','Weld symbol':'焊接符号','Surface finish':'表面粗糙度',
    'Hole Wizard feature IDs':'孔向导特征 ID','Size / Ra / extension':'尺寸 / Ra / 延伸',
    'Weld type':'焊缝类型','Square groove':'I 形坡口','V groove':'V 形坡口',
    'Plug or slot':'塞焊或槽焊','Weld side':'焊缝侧','Arrow side':'箭头侧','Other side':'另一侧',
    'Both sides':'两侧','Surface method':'表面加工方式','Unspecified':'未指定',
    'Material removal required':'需要去除材料','Material removal prohibited':'禁止去除材料',
    'Surface lay':'纹理方向','None':'无','Crossed':'交叉','Multidirectional':'多方向','Circular':'圆形',
    'Radial':'放射状','Weld tail / surface process':'焊缝尾部 / 表面处理','Reusable drawing blocks':'可复用工程图图块',
    'Saved block':'已保存图块','Text':'文字','Width,height mm':'宽度、高度 mm',
    'Cut lists, hole tables, weld tables, and revision tables':'切割清单、孔表、焊缝表与修订表',
    'Saved table':'已保存表格','Associative cut list':'关联切割清单','Associative hole table':'关联孔表',
    'Associative weld table':'关联焊缝表','Revision table':'修订表','Position X,Y mm':'位置 X、Y mm',
    'Cut-list source':'切割清单来源','Structural members — exact length and end cuts':'结构构件 — 精确长度与端部切口',
    'Body bounds — X/Y/Z length':'实体边界 — X/Y/Z 长度','Active structural members':'有效结构构件',
    'Cut axis':'切割轴','Persistent body IDs':'持久化实体 ID','Persistent feature IDs':'持久化特征 ID',
    'Revision rows':'修订行','View alignment':'视图对齐','Existing':'现有','Parent':'父项','Child':'子项',
    'Axis':'轴','Horizontal':'水平','Vertical':'垂直','Gap mm':'间距 mm','Delete selected':'删除所选项',
    'Sheet scale':'图纸比例','Fit to sheet at standard scale':'按标准比例适合图纸',
    'Actor ID':'操作者 ID','Version message':'版本说明','Initialize PDM':'初始化 PDM','New branch':'新建分支',
    'Create version':'创建版本','Branch':'分支','Check out branch':'检出分支','Version':'版本',
    'Submit review':'提交审查','Approve':'批准','Reject':'拒绝','Return for changes':'退回修改',
    'Release':'发布','Mark obsolete':'标记为作废','Select a starting point':'选择起点',
    'No active body':'没有活动实体','No configuration selected':'未选择配置',
    '1 of 4':'第 1 / 4 步','Start':'开始','Back':'上一步','Next':'下一步','Skip tour':'跳过引导',
    'Search components':'搜索组件','Click a card to inspect its recipe':'单击卡片查看特征方案',
    'Select a component to see its parameters and feature recipe.':'选择组件以查看参数和特征方案。',
    'Open editable template':'打开可编辑模板','No rows yet. Create a configuration from the part’s current values.':'暂无数据行。请使用零件当前值创建配置。',
    "Component occurrence":"组件实例",
    "Handle mode":"操纵手柄模式",
    "Handle snap":"操纵手柄捕捉",
    "Rigid 4×4 transform":"刚性 4×4 变换",
    "Result policy":"结果处理方式",
    "Result body name":"结果实体名称",
    "Sketch support face":"草图支撑面",
    "Sketch shapes":"草图图形",
    "Feature pattern type":"特征阵列类型",
    "Feature pattern count":"特征阵列数量",
    "Feature pattern first spacing":"特征阵列第一方向间距",
    "Feature pattern second spacing":"特征阵列第二方向间距",
    "Propagate exact tangent chain":"沿精确相切链传播",
    "Rotation axis":"旋转轴",
    "Mirror plane":"镜像基准面",
    "Move original instead of creating a linked mirror":"移动原对象而非创建关联镜像",
    "Uniform factor":"统一缩放系数",
    "Scale center":"缩放中心",
    "From reference":"起始参考",
    "To reference":"目标参考",
    "Alignment offset":"对齐偏移",
    "Flip alignment":"翻转对齐",
    "Mate name":"配合名称",
    "Anchor component":"固定端组件",
    "Moving component":"移动端组件",
    "Anchor topology reference":"固定端拓扑引用",
    "Moving topology reference":"移动端拓扑引用",
    "Offset, distance, or angle":"偏移量、距离或角度",
    "Flip alignment direction":"翻转对齐方向",
    "Motion ratio":"运动比",
    "Motion offset":"运动偏移",
    "Minimum limit":"最小限值",
    "Maximum limit":"最大限值",
    "Gear ratio":"齿轮传动比",
    "Angular offset":"角度偏移",
    "Minimum angle limit":"最小角度限值",
    "Maximum angle limit":"最大角度限值",
    "Through all":"贯穿全部",
    "Faces to remove":"要移除的面",
    "Wall thickness":"壁厚",
    "Split name":"分割名称",
    "Splitting tool body":"分割工具实体",
    "Keep original target visible":"保持原目标可见",
    "Keep tool bodies visible":"保持工具实体可见",
    "Plane name":"基准面名称",
    "Plane definition":"基准面定义",
    "Reference plane":"参考基准面",
    "First mid-plane reference":"第一中面参考",
    "Second mid-plane reference":"第二中面参考",
    "Point datum":"点基准",
    "Plane points":"基准面点",
    "Normal":"法向",
    "Coordinate-system name":"坐标系名称",
    "X direction":"X 方向",
    "Z direction":"Z 方向",
    "Point name":"点名称",
    "Curve path":"曲线路径",
    "Normalized path parameter":"归一化路径参数",
    "Reference-curve name":"参考曲线名称",
    "Curve definition":"曲线定义",
    "Source paths":"源路径",
    "Projection plane":"投影基准面",
    "Helix axis":"螺旋线轴",
    "Helix radius":"螺旋线半径",
    "Helix pitch":"螺旋线螺距",
    "Helix turns":"螺旋线圈数",
    "Helix start angle":"螺旋线起始角度",
    "Helix handedness":"螺旋线旋向",
    "Profile name":"轮廓名称",
    "Curve kind":"曲线类型",
    "Profile plane":"轮廓基准面",
    "Profile points":"轮廓点",
    "Path name":"路径名称",
    "Path points":"路径点",
    "Loft name":"放样名称",
    "Profile sections":"轮廓截面",
    "Guide rail":"导向线",
    "Start continuity":"起始连续性",
    "End continuity":"终止连续性",
    "Ruled loft":"直纹放样",
    "Sweep name":"扫掠名称",
    "Orientation":"方向控制",
    "Twist angle":"扭转角度",
    "End scale":"末端缩放",
    "Reference direction":"参考方向",
    "Revolve name":"旋转特征名称",
    "Axis":"轴",
    "Sweep angle":"旋转角度",
    "Start angle":"起始角度",
    "Symmetric":"对称",
    "Draft name":"拔模名称",
    "Neutral plane":"中性面",
    "Draft angle":"拔模角度",
    "Flip angle":"翻转角度",
    "Thicken name":"加厚名称",
    "Source face":"源面",
    "New body name":"新实体名称",
    "Symmetric thickness":"对称加厚",
    "Flip direction":"翻转方向",
    "Variable fillet name":"可变圆角名称",
    "Start radius":"起始半径",
    "End radius":"结束半径",
    "Face fillet name":"面圆角名称",
    "Adjacent faces":"相邻面",
    "Weld-bead name":"焊缝名称",
    "Two persistent structural-member face/edge supports":"两个持久化结构构件面/边支撑",
    "Equal leg size in millimetres":"等边尺寸（毫米）",
    "Weld process":"焊接工艺",
    "Pattern name":"阵列名称",
    "Source body":"源实体",
    "Pattern type":"阵列类型",
    "Output mode":"输出模式",
    "Directions":"方向",
    "Solved point sketch":"已求解点草图",
    "Closed fill boundary":"封闭填充边界",
    "Distribution":"分布方式",
    "Linear spacing":"线性间距",
    "Linear extent":"线性范围",
    "Second direction count":"第二方向数量",
    "Second direction spacing":"第二方向间距",
    "Second direction extent":"第二方向范围",
    "Total angle":"总角度",
    "Spacing angle":"角度间距",
    "Radial offset":"径向偏移",
    "Axial offset":"轴向偏移",
    "Symmetric distribution":"对称分布",
    "Symmetric second direction":"第二方向对称",
    "Table values":"表格数值",
    "Second direction table values":"第二方向表格数值",
    "Skipped indices":"跳过的索引",
    "Ordered solved point IDs":"有序已求解点 ID",
    "Fill lattice":"填充网格",
    "Fill lattice rotation":"填充网格旋转",
    "Fill boundary margin":"填充边界余量",
    "Fill seed X":"填充种子 X",
    "Fill seed Y":"填充种子 Y",
    "Fill occurrence safety cap":"填充实例安全上限",
    "Variable rows":"可变行",
    "Assembly name":"装配名称",
    "First occurrence name":"第一个组件实例名称",
    "Fix first component":"固定第一个组件",
    "Reusable definition":"可复用定义",
    "Occurrence name":"组件实例名称",
    "Fix component":"固定组件",
    "Fixed direct component with one clearance Hole Wizard hole":"带一个间隙孔向导孔的固定直接组件",
    "Smart Fastener name":"智能紧固件名称",
    "Current exact recognition plan":"当前精确识别方案",
    "Direct occurrence bodies":"直接组件实例实体",
    "Assembly feature name":"装配特征名称",
    "Feature family":"特征类别",
    "Assembly-space origin":"装配空间原点",
    "Through-all direction":"贯穿方向",
    "Profile X direction":"轮廓 X 方向",
    "Rectangular cut width":"矩形切除宽度",
    "Rectangular cut height":"矩形切除高度",
    "Circular hole diameter":"圆孔直径",
    "Suppress assembly feature":"压缩装配特征",
    "Source occurrence":"源组件实例",
    "Independent part name":"独立零件名称",
    "Replacement definition":"替换定义",
    "Generated count":"生成数量",
    "Section name":"剖视名称",
    "Section mode":"剖切模式",
    "Scope occurrence":"作用组件实例",
    "Section cap":"剖切封口",
    "Reverse":"反向",
    "Hatch spacing":"剖面线间距",
    "Hatch angle":"剖面线角度",
    "Cap fill color":"封口填充颜色",
    "Hatch color":"剖面线颜色",
    "View name":"视图名称",
    "Stage group name":"阶段组名称",
    "Ordered occurrences":"有序组件实例",
    "Distance mates":"距离配合",
    "First station":"起始位置",
    "Stage spacing":"阶段间距",
    "Group visibility":"组可见性",
    "Measurement name":"测量名称",
    "Measurement type":"测量类型",
    "Hole type":"孔类型",
    "Metric size":"公制规格",
    "Center X":"中心 X",
    "Center Y":"中心 Y",
    "Support plane Z":"支撑平面 Z",
    "Cylindrical face":"圆柱面",
    "Representation":"表示方式",
    "Thread side":"螺纹侧",
    "Handedness":"旋向",
    "Maximum-material reference":"最大实体要求参考",
    "Axial span":"轴向范围",
    "Axial span start":"轴向范围起点",
    "Axial span end":"轴向范围终点",
    "Runout form":"跳动形式",
    "Member name":"构件名称",
    "Direct two-point polyline Path":"直接两点多段线路径",
    "Profile family":"型材类别",
    "Profile preset":"型材预设",
    "Insertion point":"插入点",
    "Rotation in degrees":"旋转角度（度）",
    "Profile offset X in millimetres":"轮廓 X 偏移（毫米）",
    "Profile offset Y in millimetres":"轮廓 Y 偏移（毫米）",
    "Flange name":"法兰名称",
    "Flange kind":"法兰类型",
    "Closed polyline profile sketch":"封闭多段线轮廓草图",
    "Sheet thickness in millimetres":"钣金厚度（毫米）",
    "Neutral-axis K-factor":"中性层 K 因子",
    "Inner bend radius in millimetres":"内侧折弯半径（毫米）",
    "Base flange feature":"基体法兰特征",
    "Base profile segment index":"基体轮廓线段索引",
    "Bend side":"折弯侧",
    "Flange length in millimetres":"法兰长度（毫米）",
    "Treatment name":"处理名称",
    "Treatment kind":"处理类型",
    "Member end":"构件端部",
    "Trim / extend operation":"修剪 / 延伸操作",
    "Trim / extend distance in millimetres":"修剪 / 延伸距离（毫米）",
    "Corner target member":"拐角目标构件",
    "Corner target end":"拐角目标端部",
    "Corner other member":"拐角另一构件",
    "Corner other end":"拐角另一端部",
    "Corner style":"拐角样式",
    "Gusset left member":"左侧加劲板构件",
    "Gusset left end":"左侧加劲板端部",
    "Gusset right member":"右侧加劲板构件",
    "Gusset right end":"右侧加劲板端部",
    "Gusset left-leg length in millimetres":"加劲板左侧边长（毫米）",
    "Gusset right-leg length in millimetres":"加劲板右侧边长（毫米）",
    "Gusset or end-cap thickness in millimetres":"加劲板或端盖厚度（毫米）",
    "Direct-edit feature name":"直接编辑特征名称",
    "Persistent planar target face":"持久化平面目标面",
    "Signed face-normal distance in millimetres":"沿面法向有符号距离（毫米）",
    "Distinct replacement body":"独立替换实体",
    "Persistent planar replacement face":"持久化平面替换面",
    "Distinct persistent planar patch face":"独立持久化平面修补面",
    "Existing drawing table":"现有工程图表格",
    "Drawing-table kind":"工程图表格类型",
    "Drawing sheet":"工程图图纸",
    "Cut-list name":"切割清单名称",
    "Sheet position X,Y in millimetres":"图纸位置 X、Y（毫米）",
    "Table width in millimetres":"表格宽度（毫米）",
    "Cut-list source":"切割清单来源",
    "Structural-member features":"结构构件特征",
    "World-bounds axis":"世界边界轴",
    "Source bodies":"源实体",
    'Translation':'平移量',
    'Count':'数量',
    'Occurrence':'组件实例',
    'Spacing':'间距',
    'The studio needs JavaScript.':'工作台需要启用 JavaScript。',
    'Fit model':'缩放至模型','Cycle selection filter':'循环切换选择过滤器','Box selection':'框选','Isolate selection':'隔离所选对象',
    'Hide selection':'隐藏所选对象','Show all':'显示全部','Edit selection':'编辑所选对象','Suppress or restore':'压缩或恢复',
    'Toggle section':'切换剖切','Fit the part to the view':'缩放零件以适应视图','Delete the selected feature':'删除所选特征',
    'Cancel the current operation':'取消当前操作','Apply the current operation':'应用当前操作','Reset keyboard shortcuts':'重置键盘快捷键',
    'Select a face':'选择面','Select an edge':'选择边','Select a vertex':'选择顶点','Select a body':'选择实体',
    'Select a component':'选择组件','Select a feature':'选择特征','No selection':'未选择对象','No active document':'没有活动文档',
    'Create sheet metal':'创建钣金','Base flange':'基体法兰','Edge flange':'边线法兰','Miter flange':'斜接法兰',
    'Bend':'折弯','Unfold':'展开','Fold':'折叠','Flat pattern':'平板展开图','Bend radius':'折弯半径',
    'Bend allowance':'折弯补偿','K-factor':'K 因子','Thickness':'厚度','Relief':'折弯释放槽',
    'Rip':'撕裂','Hem':'卷边','Corner relief':'拐角释放槽','Sheet metal rule':'钣金规则',
    'Create weld bead':'创建焊缝','Weld path':'焊缝路径','Weld size':'焊缝尺寸','Weld length':'焊缝长度',
    'Assembly structure':'装配结构','Ground component':'固定组件','Fix component':'固定组件','Float component':'浮动组件',
    'Insert mate':'添加配合','Suppress mate':'压缩配合','Unsuppress mate':'恢复配合',
    'Drawing sheet':'工程图图纸','Title block':'标题栏','Projection view':'投影视图','Section view':'剖视图',
    'Detail view':'局部放大视图','Balloon':'序号球标','Revision':'修订','Revision cloud':'修订云线',
    'Line weight':'线宽','Line type':'线型','Scale 1:1':'比例 1:1','Export drawing':'导出工程图',
    'Version history':'版本历史','Check in':'签入','Check out':'签出','Create branch':'创建分支',
    'Initial controlled version':'初始受控版本','Version message':'版本说明'
    ,'PartMode: CLI-native agentic browser CAD':'PartMode：基于浏览器的参数化 CAD'
    ,'V8 · CLI-native agentic CAD':'V8 · 智能体原生 CAD'
    ,'— Part Design':'— 零件设计','CFG · None':'配置 · 无','Manage part configurations and design table.':'管理零件配置和设计表。'
    ,'Save project':'保存项目','Open project':'打开项目','Modeling':'建模','Hole Wizard':'孔向导','Thread':'螺纹'
    ,'Structural member':'结构构件','Weld bead':'焊缝','Sheet metal':'钣金','Solid editing':'实体编辑'
    ,'Direct Push/Pull':'直接推拉','Replace Face':'替换面','Delete Face':'删除面','Plane':'基准面'
    ,'Coordinates':'坐标','Curve point':'曲线点','Reference curve':'参考曲线','Align':'对齐','Profile':'轮廓'
    ,'Path':'路径','Advanced shape':'高级形状','Sweep':'扫掠','Partial revolve':'部分旋转','Draft':'拔模'
    ,'Thicken':'加厚','Face fillet':'面圆角','Pattern':'阵列','Transform':'变换','Copy':'复制'
    ,'Scale':'缩放','Navigation':'导航','Top view':'俯视图','Isometric':'等轴测','Fit model':'缩放至模型'
    ,'Drawing':'工程图','Draw and constrain':'绘制与约束','Line':'直线','Arc':'圆弧','Spline':'样条曲线'
    ,'Circle':'圆','Polygon':'多边形','Offset':'偏移','Trim':'修剪','Pan':'平移'
    ,'Create assembly':'创建装配','Insert component':'插入组件','Smart Fastener':'智能紧固件'
    ,'Linked duplicate':'关联副本','Make independent':'转为独立副本','Component variant':'组件变体'
    ,'Drag with mates':'使用配合拖动','Rigid mates':'刚性配合','Coincident':'重合','Concentric':'同心'
    ,'Distance':'距离','Angle':'角度','Parallel':'平行','Tangent':'相切','Revolute':'旋转配合'
    ,'Slider':'滑动配合','Advanced mates':'高级配合','Symmetry':'对称','Section':'剖切','Explode':'爆炸视图'
    ,'Top':'顶视','Front':'前视','Right':'右视','Name':'名称','Preset':'预设','Viewport':'视口'
    ,'PDM':'产品数据管理','History':'历史记录','Design check':'设计检查','Export model':'导出模型'
    ,'Cut list':'切割清单','Start':'开始','Parametric body':'参数化实体','Origin':'原点'
    ,'Reference geometry':'参考几何','Base plane':'基准面','Datums':'基准元素','Sketches':'草图'
    ,'Components':'组件','Mates':'配合','Bodies':'实体','Filter':'筛选','Auto':'自动','Faces':'面'
    ,'Edges':'边','Vertices':'顶点','Box select':'框选','Edit':'编辑','Hide':'隐藏','Isolate':'隔离'
    ,'Show all':'显示全部','Suppress':'压缩','New part':'新建零件','Choose a starting point':'选择起点'
    ,'Browse all templates':'浏览全部模板','Blank sketch':'空白草图','Open a project':'打开项目'
    ,'Next face':'下一个面','Use this face':'使用此面','Use the base plane':'使用基准面'
    ,'Radius':'半径','Height':'高度','More options':'更多选项','Result':'结果','Body':'实体'
    ,'Target':'目标','Press / Pull':'按压 / 拉动','Finish solid':'完成实体','Back to sketch':'返回草图'
    ,'Selection properties':'选择属性','Feature properties':'特征属性','Parameters':'参数','Model':'模型'
    ,'Ready':'就绪','Orbit':'旋转视图','Fit':'缩放至适合','Select other':'选择其他'
    ,'Suppress / restore':'压缩 / 恢复','Construction plane':'构造平面','Feature name':'特征名称'
    ,'Target body':'目标实体','Target planar face':'目标平面','Replacement body':'替换实体'
    ,'Replacement planar face':'替换平面','Delete feature':'删除特征','Apply direct edit':'应用直接编辑'
    ,'Activate':'激活','Configuration name':'配置名称','Parameter overrides':'参数覆盖'
    ,'Feature suppression':'特征压缩','Save configuration':'保存配置','Branch':'分支','Version':'版本'
    ,'Initialize PDM':'初始化 PDM','Create version':'创建版本','Submit review':'提交审查'
    ,'Approve':'批准','Reject':'拒绝','Release':'发布','Mark obsolete':'标记为作废',

    // User-facing labels for enum values in the CAD command registry.
    'new-body':'新建实体','add':'添加','subtract':'减去','intersect':'相交','none':'无','linear':'线性','circular':'圆形',
    'offset':'偏移','angle':'角度','three-point':'三点','point-normal':'点和法向','midplane':'中间平面','curve-normal':'曲线法向',
    'projected':'投影','composite':'复合','helix':'螺旋线','right':'右旋 / 右侧','left':'左旋 / 左侧','spline':'样条曲线',
    'polyline':'多段线','free':'自由','tangent':'相切','curvature':'曲率连续','path-normal':'沿路径法向','minimum-twist':'最小扭转',
    'fixed':'固定','reference':'参考','guide':'引导','linked':'关联','union':'合并','full':'完整','spacing':'间距','extent':'范围',
    'equal':'等距','table':'表格','points':'点','fill':'填充','rotate':'旋转','preserve':'保持','alternating':'交替',
    'square':'方形','triangular':'三角形','cut':'切除','hole':'孔','plane':'平面','quarter':'四分之一','box':'包围盒',
    'bounding-box':'包围盒','minimum-clearance':'最小间隙','clearance':'间隙','tapped':'螺纹孔','counterbore':'沉孔','countersink':'沉头孔',
    'cosmetic':'装饰性','modeled':'实体建模','external':'外螺纹','internal':'内螺纹','fraction':'比例','up':'向上','down':'向下',
    'trim':'修剪','extend':'延伸','trim-extend':'修剪 / 延伸','corner':'拐角','gusset':'加劲板','end-cap':'端盖',
    'start':'起点','end':'终点','miter':'斜接','cope':'切口','full-profile':'全轮廓','one-pitch-taper':'单螺距锥度',
    'structural-member':'结构构件','body-axis':'实体轴向','cut-list':'切割清单','x':'X 轴','y':'Y 轴','z':'Z 轴',
    'base-flange':'基体法兰','edge-flange':'边线法兰','square-groove':'方形坡口','v-groove':'V 形坡口',
    'curve':'曲线','mirror':'镜像','sketch':'草图','variable':'可变','channel':'槽钢','i-section':'工字钢','tee':'T 型钢',
    'rectangular-bar':'矩形钢','equal-angle':'等边角钢','top-left':'左上','top-center':'顶部居中','top-right':'右上',
    'middle-left':'左侧居中','center':'中心','middle-right':'右侧居中','bottom-left':'左下','bottom-center':'底部居中','bottom-right':'右下',
    'rect-20x10':'矩形 20×10','rect-40x20':'矩形 40×20','rect-60x30':'矩形 60×30',
    'angle-30x30x3':'角钢 30×30×3','angle-40x40x4':'角钢 40×40×4','angle-50x50x5':'角钢 50×50×5',
    'channel-50x25x4':'槽钢 50×25×4','channel-80x40x5':'槽钢 80×40×5','channel-100x50x6':'槽钢 100×50×6',
    'i-80x40x5':'工字钢 80×40×5','i-100x50x6':'工字钢 100×50×6','i-120x60x6':'工字钢 120×60×6',
    'tee-50x40x5':'T 型钢 50×40×5','tee-70x50x6':'T 型钢 70×50×6','tee-90x60x6':'T 型钢 90×60×6',
    // Common validation and command-state feedback shown by the studio.
    'Full screen is not available in this browser.':'此浏览器不支持全屏模式。',
    'Kernel ready.':'几何内核已就绪。','Display meshing failed.':'显示网格生成失败。',
    'Apply or cancel the active command first.':'请先应用或取消当前命令。','Finish or cancel the current action first.':'请先完成或取消当前操作。',
    'Nothing to undo.':'没有可撤销的操作。','Nothing to redo.':'没有可重做的操作。',
    'Structural members are available in a part document.':'结构构件功能仅适用于零件文档。',
    'The selected feature is not a structural member.':'所选特征不是结构构件。',
    'Create a direct two-point polyline Path before adding a structural member.':'添加结构构件前，请先创建由两个点组成的直线多段线路径。',
    'Sheet metal is available in a part document.':'钣金功能仅适用于零件文档。',
    'The selected feature is not a sheet-metal flange.':'所选特征不是钣金法兰。',
    'Create a closed polyline profile sketch on a datum plane before adding a base flange.':'添加基体法兰前，请先在基准面上创建闭合多段线轮廓草图。',
    'Structural treatments are available in a part document.':'结构处理功能仅适用于零件文档。',
    'The selected feature is not a structural treatment.':'所选特征不是结构处理特征。',
    'Create a structural member before adding a trim, corner, gusset, or end cap.':'添加修剪、拐角、加劲板或端盖前，请先创建结构构件。',
    'The selected feature is not a weld bead.':'所选特征不是焊缝。',
    'Create two structural members before adding a weld bead.':'添加焊缝前，请先创建两个结构构件。',
    'Hole Wizard is available in a part document.':'孔向导功能仅适用于零件文档。',
    'Build or select a target body before creating a Hole Wizard feature.':'创建孔向导特征前，请先生成或选择目标实体。',
    'The selected feature is not a Hole Wizard feature.':'所选特征不是孔向导特征。',
    'Create Assembly starts from a standalone active part.':'创建装配需要从独立的活动零件开始。',
    'Open or create an assembly before using this command.':'使用此命令前，请先打开或创建装配。',
    'No assembly component is currently being edited in context.':'当前没有正在上下文中编辑的装配组件。',
    'Select a direct component occurrence to duplicate.':'请选择一个直接组件实例以创建副本。',
    'Select a direct part occurrence to make independent.':'请选择一个直接零件实例以将其转为独立副本。',
    'This component definition has no editable parameters.':'此组件定义没有可编辑参数。',
    'This component has a fixed placement and cannot be dragged.':'此组件的位置已固定，无法拖动。',
    'Inspection authoring requires an assembly document.':'检查项目的创建需要装配文档。',
    'Select a body or component before saving a measurement.':'保存测量结果前，请先选择实体或组件。',
    'Select a component body before assigning a material.':'指定材料前，请先选择组件实体。',
    'Select a body before using a transform command.':'使用变换命令前，请先选择实体。',
    'Select a target body before using Boolean Split.':'使用布尔分割前，请先选择目标实体。',
    'Boolean Split requires a separate exact tool body.':'布尔分割需要一个独立的精确工具实体。',
    'That direct-edit operation is not supported.':'不支持此直接编辑操作。',
    'That direct-edit feature no longer exists.':'此直接编辑特征已不存在。',
    'Build a solid body before using direct face editing.':'使用面直接编辑前，请先生成实体。',
    'Sketch reuse is available in a part document.':'草图复用功能仅适用于零件文档。',
    'Parameter names are letters, digits and _, starting with a letter.':'参数名称只能包含字母、数字和下划线，且必须以字母开头。',
    'Parameter values are plain numbers (expressions live in the dimension fields).':'参数值必须是纯数字（表达式应填写在尺寸字段中）。',
    'Unsupported CAD export format.':'不支持此 CAD 导出格式。',
    'Add a feature or visible component body first.':'请先添加特征或可见的组件实体。',
    'Captured two persistent topology references for the placed dimension.':'已为标注尺寸捕获两个持久化拓扑引用。',
    'Captured one persistent topology reference for the GD&T record.':'已为 GD&T 记录捕获一个持久化拓扑引用。',
    // Feature tree, inspector, selection and contextual status labels.
    'Assembly occurrences':'装配实例','Active body':'活动实体','Body properties':'实体属性','Mate properties':'配合属性',
    'Pattern occurrence':'阵列实例','Linked generated occurrence':'关联生成实例','Source':'源对象','Occurrences':'组件实例',
    'References':'引用','FAILED · last valid body remains visible':'失败 · 仍显示上一个有效实体','Active: ':'活动实体：',
    'Fully defined':'完全约束','Solving…':'正在求解…','Conflict':'冲突','DOF remaining':'个自由度剩余',
    'Part document required':'需要零件文档','No active body':'没有活动实体','Authored inputs':'输入参数','Repair path':'修复建议',
    'Agent transaction':'智能体事务','Review the exact validated document operations below. The editable project remains unchanged until Apply.':'请检查下方已验证的文档操作。点击“应用”前，可编辑项目不会发生更改。',
    'No other saved parts yet':'暂无其他已保存零件','Local parts unavailable':'本地零件不可用',
    'No persistently named planar faces are available':'没有可用的持久命名平面','PartMode local agent bridge':'PartMode 本地智能体桥接',
    'No drawing set is initialized. PDF output uses one temporary A4 sheet.':'尚未初始化工程图集。PDF 输出将使用临时 A4 图纸。',
    'The first solid feature creates a body.':'第一个实体特征将创建一个实体。','No active structural members are available. Create or restore a member before authoring this cut list.':'没有可用的活动结构构件。请先创建或恢复构件，再编制此切割清单。',
    'No persistently named planar faces are available':'没有可用的持久命名平面','No authored alignment':'尚无已创建的对齐关系',
    'Linked generated occurrence':'关联生成实例','Independent B-rep':'独立边界表示','Fillet weld bead':'角焊缝','Direct edit':'直接编辑',
    'Boolean':'布尔运算','Loft':'放样','Sweep':'扫掠','Mate':'配合','Assembly':'装配','Cut':'切除',
    'Sketch plane':'草图平面','Constraint type':'约束类型','Add constraint':'添加约束','Reference only':'仅作参考',
    'No feature or body selected':'未选择特征或实体','Selection properties':'选择属性','Feature properties':'特征属性',
    'Assembly display modes require an assembly document.':'装配显示模式需要装配文档。',
    'The selected feature is not a structural member.':'所选特征不是结构构件。','The selected feature is not a sheet-metal flange.':'所选特征不是钣金法兰。',
    'The selected feature is not a weld bead.':'所选特征不是焊缝。','The selected feature is not a Hole Wizard feature.':'所选特征不是孔向导特征。',
    // Feature-history names and viewport interaction labels.
    'Extrude':'拉伸','Revolve':'旋转','Fillet':'圆角','Chamfer':'倒角','Shell':'抽壳','Boolean':'布尔运算',
    'Transform':'变换','Split':'分割','Independent B-rep':'独立边界表示','Direct edit':'直接编辑','Feature':'特征',
    'Fillet weld bead':'角焊缝','Trim / extend':'修剪 / 延伸','Corner treatment':'拐角处理','Gusset':'加劲板','End cap':'端盖',
    'Push / Pull':'推拉','Direct Push/Pull':'直接推拉','Replace Face':'替换面','Delete Face':'删除面',
    'Inherit part state':'继承零件状态','Included':'包含','Suppressed':'已压缩','Suppression state for':'特征压缩状态：',
    'Linked generated occurrence':'关联生成实例','Selected component occurrence: ':'已选择组件实例：','Selected assembly ':'已选择装配：',
    'The selected feature is not a structural treatment.':'所选特征不是结构处理特征。',
    'The selected feature is not a Hole Wizard feature.':'所选特征不是孔向导特征。',
    'The selected feature is not a weld bead.':'所选特征不是焊缝。',
    'No active body':'没有活动实体','No active structural members are available. Create or restore a member before authoring this cut list.':'没有可用的活动结构构件。请先创建或恢复构件，再编制此切割清单。',
    'No other saved parts yet':'暂无其他已保存零件','Local parts unavailable':'本地零件不可用',
    'No persistently named planar faces are available':'没有可用的持久命名平面','No drawing set is initialized. PDF output uses one temporary A4 sheet.':'尚未初始化工程图集。PDF 输出将使用临时 A4 图纸。',
    'The numeric signed-distance control remains available while the selected planar face is rebuilding.':'所选平面重建期间，仍可使用数值有符号距离控件。',
    'No exact cylindrical face captured.':'未捕获精确圆柱面。','Apply exact preview':'应用精确预览','Preview the exact typed transaction before applying it.':'应用前请预览精确的类型化事务。',
    'Run the exact preview before applying Thread.':'应用螺纹前，请先运行精确预览。','Loading local parts…':'正在加载本地零件…',
    '0 references':'0 个引用','0 sketches':'0 个草图','0 patterns':'0 个阵列','0 occurrences':'0 个实例','0 mates':'0 个配合','0 saved':'0 个已保存项目',
    'Assembly occurrences':'装配实例','Pattern occurrence':'阵列实例','Body properties':'实体属性','Mate properties':'配合属性',
    'Fully defined':'完全约束','Solving…':'正在求解…','Conflict':'冲突','Part document required':'需要零件文档',
    'Authored inputs':'输入参数','Repair path':'修复建议','Agent transaction':'智能体事务',
    'No other saved parts yet':'暂无其他已保存零件','No active structural members are available. Create or restore a member before authoring this cut list.':'没有可用的活动结构构件。请先创建或恢复构件，再编制此切割清单。',
    "Studio is still starting — try Recover again in a moment.":"工作台仍在启动，请稍后重试恢复。",
    "The studio failed to load. Check your connection and reload.":"工作台加载失败。请检查网络连接并重新加载。",
    "The CAD kernel could not restart. Reload to retry: ":"CAD 几何内核无法重启。请重新加载后重试：",
    "The CAD kernel worker stopped. Restarting from your last committed state…":"CAD 几何内核工作线程已停止，正在从上次提交的状态恢复…",
    "Loading the CAD kernel (one-time ~11 MB download, then cached)…":"正在加载 CAD 几何内核（首次下载约 11 MB，之后将使用缓存）…",
    "The CAD kernel reset after a STEP reader fault. Retrying the import once…":"STEP 读取器发生故障后 CAD 几何内核已重置，正在重试一次导入…",
    "No local PartMode agent is waiting. Start the integration and choose Connect agent again.":"没有正在等待的本地 PartMode 智能体。请启动集成程序，然后重新选择“连接智能体”。",
    "This client uses structured, revision-controlled CAD commands. It cannot inspect the page or control the pointer.":"此客户端使用结构化且受版本控制的 CAD 命令，不能检查页面或控制鼠标指针。",
    "Add-in modules must be 2 MiB or smaller.":"插件模块大小不得超过 2 MiB。",
    "Add-in disabled.":"插件已禁用。",
    "Add-in unregistered.":"插件已取消注册。",
    "Add-in command completed.":"插件命令已完成。",
    "PDM is not initialized for this project.":"此项目尚未初始化 PDM。",
    "Apply or cancel the active modeling command before opening Configurations.":"打开配置管理前，请先应用或取消当前建模命令。",
    "Select a direct component occurrence to replace.":"请选择一个直接组件实例进行替换。",
    "Select a direct part occurrence to configure as a variant.":"请选择一个直接零件实例，将其配置为变体。",
    "Select a direct component occurrence to transform.":"请选择一个直接组件实例进行变换。",
    "Select a direct part component to edit in context.":"请选择一个直接零件组件以进行上下文内编辑。",
    "Select a direct component occurrence to pattern.":"请选择一个直接组件实例进行阵列。",
    "Select a direct component occurrence to explode.":"请选择一个直接组件实例进行爆炸视图操作。",
    "Create Distance mates before grouping axial stages.":"请先创建距离配合，再对轴向阶段进行分组。",
    "Select a body before using this advanced modifier.":"使用此高级修改工具前，请先选择一个实体。",
    "Select a source body before creating a pattern.":"创建阵列前，请先选择源实体。",
    "A direct-edit feature cannot change operation family.":"直接编辑特征不能更改操作类型。",
    "Inspection failed: ":"检查失败：",
    "The CAD kernel failed: ":"CAD 几何内核发生错误：",
    "Add-in load failed: ":"插件加载失败：",
    "Add-in action failed: ":"插件操作失败：",
    "PDM action failed: ":"PDM 操作失败：",
    "Export failed: ":"导出失败：",
    "Drawing failed: ":"工程图生成失败：",
    "DXF drawing failed: ":"DXF 工程图生成失败：",
    "Dimension capture failed: ":"尺寸捕获失败：",
    "GD&T capture failed: ":"GD&T 捕获失败：",
    "Drawing set failed: ":"工程图集生成失败：",
    "Constraint editor unavailable: ":"约束编辑器不可用：",
    "Could not save orientation: ":"无法保存视图方向：",
    "Could not save display state: ":"无法保存显示状态：",
    "Could not activate orientation: ":"无法激活视图方向：",
    "Could not activate display state: ":"无法激活显示状态：",
    "Could not update scene: ":"无法更新场景：",
    "Could not delete saved view state: ":"无法删除已保存的视图状态：",
    "Invalid saved view state: ":"已保存的视图状态无效：",
    "Saved scene settings are invalid: ":"已保存的场景设置无效：",
    "Scene and lighting updated.":"场景与光照已更新。",
    "Base plane selected · looking normal to XY.":"已选择基准面 · 当前沿 XY 平面法向观察。",
    "Click overlapping geometry before using Select other":"使用“选择其他”前，请先单击重叠几何体。",
    "No overlapping selectable item is available.":"没有可选择的重叠对象。",
    "Build something first — fillets round the edges of an existing part.":"请先创建实体，圆角用于处理现有零件的边。",
    "Build something first — Shell hollows an existing part.":"请先创建实体，抽壳用于将现有零件内部掏空。",
    "No flat faces to sketch on yet.":"当前没有可用于绘制草图的平面。",
    "Pick at least one edge (click the dark lines on the part).":"请至少选择一条边（单击零件上的深色线条）。",
    "Pick at least one face to open — that face becomes the mouth of the hollow.":"请至少选择一个要移除的面，该面将成为空腔开口。",
    "Draw at least one reusable sketch member before applying.":"应用前请至少绘制一个可复用草图元素。",
    "A linear pattern needs a spacing — set ΔX or ΔY.":"线性阵列需要设置间距，请设置 ΔX 或 ΔY。",
    "Name the new body before applying.":"应用前请为新实体命名。",
    "Choose a target body.":"请选择目标实体。",
    "Draw at least one shape.":"请至少绘制一个图形。",
    "Closed profile recognised — the region is ready to Press / Pull.":"已识别封闭轮廓，该区域可以进行按压 / 拉动。",
    "Polygon needs at least three points — click them, then double-click to close.":"多边形至少需要三个点，请依次单击各点，然后双击闭合。",
    "This detached canvas result is not part of the document until the exact preview is committed.":"此分离画布结果在精确预览提交前不会写入文档。",
    "The document remains unchanged until this exact preview is committed.":"在提交此精确预览之前，文档保持不变。",
    "Confirmation is required for this destructive change.":"此破坏性更改需要确认。",
    "Thread is available in a part document.":"螺纹功能仅适用于零件文档。",
    "The local CAD agent launch request is invalid or uses an unsupported bridge.":"本地 CAD 智能体启动请求无效，或使用了不受支持的桥接程序。",
    "Finding the local agent session to recover…":"正在查找要恢复的本地智能体会话…",
    "Finding the local CAD agent…":"正在查找本地 CAD 智能体…",
    "Switch this pattern to Linked occurrences before dissolving or making one occurrence independent.":"解散阵列或将单个实例转为独立实例前，请先切换为关联实例模式。",
    "This pattern has no active linked occurrences to dissolve.":"此阵列没有可解散的活动关联实例。",
    "A closed spline needs at least three points.":"闭合样条曲线至少需要三个点。",
    "A spline needs at least two points.":"样条曲线至少需要两个点。",
    "Project works with constrained sketches — this sketch uses free shapes.":"投影功能适用于约束草图；当前草图使用自由图形。",
    "Nothing to project — this sketch is not on a body face.":"没有可投影对象：当前草图不在实体面上。",
    "Reference edges are already projected into this sketch.":"参考边已经投影到此草图中。",
    "Nothing to project on this face.":"此面上没有可投影对象。",
    "Those three points are in a straight line — bow the middle click out to give the arc a radius.":"这三个点位于同一直线上。请将中间点向外移动以形成圆弧。",
    "Resolve the sketch conflict before applying — ":"应用前请先解决草图约束冲突：",
    "constraints do not solve.":"约束无法求解。",
    "Heads up: part of your sketch is outside the face outline (dashed) — it may not attach to the part.":"注意：部分草图超出面轮廓（虚线区域），可能无法附着到零件。",
    "That feature no longer exists — nothing to apply.":"该特征已不存在，没有可应用的内容。",
    "Press / Pull is available for one base-plane Extrude profile.":"按压 / 拉动仅适用于单个基准面拉伸轮廓。",
    "Press / Pull distance must be between 0.5 and 10,000 mm.":"按压 / 拉动距离必须在 0.5 至 10,000 mm 之间。",
    "A polygon needs at least three points — click them, then double-click to close.":"多边形至少需要三个点。依次单击各点，然后双击闭合。",
    "A closed profile needs at least three connected lines.":"封闭轮廓至少需要三条相连线段。",
    "Polygon stays a free shape — use Line to draw constrained profiles.":"多边形将保持为自由图形；请使用直线绘制受约束轮廓。",
    "Arc draws into constrained sketches — this sketch uses free shapes.":"圆弧工具用于约束草图；当前草图使用自由图形。",
    "Mirror works on constrained sketches — draw with Line or Arc first, or start from a template.":"镜像适用于约束草图。请先使用直线或圆弧绘制，或从模板开始。",
    "Offset works on constrained sketches — draw with Line or Arc first, or start from a template.":"偏移适用于约束草图。请先使用直线或圆弧绘制，或从模板开始。",
    "Trim works on constrained sketches — draw with Line or Arc first, or start from a template.":"修剪适用于约束草图。请先使用直线或圆弧绘制，或从模板开始。",
    "Trim would remove geometry used by a reusable-sketch placement relation. Delete or rewrite that relation first.":"修剪将移除可复用草图放置关系引用的几何。请先删除或重新定义该关系。",
    "That trim conflicts with existing constraints — remove the dimension holding it first.":"该修剪操作与现有约束冲突，请先移除限制该几何的尺寸约束。",
    "Spline draws into constrained sketches — this sketch uses free shapes.":"样条曲线工具用于约束草图；当前草图使用自由图形。",
    "Point fixed.":"点已固定。",
    "Point released.":"点已解除固定。",
    "Constraint deleted.":"约束已删除。",
    "That surface is curved — pick a flat face.":"该表面为曲面，请选择平面。",
    "Pan mode · drag the canvas to move the view.":"平移模式 · 拖动画布以移动视图。",
    "Orbit mode · drag the canvas to rotate the part.":"旋转模式 · 拖动画布以旋转零件。",
    "Box select: drag left-to-right for Window, or right-to-left for Crossing.":"框选：从左向右拖动为窗口选择，从右向左拖动为交叉选择。",
    "Model fitted to the viewport.":"模型已缩放至适合视口。",
    "The project changed while the Boolean was being checked — run it again on the current bodies.":"布尔检查期间项目发生变化，请针对当前实体重新执行检查。",
    "All model items are visible.":"所有模型项目均已显示。",
    "Section views require an assembly document.":"剖视图需要装配文档。",
    "Save a section view before using Shift+S.":"使用 Shift+S 前，请先保存剖视图。",
    "Select an editable feature or mate before using Edit.":"使用编辑功能前，请选择可编辑特征或配合。",
    "Select a feature, body, component, or mate before using Suppress.":"使用压缩功能前，请选择特征、实体、组件或配合。",
    "Restored your part — rebuilding…":"已恢复零件，正在重新构建…",
  });
  const EN = Object.freeze({});
  const originalText = new WeakMap();
  const renderedText = new WeakMap();
  const originalAttributes = new WeakMap();
  const renderedAttributes = new WeakMap();
  let language = (() => {
    try { return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'zh-CN'; }
    catch { return 'zh-CN'; }
  })();
  const preserveSpace = (input, translated) => {
    const leading = input.match(/^\s*/)?.[0] || '';
    const trailing = input.match(/\s*$/)?.[0] || '';
    return leading + translated + trailing;
  };
  function translate(input) {
    if (language === 'en' || !input) return input;
    const trimmed = input.trim();
    if (ZH[trimmed]) return preserveSpace(input, ZH[trimmed]);

    // Translate only fixed UI scaffolding in dynamic strings. Names, IDs,
    // measurements, diagnostic payloads and user-authored values stay intact.
    let match = trimmed.match(/^(\d+)\s+(features?|bodies?|occurrences?|mates?|sketches?|patterns?|saved)$/i);
    if (match) {
      const nouns = {
        feature:'个特征',features:'个特征',body:'个实体',bodies:'个实体',
        occurrence:'个组件实例',occurrences:'个组件实例',mate:'个配合',mates:'个配合',
        sketch:'个草图',sketches:'个草图',pattern:'个阵列',patterns:'个阵列',saved:'项已保存'
      };
      return preserveSpace(input, match[1] + ' ' + nouns[match[2].toLowerCase()]);
    }

    match = trimmed.match(/^(\d+) created · (\d+) updated · (\d+) deleted\.(.*)$/s);
    if (match) {
      const tail = match[4];
      const translatedTail = ZH[tail.trim()];
      return preserveSpace(input,
        match[1] + ' 项已创建 · ' + match[2] + ' 项已更新 · ' + match[3] + ' 项已删除。' +
        (translatedTail ? preserveSpace(tail, translatedTail) : tail));
    }

    match = trimmed.match(/^Active branch: (.+) · head (.+) · (\d+) immutable versions?$/);
    if (match) return preserveSpace(input,
      '活动分支：' + match[1] + ' · 头版本 ' + match[2] + ' · ' + match[3] + ' 个不可变版本');

    match = trimmed.match(/^Segment (\d+):(.*)$/s);
    if (match) return preserveSpace(input, '线段 ' + match[1] + '：' + match[2]);

    match = trimmed.match(/^(\d+) exact profile edges · area (.+)$/);
    if (match) return preserveSpace(input, match[1] + ' 条精确型材边 · 面积 ' + match[2]);

    match = trimmed.match(/^90-degree bend · thickness (.+) mm · exact bend allowance (.+)$/);
    if (match) return preserveSpace(input, '90 度折弯 · 板厚 ' + match[1] + ' mm · 精确折弯展开量 ' + match[2]);

    match = trimmed.match(/^Flat sheet · one exact prism of the closed profile · thickness (.+) mm$/);
    if (match) return preserveSpace(input, '平板 · 封闭轮廓的单个精确棱柱 · 板厚 ' + match[1] + ' mm');

    match = trimmed.match(/^(.+) wants to connect$/);
    if (match) return preserveSpace(input, match[1] + ' 请求连接');

    // Transaction summaries are generated from operation metadata. Translate
    // the action grammar while preserving authored names and parameter values.
    const transactionPatterns = [
      [/^Create parameter (.+) = (.+)$/, (m) => '创建参数 ' + m[1] + ' = ' + m[2]],
      [/^Rename (.+) to (.+) and set it to (.+)$/, (m) => '将 ' + m[1] + ' 重命名为 ' + m[2] + '，并将其值设为 ' + m[3]],
      [/^Rename (.+) to (.+)$/, (m) => '将 ' + m[1] + ' 重命名为 ' + m[2]],
      [/^Set (.+) = (.+)$/, (m) => '设置 ' + m[1] + ' = ' + m[2]],
      [/^Delete parameter (.+)$/, (m) => '删除参数 ' + m[1]],
      [/^Move (.+) before (.+)$/, (m) => '将 ' + m[1] + ' 移动到 ' + m[2] + ' 之前'],
      [/^Move (.+) to the end of history$/, (m) => '将 ' + m[1] + ' 移动到历史记录末尾'],
      [/^Roll back after (.+)$/, (m) => '回滚到 ' + m[1] + ' 之后'],
      [/^Delete (.+) and dependent structure$/, (m) => '删除 ' + m[1] + ' 及其依赖结构'],
      [/^Delete (.+) and dependent assembly structure$/, (m) => '删除 ' + m[1] + ' 及其依赖装配结构'],
      [/^Activate (.+)$/, (m) => '激活 ' + m[1]],
      [/^Set (.+) spacing to (.+) mm$/, (m) => '将 ' + m[1] + ' 间距设为 ' + m[2] + ' mm'],
      [/^(Show|Hide) (.+) and set skipped occurrences to (.+)$/, (m) => (m[1] === 'Show' ? '显示 ' : '隐藏 ') + m[2] + '，并将跳过的实例设为 ' + m[3]],
      [/^(Show|Hide) (.+)$/, (m) => (m[1] === 'Show' ? '显示 ' : '隐藏 ') + m[2]],
      [/^Set (.+) skipped occurrences to (.+)$/, (m) => '将 ' + m[1] + ' 跳过的实例设为 ' + m[2]],
      [/^Update (.+)$/, (m) => '更新 ' + m[1]],
      [/^Dissolve (.+) into (\d+) independent exact bodies$/, (m) => '将 ' + m[1] + ' 解散为 ' + m[2] + ' 个独立精确实体'],
      [/^Make (.+) occurrence (\d+) independent$/, (m) => '将 ' + m[1] + ' 的第 ' + m[2] + ' 个实例转为独立实例'],
      [/^Make (.+) the active body$/, (m) => '将 ' + m[1] + ' 设为活动实体'],
      [/^(Suppress|Restore) (.+)$/, (m) => (m[1] === 'Suppress' ? '压缩 ' : '恢复 ') + m[2]],
      [/^Delete (.+)$/, (m) => '删除 ' + m[1]],
      [/^Subtract (.+) from (.+)$/, (m) => '从 ' + m[2] + ' 中减去 ' + m[1]],
      [/^Intersect (.+) with (.+)$/, (m) => '使 ' + m[1] + ' 与 ' + m[2] + ' 相交'],
      [/^Union (.+) with (.+)$/, (m) => '合并 ' + m[1] + ' 与 ' + m[2]],
      [/^Set (.+) pattern to (\d+) occurrences · centre (.+)$/, (m) => '将 ' + m[1] + ' 阵列设为 ' + m[2] + ' 个实例 · 中心 ' + m[3]],
      [/^Set (.+) pattern to (\d+) occurrences · spacing (.+)$/, (m) => '将 ' + m[1] + ' 阵列设为 ' + m[2] + ' 个实例 · 间距 ' + m[3]],
      [/^Create through-all assembly (.+) (.+) on (\d+) target bodies$/, (m) => '在 ' + m[3] + ' 个目标实体上创建贯穿式装配 ' + m[1] + ' ' + m[2]]
    ];
    for (const [pattern, render] of transactionPatterns) {
      const transactionMatch = trimmed.match(pattern);
      if (transactionMatch) return preserveSpace(input, render(transactionMatch));
    }

    const prefixes = [
      ['Recovered ', '已恢复：'],
      ['Selected ', '已选择：'],
      ['Activated ', '已激活：'],
      ['Undid: ', '已撤销：'],
      ['Redid: ', '已重做：'],
      ['Project revision ', '项目修订版本 '],
      ['Saved view orientation ', '已保存视图方向 '],
      ['Saved display state ', '已保存显示状态 '],
      ['Deleted saved ', '已删除已保存的 '],
      ['Could not open Structural member: ', '无法打开结构构件：'],
      ['Could not open Sheet metal: ', '无法打开钣金工具：'],
      ['Could not open Structural treatment: ', '无法打开结构处理工具：'],
      ['Could not open Weld bead: ', '无法打开焊缝工具：'],
      ['Could not open Thread: ', '无法打开螺纹工具：'],
      ['Could not import DXF: ', '无法导入 DXF：'],
      ['Could not continue: ', '无法继续：'],
      ['Pattern materialization failed: ', '阵列实体化失败：'],
      ['The CAD kernel failed: ', 'CAD 几何内核发生错误：'],
      ['Inspection failed: ', '检查失败：'],
      ['Export failed: ', '导出失败：'],
      ['Drawing failed: ', '工程图生成失败：'],
      ['DXF drawing failed: ', 'DXF 工程图生成失败：'],
      ['Dimension capture failed: ', '尺寸捕获失败：'],
      ['GD&T capture failed: ', 'GD&T 捕获失败：'],
      ['Drawing set failed: ', '工程图集生成失败：'],
      ['Constraint editor unavailable: ', '约束编辑器不可用：'],
      ['Could not save orientation: ', '无法保存视图方向：'],
      ['Could not save display state: ', '无法保存显示状态：'],
      ['Could not activate orientation: ', '无法激活视图方向：'],
      ['Could not activate display state: ', '无法激活显示状态：'],
      ['Could not update scene: ', '无法更新场景：'],
      ['Add-in load failed: ', '插件加载失败：'],
      ['Add-in action failed: ', '插件操作失败：'],
      ['PDM action failed: ', 'PDM 操作失败：']
      ['Could not import STEP: ', '无法导入 STEP：'],
      ['Drawing view failed: ', '工程图视图生成失败：'],
      ['Derived drawing view failed: ', '派生工程图视图生成失败：'],
      ['Boolean preview failed: ', '布尔预览失败：'],
      ['Boolean not applied: ', '未应用布尔操作：'],
      ['Dimension not changed: ', '尺寸未更改：'],
      ['Constraint not deleted: ', '未删除约束：'],
      ['Not a usable value: ', '数值无效：']
    ];
    for (const [prefix, translatedPrefix] of prefixes) {
      if (trimmed.startsWith(prefix)) return preserveSpace(input, translatedPrefix + trimmed.slice(prefix.length));
    }

    return input;
  }
  function translateTextNode(node) {
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    else if (node.nodeValue !== renderedText.get(node)) originalText.set(node, node.nodeValue);
    const result = translate(originalText.get(node));
    if (node.nodeValue !== result) node.nodeValue = result;
    renderedText.set(node, result);
  }
  function translateElementAttributes(element) {
    if (!originalAttributes.has(element)) originalAttributes.set(element, new Map());
    if (!renderedAttributes.has(element)) renderedAttributes.set(element, new Map());
    const originals = originalAttributes.get(element);
    const rendered = renderedAttributes.get(element);
    for (const name of ['title','aria-label','placeholder','value']) {
      if (name === 'value' && !((element.tagName === 'INPUT' && /^(button|submit|reset)$/i.test(element.type)) || element.tagName === 'BUTTON')) continue;
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      if (!originals.has(name) || current !== rendered.get(name)) originals.set(name, current);
      const result = translate(originals.get(name));
      if (current !== result) element.setAttribute(name, result);
      rendered.set(name, result);
    }
  }
  function apply(root = document) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('script,style,noscript,code,pre,[data-no-translate]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
    if (root.nodeType === Node.ELEMENT_NODE) translateElementAttributes(root);
    root.querySelectorAll?.('[title],[aria-label],[placeholder],[value]').forEach(translateElementAttributes);
    document.documentElement.lang = language;
    if (ORIGINAL_DOCUMENT_TITLE) document.title = language === 'en' ? ORIGINAL_DOCUMENT_TITLE : translate(ORIGINAL_DOCUMENT_TITLE);
    const button = document.getElementById('pm-language-toggle');
    if (button) {
      button.textContent = language === 'zh-CN' ? 'EN' : '中文';
      button.title = language === 'zh-CN' ? '切换到英文' : 'Switch to Chinese';
      button.setAttribute('aria-label', button.title);
    }
  }
  function installToggle() {
    const actions = document.querySelector('.ws-app-actions');
    if (!actions || document.getElementById('pm-language-toggle')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'pm-language-toggle';
    button.className = 'ws-quick-btn pm-language-toggle';
    button.textContent = 'EN';
    button.setAttribute('data-no-translate', '');
    button.addEventListener('click', () => {
      language = language === 'zh-CN' ? 'en' : 'zh-CN';
      try { localStorage.setItem(STORAGE_KEY, language); } catch {}
      apply();
    });
    actions.insertBefore(button, actions.firstChild);
  }
  function start() {
    installToggle();
    apply();
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === 'characterData') translateTextNode(record.target);
        else if (record.type === 'attributes') translateElementAttributes(record.target);
        else {
          for (const node of record.addedNodes) {
            if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
            else if (node.nodeType === Node.ELEMENT_NODE) apply(node);
          }
        }
      }
      installToggle();
    });
    observer.observe(document.body, {
      childList:true, subtree:true, characterData:true, attributes:true,
      attributeFilter:['title','aria-label','placeholder','value']
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once:true });
  else start();
})();
