import { useState, type RefObject } from 'react';

const chapters = [
  [0, 'Ask Pan', '提出任务'],
  [5, 'Write', '写入文件'],
  [10, 'Approve', '确认命令'],
  [16, 'Output', '检查输出'],
  [22, 'Replay', '回放记录'],
  [29, 'PNG input', '截图提问'],
  [38, 'Try Pan', '离线体验'],
] as const;

export default function PanWalkthrough({ video, zh }: { video: RefObject<HTMLVideoElement | null>; zh: boolean }) {
  const [active, setActive] = useState(0);

  function jumpTo(seconds: number) {
    const player = video.current;
    if (!player) return;
    player.currentTime = seconds;
    player.scrollIntoView({ block: 'nearest' });
    player.play().catch(() => player.focus());
  }

  return <figure className="project-visual pan-walkthrough">
    <div className="visual-label">
      <span>{zh ? '终端操作演示' : 'TERMINAL WALKTHROUGH'}</span>
      <span>{zh ? '00:44 · 无声' : '00:44 · SILENT'}</span>
    </div>
    <video ref={video} controls muted playsInline preload="metadata" width="1920" height="1080"
      poster="/media/pan-agent/cover.jpg" src="/media/pan-agent/pan-agent.mp4"
      aria-label={zh ? 'Pan Agent 操作演示：执行任务、回放记录与截图提问' : 'Pan Agent walkthrough of a coding task, replay and screenshot input'}
      aria-describedby="pan-description"
      onTimeUpdate={event => {
        const time = event.currentTarget.currentTime;
        setActive(chapters.filter(([start]) => start <= time).length - 1);
      }}>
      <a href="/media/pan-agent/pan-agent.mp4">{zh ? '打开视频' : 'Open video'}</a>
    </video>
    <div className="pan-chapters" role="group" aria-label={zh ? '跳转到视频章节' : 'Jump to a chapter'}>
      {chapters.map(([start, en, cn], index) =>
        <button key={start} aria-current={active === index ? 'time' : undefined} onClick={() => jumpTo(start)}>
          <time dateTime={`PT${start}S`}>00:{String(start).padStart(2, '0')}</time>
          {zh ? cn : en}
        </button>)}
    </div>
    <figcaption>
      <div id="pan-description">{zh
        ? '离线演示使用预设的模型回复和真实的本地工具。00:29 起单独展示源码版的截图提问，npm 0.1.14 尚未包含这项功能。'
        : 'The offline demo uses scripted model replies and real local tools. At 00:29, a separate example shows PNG input in the source build. The npm 0.1.14 release does not include this feature.'}</div>
      <div className="pan-resources">
        <a href={zh ? '/media/pan-agent/transcript.zh.txt' : '/media/pan-agent/transcript.txt'} target="_blank" rel="noreferrer">{zh ? '文字版' : 'Transcript'} ↗</a>
        <a href="/media/pan-agent/preview.png" target="_blank" rel="noreferrer">{zh ? '海报' : 'Poster'} ↗</a>
        <a href="/media/pan-agent/pan-agent.pdf" target="_blank" rel="noreferrer">{zh ? '打印版 PDF' : 'Print PDF'} ↗</a>
        <a href="https://github.com/pym96/Pan-agent/pull/268" target="_blank" rel="noreferrer">{zh ? '截图功能' : 'PNG input'} · PR #268 ↗</a>
      </div>
    </figcaption>
  </figure>;
}
