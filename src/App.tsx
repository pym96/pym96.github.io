'use client';

import { useEffect, useRef, useState } from 'react';
import { useChinese } from './language';
import { Blog, WorkList, entryLabel } from './Collections';
import { PanFeature } from './PanWalkthrough';

type Category = { id: string; number: string; title: string; description: string; zh: { title: string; description: string } };
const categories: Category[] = [
  { id: 'projects', zh: { title: '项目', description: '智能体、机器人与创意编程。' }, number: '01', title: 'Projects', description: 'AI agents, robotics, and creative code.' },
  { id: 'blog', zh: { title: '博客', description: '系统设计与研究笔记。' }, number: '02', title: 'Blog', description: 'Notes on systems, research, and design.' },
  { id: 'academic', zh: { title: '学术研究', description: '三维视觉论文与开源代码。' }, number: '03', title: 'Academic Work', description: '3D research, papers, and open-source code.' },
  { id: 'skills', zh: { title: '技能库', description: '把工程判断写成技能。' }, number: '04', title: 'My Skills', description: 'Engineering judgment, encoded as skills.' },
];

function currentCategory() {
  return categories.find(c => location.hash === '#' + c.id) ?? null;
}

function Infall({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!active || !ref.current) return;
    const canvas = ref.current, ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.scale(dpr, dpr);
    const field = document.querySelector('.universe');
    const style = field ? getComputedStyle(field) : null;
    const ink = style?.getPropertyValue('--ink') || '#55584a';
    const accent = style?.getPropertyValue('--accent') || '#a86640';
    const cx = (parseFloat(style?.getPropertyValue('--hole-x') || '50') / 100) * w;
    const cy = (parseFloat(style?.getPropertyValue('--hole-y') || '50') / 100) * h;
    const start = performance.now(); let frame = 0;
    const chars = '01<>/{}[]:;.*+ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const points = Array.from({ length: 550 }, (_, i) => ({ a: i * 2.39996, r: 90 + ((i * 137) % Math.max(w, h)), delay: (i % 13) / 60, glyph: chars[i % chars.length] }));
    function draw(now: number) {
      if (!ctx) return;
      const t = (now - start) / 1450;
      ctx.clearRect(0, 0, w, h); ctx.font = '12px monospace';
      for (const p of points) {
        const q = Math.max(0, Math.min(1, (t - p.delay) / .78));
        const r = p.r * Math.pow(1 - q, 2.2), a = p.a + q * q * 5;
        ctx.globalAlpha = Math.sin(q * Math.PI) * .85;
        ctx.fillStyle = p.glyph === '*' ? accent : ink;
        ctx.fillText(p.glyph, cx + Math.cos(a) * r, cy + Math.sin(a) * r * .63);
      }
      ctx.globalAlpha = 1;
      if (t < 1.2) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); ctx.clearRect(0, 0, w, h); };
  }, [active]);
  return <canvas ref={ref} className="infall" aria-hidden="true" />;
}

export default function Home() {
  const zh = useChinese();
  const copy = (category: Category) => zh ? category.zh : category;
  const [phase, setPhase] = useState<'home' | 'entering' | 'collection'>(() => currentCategory() ? 'collection' : 'home');
  const [selected, setSelected] = useState<Category | null>(currentCategory);
  const [paused, setPaused] = useState(false);
  const [moveEnabled, setMoveEnabled] = useState(false);
  const drag = useRef<{ id: number; x: number; y: number; holeX: number; holeY: number } | null>(null);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lock = useRef(false);
  const universe = useRef<HTMLElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const about = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<string | null>(selected?.id ?? null);
  function scene(action: string, delta = 0) { iframe.current?.contentWindow?.postMessage({ type: 'portfolio-scene', action, delta }, location.origin); }
  function toggleMovement() {
    const enabled = !moveEnabled;
    drag.current = null;
    setMoveEnabled(enabled);
    scene(enabled ? 'enable-move' : 'disable-move');
  }
  function openCollection(category: Category) {
    if (location.hash !== '#' + category.id) history.pushState(null, '', '#' + category.id);
    setSelected(category);
    setPhase('collection');
    window.scrollTo({ top: 0 });
  }
  function back() {
    if (currentCategory()) history.pushState(null, '', location.pathname + location.search);
    if (timer.current) clearTimeout(timer.current);
    lock.current = false; setPhase('home'); setSelected(null); window.scrollTo({ top: 0 }); scene(paused ? 'pause' : 'play');
    requestAnimationFrame(() => {
      if (trigger.current) universe.current?.querySelector<HTMLButtonElement>(`[data-category="${trigger.current}"]`)?.focus({ preventScroll: true });
    });
  }
  function enter(category: Category) {
    if (lock.current) return;
    lock.current = true; trigger.current = category.id; setSelected(category);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { openCollection(category); return; }
    setPhase('entering'); if (!paused) scene('feed');
    timer.current = setTimeout(() => openCollection(category), 1550);
  }
  useEffect(() => {
    function syncTheme(event?: Event) {
      iframe.current?.contentWindow?.postMessage({
        type: 'portfolio-scene', action: 'theme', theme: document.documentElement.dataset.theme,
        animate: event instanceof CustomEvent && event.detail.animate && universe.current?.classList.contains('phase-home'),
      }, location.origin);
    }
    function onMessage(e: MessageEvent) {
      if (e.origin !== location.origin || e.source !== iframe.current?.contentWindow) return;
      if (e.data?.type === 'portfolio-ready') { setReady(true); syncTheme(); }
      if (e.data?.type !== 'portfolio-gravity' || !universe.current) return;
      const { time, x, y, reduced } = e.data;
      if (![time, x, y].every(Number.isFinite)) return;
      universe.current.style.setProperty('--hole-x', `${(0.5 + x) * 100}%`);
      universe.current.style.setProperty('--hole-y', `${(0.5 + y) * 100}%`);
      const nodes = universe.current.querySelectorAll<HTMLElement>('.category');
      const boxes = [...nodes].map(node => node.getBoundingClientRect());
      nodes.forEach((node, index) => {
        const box = boxes[index];
        const towardX = .5 + x - (box.left + box.width / 2) / innerWidth;
        const towardY = .5 + y - (box.top + box.height / 2) / innerHeight;
        const distance = Math.hypot(towardX, towardY);
        const strength = .7 + 1.1 * Math.exp(-Math.pow(distance / .35, 2));
        const pull = reduced ? 0 : 2.5 * strength;
        node.style.setProperty('--pull-x', `${pull * towardX / Math.max(distance, .08)}px`);
        node.style.setProperty('--pull-y', `${pull * towardY / Math.max(distance, .08)}px`);
        node.querySelectorAll<HTMLElement>('.gravity-letter').forEach((letter, i) => {
          const wave = time * .9 + i * .3 + index * 1.4;
          const dx = reduced ? 0 : Math.sin(wave * .8) * .55 * strength;
          const dy = reduced ? 0 : Math.sin(wave) * .8 * strength;
          const angle = reduced ? 0 : Math.cos(wave) * .55 * strength;
          letter.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${angle.toFixed(2)}deg)`;
        });
      });
    }
    addEventListener('message', onMessage);
    addEventListener('portfolio-theme', syncTheme);
    return () => {
      removeEventListener('message', onMessage);
      removeEventListener('portfolio-theme', syncTheme);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    if (phase === 'collection') { window.scrollTo({ top: 0 }); heading.current?.focus({ preventScroll: true }); }
  }, [phase, selected]);
  useEffect(() => {
    function syncLocation() {
      if (timer.current) clearTimeout(timer.current);
      const category = currentCategory();
      if (!category) return back();
      trigger.current = category.id;
      openCollection(category);
    }
    addEventListener('hashchange', syncLocation);
    return () => removeEventListener('hashchange', syncLocation);
  }, [paused]);
  useEffect(() => {
    function key(e: KeyboardEvent) { if (e.key === 'Escape' && phase !== 'home' && !about.current?.open && !document.fullscreenElement) back(); }
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [phase, paused]);
  useEffect(() => {
    function resizeHole(event: WheelEvent) {
      if (phase !== 'home' || !ready || about.current?.open || event.ctrlKey || event.metaKey || event.deltaY === 0 || !(event.target instanceof Element) || !event.target.closest('.hole-zone, .drag-surface')) return;
      event.preventDefault();
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      scene('resize', Math.max(-120, Math.min(120, event.deltaY * units)));
    }
    window.addEventListener('wheel', resizeHole, { passive: false });
    return () => window.removeEventListener('wheel', resizeHole);
  }, [phase, ready]);
  return <main ref={universe} className={`universe phase-${phase}`}>
    <div className="scene" aria-hidden="true"><iframe ref={iframe} style={{ opacity: ready ? 1 : 0 }} src="/experiments/horizon/index.html?preset=portal" title={zh ? '动态 ASCII 黑洞' : 'A living ASCII black hole'} tabIndex={-1} /><div className="scene-vignette" /></div>
    <dialog ref={about} className="about-dialog" aria-labelledby="about-title" onClick={event => { if (event.target === event.currentTarget) { const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) about.current?.close(); } }}>
      <div className="about-top"><span>{zh ? '关于 Ryan' : 'About Ryan'}</span><button className="about-close" onClick={() => about.current?.close()} aria-label={zh ? '关闭个人介绍' : 'Close about me'} autoFocus>{zh ? '关闭 ×' : 'Close ×'}</button></div>
      <div className="about-identity"><pre aria-hidden="true">{'[ R P ]\n  /_>'}</pre><div><span className="tiny">{zh ? '你好，世界。' : 'HELLO, WORLD.'}</span><h2 id="about-title">{zh ? '我是 Ryan Pan' : 'I’m Ryan Pan'}<span>.</span></h2><p>{zh ? '研究生，正在 NVIDIA 实习。我对模型在不同情境下的表现很好奇。' : 'Graduate student · Intern @ NVIDIA. Curious about how models behave.'}</p></div></div>
      <p className="about-intro">{zh ? '我在做可靠的智能体系统，也把研究想法做成别人能复现的工程项目。目前关注大语言模型、AI 智能体和后训练。' : 'I build reliable agent systems and turn research ideas into reproducible engineering projects. My current interests are large language models, AI agents, and post-training.'}</p>
      <div className="about-sections">
        <section><span className="tiny">{zh ? '01 / 开发' : '01 / BUILDING'}</span><h3>{zh ? '让智能体的每一步都可查。' : 'Agents you can inspect.'}</h3><p>{zh ? '我在搭建智能体运行框架，处理工具调用、执行追踪与回放、权限控制和可复现的评测。' : 'Runtime, tool calling, trace and replay, permission control, and reproducible evaluation — the pieces behind my agent harness.'}</p></section>
        <section><span className="tiny">{zh ? '02 / 研究' : '02 / EXPLORING'}</span><h3>{zh ? '从三维场景到模型行为。' : 'From 3D scenes to model behavior.'}</h3><p>{zh ? '我曾经做三维重建、强化学习和计算机视觉，现在研究大语言模型和智能体的可靠性。' : 'I explore LLM and agent reliability, building on earlier work in 3D reconstruction, reinforcement learning, and computer vision.'}</p></section>
        <section><span className="tiny">{zh ? '03 / 分享' : '03 / SHARING'}</span><h3>{zh ? '把工作讲清楚。' : 'Make the work understandable.'}</h3><p>{zh ? '我把学到的东西做成研究工具、数学动画和可复用的智能体技能。' : 'I share what I learn through research tools, mathematical animations, and reusable agent skills.'}</p></section>
      </div>
      <div className="about-tags">{zh ? '大语言模型 · AI 智能体 · 后训练 · 工具调用 · 评测' : 'LLM · AI AGENTS · POST-TRAINING · TOOL USE · EVALUATION'}</div>
      <footer className="about-footer"><span>{zh ? '关掉终端后，我喜欢打游戏。' : 'Away from the terminal: a video game lover.'}</span><a href="https://github.com/pym96" target="_blank" rel="noreferrer">{zh ? '查看我的 GitHub 主页 ↗' : 'Read my GitHub profile ↗'}</a></footer>
    </dialog>
    <Infall active={phase === 'entering'} />
    <header className="topbar"><button className="wordmark" onClick={back} aria-label={zh ? '返回黑洞' : 'Return to the black hole'}><span>[/]</span> ryan.pan</button><nav className="profile-nav" aria-label={zh ? '个人信息' : 'Profile'}><button disabled={phase === 'entering'} onClick={() => about.current?.showModal()}>{zh ? '关于我' : 'ABOUT ME'}</button>
        <a href="https://github.com/pym96" target="_blank" rel="noreferrer">GITHUB ↗</a>
        <span className="languages" role="group" aria-label={zh ? '语言' : 'Language'}>
          <button data-language="zh-CN" lang="zh-CN" aria-label="中文" aria-pressed={zh}>中</button>
          <span aria-hidden="true">/</span>
          <button data-language="en" lang="en" aria-label="English" aria-pressed={!zh}><span className="english-long">English</span></button>
        </span>
      </nav>
      <div className="scene-controls">
        <button className="motion" disabled={phase === 'entering'} onClick={() => { scene(paused ? 'play' : 'pause'); setPaused(!paused); }} aria-label={paused ? (zh ? '继续动画' : 'Resume animation') : (zh ? '暂停动画' : 'Pause animation')}>{paused ? '▷' : 'Ⅱ'}<span>{paused ? (zh ? ' 继续' : ' RESUME') : (zh ? ' 暂停' : ' PAUSE')}</span></button>
        <button className="eclipse" role="switch" aria-checked={document.documentElement.dataset.theme === 'dark'}
          disabled={phase === 'entering'} aria-label={zh ? '深色模式' : 'Dark mode'} title={zh ? '深色模式' : 'Dark mode'}>
          <span aria-hidden="true" />
        </button>
      </div></header>
    {phase !== 'collection' && <section className="portal-home" aria-label={zh ? '浏览各个栏目' : 'Explore work categories'} aria-busy={phase === 'entering'}>
      <div className="center-caption">
        <span className="tiny">RYAN PAN / YIMING</span>
        <h1 lang="en">Attention is all we need<span>.</span></h1>
        <p className="profile-identity">
          {zh ? <>研究生 · <strong>NVIDIA</strong> 实习生</> : <>Graduate student · Intern @ <strong>NVIDIA</strong></>}
          <span className="profile-interests">{zh ? '大语言模型、AI 智能体与后训练。' : 'LLMs, AI agents, and post-training.'}</span>
        </p>
        <p className="profile-motto">{zh
          ? <><span>保持健康，努力赚钱，</span><span>追求真理，付出爱，创造美。</span></>
          : <><span>Stay healthy, get wealthy, seek truth,</span> <span>give love, and create beauty.</span></>}</p>
      </div>
      <div className="hole-zone" aria-hidden="true" />
      {moveEnabled && phase === 'home' && <div className="drag-surface" aria-hidden="true"
        onPointerDown={event => {
          if (event.button !== 0 || !event.isPrimary) return;
          event.preventDefault();
          const style = universe.current?.style;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, holeX: parseFloat(style?.getPropertyValue('--hole-x') || '50') / 100, holeY: parseFloat(style?.getPropertyValue('--hole-y') || '50') / 100 };
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.classList.add('dragging');
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || start.id !== event.pointerId) return;
          const x = Math.max(.08, Math.min(.92, start.holeX + (event.clientX - start.x) / innerWidth));
          const y = Math.max(.08, Math.min(.92, start.holeY + (event.clientY - start.y) / innerHeight));
          iframe.current?.contentWindow?.postMessage({ type: 'portfolio-scene', action: 'move', x, y }, location.origin);
        }}
        onPointerUp={event => { drag.current = null; event.currentTarget.classList.remove('dragging'); }}
        onPointerCancel={event => { drag.current = null; event.currentTarget.classList.remove('dragging'); }}
        onLostPointerCapture={event => { drag.current = null; event.currentTarget.classList.remove('dragging'); }}
      />}
      <div className="category-orbits">{categories.map((category, index) => <button key={category.id} data-category={category.id} className={`category category-${index} ${selected?.id === category.id ? 'chosen' : ''}`} disabled={phase !== 'home'} onClick={() => enter(category)}>
        <div className="category-content"><div className="category-meta"><span className="category-number">{category.number}</span><span className="category-arrow">↗</span></div>
        <h2 aria-label={copy(category).title}><span aria-hidden="true">{copy(category).title.split(' ').map((word, wi) => <span className="gravity-word" key={wi}>{[...word].map((letter, i) => <span className="gravity-letter" key={i}>{letter}</span>)}{' '}</span>)}</span></h2><p>{copy(category).description}</p><span className="category-enter">[ {entryLabel(category.id, zh)} ]</span></div>
      </button>)}</div>
      {phase === 'home' && <PanFeature zh={zh} />}
      <div className="size-control" aria-label={zh ? '黑洞大小' : 'Black hole size'}><button className="move-toggle" aria-label={zh ? '拖动黑洞' : 'Move black hole'} aria-pressed={moveEnabled} disabled={!ready || phase !== 'home'} onClick={toggleMovement}>{moveEnabled ? (zh ? '拖动已开启' : 'MOVE ON · DRAG') : (zh ? '开启拖动' : 'MOVE OFF')}</button><span>{zh ? '滚轮缩放' : 'SCROLL TO RESIZE'}</span><button aria-label={zh ? '缩小黑洞' : 'Shrink black hole'} disabled={!ready || phase !== 'home'} onClick={() => scene('resize', 100)}>−</button><button aria-label={zh ? '重置黑洞大小' : 'Reset black hole size'} disabled={!ready || phase !== 'home'} onClick={() => scene('reset-size')}>{zh ? '重置' : 'RESET'}</button><button aria-label={zh ? '放大黑洞' : 'Enlarge black hole'} disabled={!ready || phase !== 'home'} onClick={() => scene('resize', -100)}>+</button></div>
      <div className="center-reticle" aria-hidden="true">+<span>+</span></div>
      <p className="enter-status" role="status">{phase === 'entering' ? `${zh ? '正在进入' : 'ENTERING'} / ${selected && copy(selected).title}` : ''}</p>
    </section>}
    {phase === 'collection' && selected && <section className="collection" aria-label={zh ? selected.zh.title : `${selected.title} collection`}>
      <button className="back" onClick={back}>{zh ? '← 返回中心 ' : '← Back to the center '}<span>ESC</span></button>
      <div className="collection-heading"><span className="tiny">{zh ? '目录 / ' : 'INDEX / '}{selected.number}</span><h1 ref={heading} tabIndex={-1}>{copy(selected).title}<span>.</span></h1><p>{copy(selected).description}</p></div>
      <nav className="collection-nav" aria-label={zh ? '切换栏目' : 'Switch category'}>{categories.map(c => <button key={c.id} aria-label={copy(c).title} aria-current={selected.id === c.id ? 'page' : undefined} onClick={() => openCollection(c)}>{c.number} / {copy(c).title}</button>)}</nav>
      {selected.id === 'blog' ? <Blog /> : <WorkList key={selected.id} category={selected.id} />}
      <footer className="collection-footer"><a href="https://github.com/pym96?tab=repositories" target="_blank" rel="noreferrer">{zh ? '更多 GitHub 项目 ↗' : 'MORE ON GITHUB ↗'}</a><button onClick={back}>{zh ? '返回中心 ↗' : 'Back to the center ↗'}</button></footer>
    </section>}
    <footer className="bottom-bar"><span><i />{phase === 'entering' ? (zh ? '正在进入子空间' : 'ENTERING SUBSPACE')
      : phase === 'collection' ? `${zh ? '空间' : 'SPACE'} ${selected?.number}`
      : paused ? (zh ? '时间已暂停' : 'TIME SUSPENDED')
      : ready ? (zh ? '引力已开启' : 'GRAVITY IS ACTIVE') : (zh ? '正在初始化引力' : 'INITIALIZING GRAVITY')}</span><a className="book-credit" href="https://www.gutenberg.org/ebooks/1998" target="_blank" rel="noreferrer" title={zh ? '弗里德里希·尼采 · 托马斯·康芒英译本 · 序言第一节' : 'Friedrich Nietzsche · Thomas Common translation · Prologue §1'}>{zh ? '背景文字：《查拉图斯特拉如是说》 / 尼采 ↗' : 'TEXT: THUS SPAKE ZARATHUSTRA / NIETZSCHE ↗'}</a></footer>
  </main>;
}
