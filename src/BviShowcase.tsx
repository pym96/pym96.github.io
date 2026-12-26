import { useEffect, useRef, useState } from 'react';
import './bvi.css';

type View = 'highlights' | 'full' | 'compare';

export default function BviShowcase({ zh }: { zh: boolean }) {
  const [view, setView] = useState<View>('highlights');
  const [split, setSplit] = useState(50);
  const video = useRef<HTMLVideoElement>(null);
  const highlights = view === 'highlights';
  const labels = {
    highlights: zh ? '精剪 · 16 秒' : 'Highlights · 16s',
    full: zh ? '完整版 · 45 秒' : 'Full demo · 45s',
    compare: zh ? '拖动对比' : 'Compare',
  };

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let startOnView = !highlights || !reduced.matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (!player.paused) {
          startOnView = highlights && !reduced.matches;
          player.pause();
        }
      } else if (entry.intersectionRatio >= 0.35 && startOnView) {
        startOnView = false;
        player.play().catch(() => { /* Native controls remain available. */ });
      }
    }, { threshold: [0, 0.35] });
    observer.observe(player);
    return () => { observer.disconnect(); player.pause(); };
  }, [view, highlights]);

  return <figure className="bvi-showcase">
    <div className="bvi-tabs" role="group" aria-label={zh ? 'Garden 场景展示' : 'Garden scene views'}>
      {(['highlights', 'full', 'compare'] as const).map(mode =>
        <button key={mode} aria-pressed={view === mode} onClick={() => setView(mode)}>{labels[mode]}</button>
      )}
    </div>
    {view !== 'compare' ?
      <video key={view} ref={video} controls playsInline muted loop={highlights} preload="none"
        aria-label={zh ? 'BVI 花园场景训练回放、RGB 残差和同轨迹对比' : 'BVI Garden training replay, RGB residuals and matched camera comparison'}
        src={highlights ? '/media/bvi/garden.mp4' : '/media/bvi/garden-full.mp4'}
        poster="/media/bvi/garden.webp" width="1280" height="720" />
      : <div className="bvi-detail">
        <div className="bvi-labels"><span>MeshSplatting 4M</span><span>BVI</span></div>
        <div className="bvi-crop">
          <img src="/media/bvi/garden-bvi.png" alt={zh ? 'BVI 渲染的砖墙与常春藤叶缘' : 'Brickwork and ivy edges rendered by BVI'} width="1600" height="1036" loading="lazy" decoding="async" />
          <div className="bvi-before" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <img src="/media/bvi/garden-ms.png" alt={zh ? 'MeshSplatting 4M 渲染的同一局部' : 'The same detail rendered by MeshSplatting 4M'} width="1600" height="1036" loading="lazy" decoding="async" />
          </div>
          <span className="bvi-divider" style={{ left: split + '%' }} aria-hidden="true" />
          <input type="range" min="0" max="100" value={split} onChange={e => setSplit(e.target.valueAsNumber)}
            aria-label={zh ? '拖动对比砖墙和叶缘' : 'Compare brickwork and leaf edges'}
            aria-valuetext={`MeshSplatting ${split}%, BVI ${100 - split}%`} />
        </div>
        <div className="bvi-hint">{zh ? '拖动分界线，对比 Garden 同一测试视角下的砖缝和叶缘。' : 'Drag to compare the brickwork and leaf edges in the same held-out Garden view.'}</div>
      </div>}
    <div className="bvi-result">
      <strong>21%</strong>
      <span>{zh ? '相比 MeshSplatting 4M，13 个场景的平均 LPIPS 降幅' : 'lower mean LPIPS than MeshSplatting 4M across 13 scenes'}</span>
    </div>
    <figcaption>
      <span>AAAI-27</span>
      <a href="https://github.com/pym96/BVI#aaai-27-poster" target="_blank" rel="noreferrer">{zh ? 'GitHub 海报' : 'Poster on GitHub'} ↗</a>
      <a href="/media/bvi/aaai-27-poster-v1.pdf" target="_blank" rel="noreferrer">{zh ? '海报 PDF' : 'Poster PDF'} · 21 MB ↗</a>
      <a href="/media/bvi-comparison.jpg" target="_blank" rel="noreferrer">{zh ? '论文图 4' : 'Paper Fig. 4'} ↗</a>
    </figcaption>
  </figure>;
}
