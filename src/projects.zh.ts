import type { projects } from './projects';

type Translation = Partial<Pick<(typeof projects)[number],
  'title' | 'kind' | 'description' | 'tags' | 'linkLabel' | 'secondaryLabel' | 'note'>>;

export const chineseProjects: Record<string, Translation> = {
  'Pan-agent': {
    kind: '终端智能体',
    description: 'Pan Agent 可以读写项目文件，经你批准后运行 Shell 命令，并保存执行记录供回放。原生沙箱限定了操作范围，编程时还可以直接引用公开文档的内容。',
    tags: 'TypeScript · 原生沙箱 · 审批与回放',
    linkLabel: '查看源码', secondaryLabel: '从 npm 安装',
    note: 'npm 版本为 0.1.11。运行 pan-agent configure 开始配置，或直接体验无需 API 密钥的离线演示。上方视频随 v0.1.5 发布，录制的是 v0.1.4，当时还没有现在的沙箱和文档读取功能。',
  },
  'pi-agent-platform': {
    kind: '实验性服务',
    description: '基于 Pi SDK、Go 和 PostgreSQL 的智能体服务。重启后仍能查到任务记录，SSE 断线后可以从上次的游标继续读取。Pi 管理模型上下文，PostgreSQL 保存任务状态和事件。可选的 vLLM 后端已用真实的 Qwen 模型做过集成实验。',
    linkLabel: '查看系统架构', secondaryLabel: '查看 vLLM 集成实验',
    note: '该实验服务面向单个使用者，默认用固定数据模拟模型响应。11 月 14 日的真实模型实验与独立阶段评审已有记录，最终提交仍待验收。这些结果不能用来推断生产环境的容量。',
  },
  horizon: {
    title: '字母也有引力', kind: '本站',
    description: '一个在页面中央缓慢漂移的 ASCII 黑洞，也是通往作品的入口。标题里的每个字都受引力牵引，点击后，字符会随着你一起落入下一个空间。',
    tags: 'WebGL 2 · GLSL · 交互设计', linkLabel: '查看本站源码', secondaryLabel: '原版渲染器',
    note: '基于 SiddDevZ 的 horizon 项目改编，原始黑洞渲染器采用 MIT 许可。',
  },
  'Go2-Adaptive-LIO': {
    kind: '机器人 / 仿真',
    description: '在仿真中用键盘控制宇树 Go2 四足机器人，同时融合激光雷达和惯性测量数据进行建图。仓库提供房间、楼梯场景和 ROS 环境配置说明。',
    linkLabel: '查看项目仓库', note: '集成 Faster-LIO、Unitree Guide 和 ONNX Runtime。上游项目见仓库中的致谢。',
  },
  'Unitree-Go2-Adaptive-RL': {
    kind: '机器人 / 强化学习', description: '宇树 Go2 的自适应控制实验，涵盖策略训练、回放和 ONNX 导出。',
    tags: '强化学习 · Isaac Gym · ONNX', linkLabel: '查看训练与演示',
    note: '基于 legged_gym 和 rsl_rl 开发，环境要求见项目仓库。',
  },
  MA_Sentry: {
    kind: '机器人 / 系统集成',
    description: 'MA 战队 2024 年哨兵机器人项目。基于 ROS，集成激光惯性定位、地形分析、导航和决策模块，同时提供仿真与硬件通信功能。',
    tags: 'C++ · ROS · LiDAR / IMU · 导航', linkLabel: '查看系统源码', secondaryLabel: '观看 RViz 录屏',
    note: '团队项目，集成了 Faster-LIO 和 CMU 自主探索环境等上游组件。README 推荐使用 final 分支，上方建图视频也来自 README。',
  },
  'Warehouse-Omni-Navigation': {
    title: '仓库中的全向机器人导航', kind: '机器人 / 导航',
    description: '在模拟仓库里为全向机器人实现 ROS 导航。仓库提供仿真环境截图和启动步骤。',
    tags: 'ROS · C++ · 仿真', linkLabel: '查看仿真项目',
  },
  'PCA-Manim-Animation': {
    title: '用动画理解 PCA', kind: '数学 / 可视化',
    description: '用 Manim 把主成分分析（PCA）拟合平面的过程做成动画，解释怎样从点云中找出平面。',
    linkLabel: '查看动画源码', secondaryLabel: '观看讲解', note: '仓库收录动画源码，部分场景需要额外数据，详见 README。',
  },
  'math-animation': {
    title: '贝塞尔曲线与 Manim', kind: '数学 / 动画',
    description: '在自动驾驶中，怎样把多段贝塞尔曲线拼成一条平滑路径？这段 Manim 动画展示了控制点的位置与曲线衔接处的连续性约束。',
    tags: 'Python · Manim · 几何', linkLabel: '查看动画源码', secondaryLabel: '在哔哩哔哩观看',
    note: '视频在哔哩哔哩发布，标题为《自动驾驶中的路径生成基础——多段贝塞尔曲线》。本站保留原声，分辨率为 360p。源码仓库还包含插值和牛顿法动画。',
  },
  MA_training: {
    kind: '工程 / 团队培训',
    description: 'MA 战队视觉组的培训笔记与参考资料，涵盖 C++ 编码规范、坐标变换、卡尔曼滤波、串口通信和 ROS，帮助队员熟悉机器人软件开发。',
    tags: 'C++ · ROS · 计算机视觉 · 团队培训', linkLabel: '查看培训资料',
    note: '代码风格示意图为参考资料，保留原作者 void_ccc 的署名。仓库还收录了培训笔记和外部参考文献。',
  },
  cc_geometry: {
    title: 'ASCII 旋转立方体', kind: '创意编程 / C++',
    description: '用 C++ 在终端里旋转一个立方体，再把它投影到字符网格上。每个面用一种 ASCII 字符绘制，深度缓冲区负责保留离视点最近的表面。',
    tags: 'C++ · 三维投影 · 深度缓冲 · ASCII', linkLabel: '查看渲染器源码',
    note: '使用 C++11 直接编译并运行原版 rotation_cube.cc。网页只对终端输出做了居中排版，几何形状和动画均来自原程序。',
  },
  skills: { title: '我的技能库', linkLabel: '浏览技能库' },
  bvi: {
    kind: 'AAAI 2027 · 已录用',
    description: '网格决定几何形状和可见性，神经网络根据观察方向预测颜色残差，补回顶点之间的外观细节。在相同渲染尺度下，13 个场景的平均 VGG-LPIPS 由 MeshSplatting 的 0.329 降至 0.260。',
    tags: '新视角合成 · 网格渲染', linkLabel: '查看代码', secondaryLabel: '论文与附录',
    note: '第一作者，AAAI 2027 已录用。代码、各场景结果和训练说明均已公开。训练需要 NVIDIA GPU 和 CUDA，仓库不含数据集和训练好的模型权重。',
  },
  'neurips-2026': {
    description: '用自然语言在重建的三维场景中寻找物体。MSR-3D 保留同一物体在不同视角下的多种外观特征，再用训练好的匹配器找出符合描述的实例。',
    tags: '三维场景理解 · 多视角表征 · 开放词汇', linkLabel: '查看代码', secondaryLabel: '项目主页与演示',
    note: '已公开 v1.2.0 推理代码和匹配器权重，配套场景数据版本为 v1.1.0。项目主页提供交互式三维示例和基准测试结果。',
  },
};
