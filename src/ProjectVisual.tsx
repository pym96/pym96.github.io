import { useChinese } from './language';
import { useEffect, useRef } from 'react';

type Visual = { image: string; video?: string; imageTarget?: string; caption: string; source: string; kind: string; alt: string };
const visuals: Record<string, Visual> = {
  'bvi': { image: 'bvi-comparison.jpg', imageTarget: '/media/bvi-comparison.jpg', caption: 'Held-out views and detail crops from the paper: ground truth, MiLo, MeshSplatting, and BVI. Open the image for the full-resolution comparison.', source: 'https://github.com/pym96/BVI#check-the-paper-numbers-first', kind: 'AAAI 2027 / PAPER RESULTS', alt: 'BVI paper comparison showing novel-view renderings and magnified details across four columns' },
  'MA_Sentry': { image: 'ma-sentry-mapping.webp', video: 'ma-sentry-mapping.mp4', caption: 'Mapping in RViz: the short recording linked in the MA Sentry README.', source: 'https://github.com/pym96/MA_Sentry/tree/final', kind: 'MAPPING / REPOSITORY RECORDING', alt: 'MA Sentry mapping point cloud displayed in RViz' },
  'cc_geometry': { image: 'ascii-cube.webp', video: 'ascii-cube.mp4', caption: 'Actual output from rotation_cube.cc, compiled and run locally. Terminal characters are centered and typeset for this preview.', source: 'https://github.com/pym1900/cc_geometry/blob/main/rotation_cube.cc', kind: 'C++ / EXECUTABLE OUTPUT', alt: 'An ASCII cube rotating in three dimensions, with different characters on each face' },
  'MA_training': { image: 'ma-training.png', imageTarget: '/media/ma-training.png', caption: 'C++ style reference for team learning; original void_ccc credit retained. Click the image to read it at full resolution.', source: 'https://github.com/pym96/MA_training', kind: 'TEAM LEARNING / C++ REFERENCE', alt: 'Annotated C++ source and header examples explaining naming, includes, interfaces, and code conventions' },
  'math-animation': { image: 'bezier-published.webp', video: 'bezier-published.mp4', caption: 'My published tutorial on piecewise Bézier curves and path generation for autonomous driving. Full video; higher-resolution playback on Bilibili.', source: 'https://www.bilibili.com/video/BV1MkVwzzECU/', kind: 'MANIM / PUBLISHED TUTORIAL', alt: 'Piecewise Bézier curves with control points and continuity constraints, from my path-generation tutorial' },
  'Pan-agent': { image: 'pan-agent-markdown.webp', video: 'pan-agent-markdown.mp4', caption: 'Live Markdown streaming in the installed TUI. v0.1.5 recording of runtime v0.1.4; one Kimi Code response, no tool calls.', source: 'https://github.com/pym96/Pan-agent/releases/tag/v0.1.5', kind: 'LIVE TUI / VERSIONED RECORDING', alt: 'Pan Agent streaming a formatted bilingual Markdown response in its terminal interface' },
  'Go2-Adaptive-LIO': { image: 'go2-lio.webp', video: 'go2-lio.mp4', caption: 'Quadruped simulation and mapping, from the repository demonstration.', source: 'https://github.com/pym96/Go2-Adaptive-LIO', kind: 'SIMULATION DEMO', alt: 'Go2 simulation and LiDAR mapping demonstration' },
  'Unitree-Go2-Adaptive-RL': { image: 'go2-rl.webp', video: 'go2-rl.mp4', caption: 'Go2 control demonstration from the project README.', source: 'https://github.com/pym96/Unitree-Go2-Adaptive-RL', kind: 'CONTROL DEMO', alt: 'Unitree Go2 reinforcement-learning control demonstration' },
  'Warehouse-Omni-Navigation': { image: 'warehouse.webp', caption: 'The warehouse simulation environment shown in the repository.', source: 'https://github.com/pym96/Warehouse-Omni-Navigation', kind: 'SIMULATION CAPTURE', alt: 'Warehouse simulation with an omnidirectional robot' },
  'PCA-Manim-Animation': { image: 'pca.webp', caption: 'Cover of my explainer on PCA for plane fitting. Open the video to see the animations.', source: 'https://www.bilibili.com/video/BV13bsVzMEAB/', kind: 'VIDEO COVER', alt: 'Video cover for the PCA plane-fitting explainer' },
  'horizon': { image: 'horizon.webp', caption: 'The ASCII renderer used in this portfolio, adapted from SiddDevZ / horizon.', source: '/experiments/horizon/index.html?preset=video', kind: 'LIVE EXPERIMENT CAPTURE', alt: 'The rotating ASCII black hole surrounded by text' },
  'neurips-2026': { image: 'msr.webp', video: 'msr.mp4', caption: 'Query: “orange cat”. A released MSR-3D scene-query demonstration.', source: 'https://sparklingpumpkin.github.io/MSR-3D/', kind: '3D QUERY DEMO', alt: 'MSR-3D selecting the orange cat in a reconstructed 3D scene' },
};
const chineseVisuals: Record<string, Pick<Visual, 'kind' | 'caption' | 'alt'>> = {
  bvi: { kind: 'AAAI 2027 / 论文结果', caption: '论文中的测试视角与局部放大图。从左到右依次是真实图像、MiLo、MeshSplatting 和 BVI。点击查看原图。', alt: '四列新视角渲染结果与局部放大图' },
  MA_Sentry: { kind: '建图 / 项目录屏', caption: 'MA Sentry 仓库 README 中的 RViz 建图录屏。', alt: 'RViz 中的哨兵机器人建图点云' },
  cc_geometry: { kind: 'C++ / 程序输出', caption: '在本地编译运行 rotation_cube.cc 得到的终端输出，已为网页预览居中排版。', alt: '各面由不同字符组成的旋转立方体' },
  MA_training: { kind: '团队培训 / C++ 参考', caption: '团队学习用的 C++ 编码规范，保留原作者 void_ccc 的署名。点击查看原图。', alt: '带注释的 C++ 源文件与头文件，展示命名、头文件引用与接口规范' },
  'math-animation': { kind: 'Manim / 视频教程', caption: '我发布的多段贝塞尔曲线与自动驾驶路径生成教程。这里是完整视频，哔哩哔哩提供更高清的版本。', alt: '分段贝塞尔曲线的控制点和连续性约束' },
  'Pan-agent': { kind: '终端界面 / 版本录屏', caption: '终端实时显示 Markdown。v0.1.5 发布的录屏使用 v0.1.4 运行时，展示了一次 Kimi Code 回复，未调用工具。', alt: 'Pan Agent 在终端逐步显示双语 Markdown 回复' },
  'Go2-Adaptive-LIO': { kind: '仿真演示', caption: '项目仓库中的四足机器人仿真与建图演示。', alt: 'Go2 仿真与激光雷达建图' },
  'Unitree-Go2-Adaptive-RL': { kind: '控制演示', caption: '项目 README 中的 Go2 运动控制演示。', alt: '强化学习控制下的宇树 Go2' },
  'Warehouse-Omni-Navigation': { kind: '仿真截图', caption: '项目仓库中的仓库仿真环境。', alt: '全向机器人在模拟仓库中的场景' },
  'PCA-Manim-Animation': { kind: '视频封面', caption: '用 PCA 拟合平面的讲解视频封面，点击观看动画。', alt: 'PCA 平面拟合教程封面' },
  horizon: { kind: '实时渲染截图', caption: '本站使用的 ASCII 渲染器，改编自 SiddDevZ 的 horizon。', alt: '文字环绕的旋转 ASCII 黑洞' },
  'neurips-2026': { kind: '三维场景查询演示', caption: '用「橘猫」作为查询词，查看 MSR-3D 如何在场景中找到目标。', alt: 'MSR-3D 在重建的三维场景中选中橘猫' },
};
const workflows: Record<string, { steps: [string, string][]; caption: string; source: string }> = {
  'pi-agent-platform': { steps: [['01 / SERVICE', 'Go + PostgreSQL'], ['02 / EXECUTOR', 'Pi SDK'], ['03 / OPT-IN', 'Inference API + vLLM']], caption: 'Service schematic: PostgreSQL stores task events for SSE replay. The optional inference path has separate Qwen experiment evidence; final integration acceptance remains pending.', source: 'https://github.com/pym96/pi-agent-platform/tree/main/docs/evidence/pi-vllm-serve-20261111' },
};

export default function ProjectVisual({ id }: { id: string }) {
  const zh = useChinese();
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) node.pause(); });
    observer.observe(node);
    return () => { observer.disconnect(); node.pause(); };
  }, [id]);
  const visual = zh && visuals[id] ? { ...visuals[id], ...chineseVisuals[id] } : visuals[id];
  if (visual) return <figure className="project-visual">
    <div className="visual-label"><span>{visual.kind}</span><span>{visual.video ? (zh ? '播放演示 ↓' : 'PLAY TO EXPLORE ↓') : (zh ? '查看 ↗' : 'VIEW ↗')}</span></div>
    {visual.video ? <video ref={video} controls playsInline preload="none" poster={`/media/${visual.image}`} aria-label={visual.alt} src={`/media/${visual.video}`}><a href={`/media/${visual.video}`}>{zh ? '打开视频' : 'Open video'}</a></video> : <a className="visual-image-link" href={visual.imageTarget || visual.source} target="_blank" rel="noreferrer"><img src={`/media/${visual.image}`} alt={visual.alt} width="1280" height="720" loading="lazy" decoding="async" /></a>}
    <figcaption>{visual.caption} <a href={visual.source} target="_blank" rel="noreferrer">{zh ? '来源 ↗' : 'Source ↗'}</a></figcaption>
  </figure>;
  if (id === 'skills') return <section className="engineering-notes" aria-labelledby="engineering-heading">
    <h3 id="engineering-heading">{zh ? '我如何做工程' : 'How I build'}</h3>
    <p>{zh ? '动手之前，我会先把问题和限制想清楚。哪些功能必须可靠？哪些环节可能出错？运行起来要花多少钱？拆分模块时，我希望每一道边界都能让人更容易读懂代码、改动代码。' : 'I start with the problem and the limits: what needs to work, what can fail, and what it costs to run. When I split a system into modules, I want each boundary to make the code easier to understand and change.'}</p>
    <p>{zh ? '我用测试验证行为，修复缺陷后留下回归用例。判断优化是否值得，要看目标负载下的总成本。反复出现的错误，我会把它们变成工具能自动执行的检查。这个技能库也收录了独立评审和科研写作的工作方法。' : 'I check behavior with tests and keep regression cases when I fix bugs. I judge optimizations by the full cost on the target workload, and turn recurring mistakes into checks the tools can enforce. This library collects those practices alongside independent review and research-writing workflows.'}</p>
    <nav className="engineering-reading" aria-label={zh ? '阅读工程实践' : 'Read about my engineering practices'}>
      <a href="https://github.com/pym96/skills/tree/main/systems-design-reasoning" target="_blank" rel="noreferrer">{zh ? '系统设计推理 ↗' : 'Design reasoning ↗'}</a>
      <a href="https://github.com/pym96/skills/tree/main/regression-guard" target="_blank" rel="noreferrer">{zh ? '测试与回归 ↗' : 'Testing & regressions ↗'}</a>
      <a href="https://github.com/pym96/skills/tree/main/optimization-review" target="_blank" rel="noreferrer">{zh ? '优化评审 ↗' : 'Optimization review ↗'}</a>
      <a href="https://github.com/pym96/skills/tree/main/executable-contracts" target="_blank" rel="noreferrer">{zh ? '可执行契约 ↗' : 'Executable contracts ↗'}</a>
    </nav>
  </section>;
  const workflow = workflows[id];
  const steps = zh ? [['01 / 服务', 'Go + PostgreSQL'], ['02 / 执行器', 'Pi SDK'], ['03 / 可选', '推理 API + vLLM']] : workflow?.steps;
  if (workflow) return <figure className="project-visual visual-schematic">
    <div className="visual-label"><span>{zh ? '工作流程示意图' : 'WORKFLOW / SCHEMATIC'}</span><span>→</span></div>
    <ol className="workflow-steps">{steps.map(([label, title]) => <li key={label}><span>{label}</span><strong>{title}</strong></li>)}</ol>
    {id === 'pi-agent-platform' && <div className="skill-lenses">{zh ? 'SSE 推送至客户端 · 重连后从游标继续回放' : 'SSE stream → client · reconnect → cursor replay'}</div>}
    <figcaption>{zh ? 'PostgreSQL 存储任务事件，供 SSE 回放。可选的推理路径有独立的 Qwen 实验记录，最终集成仍待验收。' : workflow.caption} <a href={workflow.source} target="_blank" rel="noreferrer">{zh ? '来源 ↗' : 'Source ↗'}</a></figcaption>
  </figure>;
  return null;
}
