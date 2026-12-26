import { useState } from 'react';
import './bvi.css';

export default function BviPoster({ zh }: { zh: boolean }) {
  const [split, setSplit] = useState(50);
  const preview = '/media/bvi/preview.png';
  return <figure className="bvi-poster">
    <div className="bvi-layout">
      <a className="bvi-sheet" href={preview} target="_blank" rel="noreferrer">
        <img src={preview} alt={zh ? '打开 BVI 的 AAAI-27 海报预览' : 'Open the full BVI poster preview for AAAI-27'}
          width="990" height="1400" decoding="async" />
      </a>
      <div className="bvi-detail">
        <div className="bvi-result">
          <strong>21%</strong>
          <span>{zh ? '相比 MeshSplatting 4M，13 个场景的平均 LPIPS 降幅' : 'lower mean LPIPS than MeshSplatting 4M across 13 scenes'}</span>
        </div>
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
      </div>
    </div>
    <figcaption>
      <span>AAAI-27 · {zh ? '海报初版' : 'Poster v1'}</span>
      <a href={preview} target="_blank" rel="noreferrer">{zh ? '预览海报' : 'Preview poster'} ↗</a>
      <a href="/media/bvi/aaai-27-poster-v1.pdf" target="_blank" rel="noreferrer">{zh ? '海报 PDF' : 'Poster PDF'} · 21 MB ↗</a>
      <a href="/media/bvi-comparison.jpg" target="_blank" rel="noreferrer">{zh ? '论文图 4' : 'Paper Fig. 4'} ↗</a>
    </figcaption>
  </figure>;
}
