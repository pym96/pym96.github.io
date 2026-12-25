import { useEffect, useRef, useState, type RefObject } from 'react';
import retry from './pan-retry.json';
import recovery from './pan-recovery.json';

const quickStart = [
  { start: 0, title: 'Ask Pan', titleZh: '提出任务' },
  { start: 5, title: 'Write', titleZh: '写入文件' },
  { start: 10, title: 'Approve', titleZh: '确认命令' },
  { start: 16, title: 'Output', titleZh: '检查输出' },
  { start: 22, title: 'Replay', titleZh: '回放记录' },
  { start: 29, title: 'PNG input', titleZh: '截图提问' },
  { start: 38, title: 'Try Pan', titleZh: '离线体验' },
];

const demos = {
  retry: {
    label: 'The $42 retry', labelZh: '重复扣款',
    title: 'How did $42 become $84?', titleZh: '42 美元怎么变成了 84 美元？',
    path: '/media/pan-agent/retry/', file: 'pan-retry.mp4', duration: 89,
    chapters: retry, summaries: retry,
    description: 'A synthetic SQLite ledger counted the same $42 webhook twice. Pan wrote both patches. An external script passed findings between tasks, restarted Pan after a failure and relayed a concurrency error. Independent tests confirmed that both calls succeeded with just one debit.',
    descriptionZh: '合成 SQLite 账本把同一笔 42 美元记了两次。两版补丁都由 Pan 编写。外部脚本负责衔接任务、在失败后重启 Pan，并反馈并发测试的报错。独立复测确认两次调用都成功，账本只记了一笔。'
  },
  recovery: {
    label: 'SQLite recovery', labelZh: '数据恢复',
    title: 'Where are the other six?', titleZh: '另外六条记录去哪了？',
    path: '/media/pan-agent/recovery/', file: 'pan-wal.mp4', duration: 67,
    chapters: recovery, summaries: recovery,
    description: 'Pan recovered the six missing rows, exported all 11 in ID order and passed all seven Harbor checks. This film pairs animations with terminal footage from one Terminal-Bench run using Pan v0.1.0, Kimi Code k3-256k and external Docker tools.',
    descriptionZh: 'Pan 找回缺失的 6 条记录，按 ID 顺序导出全部 11 条，Harbor 的 7 项检查全部通过。影片结合动画和一次真实运行的终端片段，记录了 Pan v0.1.0 如何使用 Kimi Code k3-256k 和外部 Docker 工具完成这项任务。'
  },
  tutorial: {
    label: 'Quick Start', labelZh: '快速上手',
    title: 'Quick Start with hello.js, replay and PNG input', titleZh: '快速上手：执行任务、回放记录与截图提问',
    path: '/media/pan-agent/', file: 'pan-agent.mp4', duration: 44,
    chapters: quickStart, summaries: null,
    description: 'The offline demo uses scripted model replies and real local tools. At 00:29, a separate example shows PNG input in the source build. The npm 0.1.14 release does not include this feature.',
    descriptionZh: '离线演示使用预设的模型回复和真实的本地工具。00:29 起单独展示源码版的截图提问，npm 0.1.14 尚未包含这项功能。'
  },
};
type Demo = keyof typeof demos;
const choices = Object.keys(demos) as Demo[];
const featuredDemo = demos.retry;

function timestamp(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}

export function PanFeature({ zh }: { zh: boolean }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    video.current?.play().catch(() => video.current?.focus());
  }, [open]);

  return <>
    <button className="pan-feature" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <span aria-hidden="true">▶</span> Pan Agent · {zh ? featuredDemo.labelZh : featuredDemo.label} <time dateTime={`PT${featuredDemo.duration}S`}>{timestamp(featuredDemo.duration)}</time>
    </button>
    {open && <dialog ref={dialog} className="pan-dialog" aria-labelledby="pan-title" onClose={() => setOpen(false)}>
      <div className="pan-dialog-bar">
        <h2 id="pan-title">{zh ? featuredDemo.titleZh : featuredDemo.title}</h2>
        <button onClick={() => dialog.current?.close()}>{zh ? '关闭' : 'Close'} ×</button>
      </div>
      <PanWalkthrough video={video} zh={zh} featured />
    </dialog>}
  </>;
}

export default function PanWalkthrough({ video, zh, featured = false }: {
  video: RefObject<HTMLVideoElement | null>; zh: boolean; featured?: boolean;
}) {
  const [selected, setSelected] = useState<Demo>('retry');
  const [active, setActive] = useState(0);
  const demo = demos[selected];
  const { chapters, summaries, path } = demo;
  const src = path + demo.file;

  function selectDemo(next: Demo) {
    if (next === selected) return;
    video.current?.pause();
    setActive(0);
    setSelected(next);
  }

  function syncChapter() {
    const time = video.current?.currentTime ?? 0;
    setActive(Math.max(0, chapters.filter(({ start }) => start <= time).length - 1));
  }

  function jumpTo(seconds: number) {
    const player = video.current;
    if (!player) return;
    player.currentTime = seconds;
    player.scrollIntoView({ block: 'nearest' });
    player.play().catch(() => player.focus());
  }

  return <figure className="project-visual pan-walkthrough" data-demo={selected}>
    {!featured && <div className="visual-label pan-selector">
      <div role="group" aria-label={zh ? '选择演示' : 'Choose a demo'}>
        {choices.map(id => <button key={id} aria-pressed={selected === id} onClick={() => selectDemo(id)}>
          {zh ? demos[id].labelZh : demos[id].label}
        </button>)}
      </div>
      <span>{timestamp(demo.duration)} · {zh ? '无声' : 'SILENT'}</span>
    </div>}
    <video ref={video} controls muted playsInline preload="metadata" width="1920" height="1080"
      poster={path + 'cover.jpg'} src={src} aria-label={`Pan Agent · ${zh ? demo.titleZh : demo.title}`} aria-describedby="pan-description"
      onSeeking={syncChapter} onTimeUpdate={syncChapter}>
      <a href={src}>{zh ? '打开视频' : 'Open video'}</a>
    </video>
    {summaries && <div className="pan-summary">
      {summaries.map((chapter, index) =>
        <span key={chapter.start} aria-hidden={index !== active}>{zh ? chapter.summaryZh : chapter.summary}</span>)}
    </div>}
    <div className="pan-chapters" role="group" aria-label={zh ? '跳转到视频章节' : 'Jump to a chapter'}>
      {chapters.map(({ start, title, titleZh }, index) =>
        <button key={start} aria-current={active === index ? 'time' : undefined} onClick={() => jumpTo(start)}>
          <time dateTime={`PT${start}S`}>{timestamp(start)}</time>
          {zh ? titleZh : title}
        </button>)}
    </div>
    <figcaption>
      <div id="pan-description">{zh ? demo.descriptionZh : demo.description}</div>
      <div className="pan-resources">
        <a href={path + (zh ? 'transcript.zh.txt' : 'transcript.txt')} target="_blank" rel="noreferrer">{zh ? '文字版' : 'Transcript'} ↗</a>
        {selected === 'tutorial' ? <>
          <a href="/media/pan-agent/preview.png" target="_blank" rel="noreferrer">{zh ? '海报' : 'Poster'} ↗</a>
          <a href="/media/pan-agent/pan-agent.pdf" target="_blank" rel="noreferrer">{zh ? '打印版 PDF' : 'Print PDF'} ↗</a>
          <a href="https://github.com/pym96/Pan-agent/pull/268" target="_blank" rel="noreferrer">{zh ? '截图功能' : 'PNG input'} · PR #268 ↗</a>
        </> : selected === 'retry' ? <>
          <a href={path + 'Pan-Agent-Poster.png'} target="_blank" rel="noreferrer">{zh ? '4K 海报' : '4K poster'} ↗</a>
          <a href={src} download>{zh ? '下载 MP4' : 'Download MP4'} ↓</a>
          <a href="https://github.com/pym96/Pan-agent/tree/e2dc3756def497df9c182824188444be20fe125e" target="_blank" rel="noreferrer">{zh ? '源码版' : 'Source build'} · e2dc375 ↗</a>
        </> : <>
          <a href={src} download>{zh ? '下载 MP4' : 'Download MP4'} ↓</a>
          <a href="https://github.com/pym96/Pan-agent/blob/e2dc3756def497df9c182824188444be20fe125e/docs/evidence/tui-release56/HARBOR-COMPLETED.md" target="_blank" rel="noreferrer">{zh ? '运行记录' : 'Run record'} ↗</a>
          <a href="https://github.com/harbor-framework/terminal-bench-2/tree/main/db-wal-recovery" target="_blank" rel="noreferrer">{zh ? '原任务 · Xiangning Lin' : 'Task by Xiangning Lin'} ↗</a>
        </>}
      </div>
    </figcaption>
  </figure>;
}
