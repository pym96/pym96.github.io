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
const workflows: Record<string, { steps: [string, string][]; caption: string; source: string }> = {
  'pi-agent-platform': { steps: [['01 / SERVICE', 'Go + PostgreSQL'], ['02 / EXECUTOR', 'Pi SDK'], ['03 / OPT-IN', 'Inference API + vLLM']], caption: 'Service schematic: PostgreSQL stores task events for SSE replay. The optional inference path has separate Qwen experiment evidence; final integration acceptance remains pending.', source: 'https://github.com/pym96/pi-agent-platform/tree/main/docs/evidence/pi-vllm-serve-20261111' },
};

export default function ProjectVisual({ id }: { id: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) node.pause(); });
    observer.observe(node);
    return () => { observer.disconnect(); node.pause(); };
  }, [id]);
  const visual = visuals[id];
  if (visual) return <figure className="project-visual">
    <div className="visual-label"><span>{visual.kind}</span><span>{visual.video ? 'PLAY TO EXPLORE ↓' : 'VIEW ↗'}</span></div>
    {visual.video ? <video ref={video} controls playsInline preload="none" poster={`/media/${visual.image}`} aria-label={visual.alt} src={`/media/${visual.video}`}><a href={`/media/${visual.video}`}>Open video</a></video> : <a className="visual-image-link" href={visual.imageTarget || visual.source} target="_blank" rel="noreferrer"><img src={`/media/${visual.image}`} alt={visual.alt} width="1280" height="720" loading="lazy" decoding="async" /></a>}
    <figcaption>{visual.caption} <a href={visual.source} target="_blank" rel="noreferrer">Source ↗</a></figcaption>
  </figure>;
  if (id === 'skills') return <section className="engineering-notes" aria-labelledby="engineering-heading">
    <h3 id="engineering-heading">How I build</h3>
    <p>I start with the problem and the limits: what needs to work, what can fail, and what it costs to run. When I split a system into modules, I want each boundary to make the code easier to understand and change.</p>
    <p>I check behavior with tests and keep regression cases when I fix bugs. I judge optimizations by the full cost on the target workload, and turn recurring mistakes into checks the tools can enforce. This library collects those practices alongside independent review and research-writing workflows.</p>
    <nav className="engineering-reading" aria-label="Read about my engineering practices">
      <a href="https://github.com/pym96/skills/tree/main/systems-design-reasoning" target="_blank" rel="noreferrer">Design reasoning ↗</a>
      <a href="https://github.com/pym96/skills/tree/main/regression-guard" target="_blank" rel="noreferrer">Testing &amp; regressions ↗</a>
      <a href="https://github.com/pym96/skills/tree/main/optimization-review" target="_blank" rel="noreferrer">Optimization review ↗</a>
      <a href="https://github.com/pym96/skills/tree/main/executable-contracts" target="_blank" rel="noreferrer">Executable contracts ↗</a>
    </nav>
  </section>;
  const workflow = workflows[id];
  if (workflow) return <figure className="project-visual visual-schematic">
    <div className="visual-label"><span>{'WORKFLOW / SCHEMATIC'}</span><span>→</span></div>
    <ol className="workflow-steps">{workflow.steps.map(([label, title]) => <li key={label}><span>{label}</span><strong>{title}</strong></li>)}</ol>
    {id === 'pi-agent-platform' && <div className="skill-lenses">SSE stream → client · reconnect → cursor replay</div>}
    <figcaption>{workflow.caption} <a href={workflow.source} target="_blank" rel="noreferrer">Source ↗</a></figcaption>
  </figure>;
  return null;
}
