import { VIDEO_MODE, PORTAL_MODE } from './config.js';
import { S, reduced } from './settings.js';
import { G, H, U, st, perf, parts } from './state.js';
import { initGL } from './gl/context.js';
import { fontsReady } from './gl/glyphs.js';
import { initRenderer, render } from './gl/renderer.js';
import { layout, rebuildGlyphs } from './layout.js';
import { tick } from './sim/tick.js';
import { stage, cv, el } from './ui/dom.js';
import { applyTheme, applyMouse, feed, replay, restore, view, setMass, setPaused } from './ui/actions.js';
import { initControls, placeInd } from './ui/controls.js';
import { initPointer } from './ui/pointer.js';
import { initKeys } from './ui/keys.js';

const placeAll = () => document.querySelectorAll('.seg').forEach(placeInd);

function boot() {
  if (VIDEO_MODE) document.body.classList.add('rec');
  if (PORTAL_MODE) {
    function setPortalTheme(theme, animate) {
      S.theme = theme === 'dark' ? 'eclipse' : 'paper';
      applyTheme(true);
      G.pageDirty = true;
      H.eclipseStart = animate && !reduced() && !st.paused ? performance.now() : -Infinity;
    }
    // Read once before drawing. Embedded pages from other origins cannot share a theme.
    try { setPortalTheme(parent.document.documentElement.dataset.theme, false); }
    catch { setPortalTheme('light', false); }
    addEventListener('message', ({ origin, source, data }) => {
      if (origin !== location.origin || source !== parent || data?.type !== 'portfolio-scene') return;
      if (data.action === 'theme') setPortalTheme(data.theme, data.animate);
    });
  }
  if (!initGL(cv)) {
    stage.insertAdjacentHTML('beforeend', '<p class="fallback">This demo needs WebGL 2. Try a current Chrome, Safari or Firefox.</p>');
    return;
  }
  initRenderer();
  initControls();
  initPointer();
  initKeys();

  addEventListener('resize', () => {
    const d = Math.min(2, devicePixelRatio || 1);
    if (d !== G.dpr) { G.dpr = d; rebuildGlyphs(); } else layout();
    placeAll();
  });

  // hooks for scripted capture, e.g. __demo.seek(4); __demo.feed()
  window.__demo = {
    feed, replay, restore, view, setMass,
    seek(t) { st.intro = t; },
    pause(v = true) { setPaused(v); },
    get state() { return { intro: st.intro, rs: U.rs, hole: [H.x, H.y], eaten: H.eaten, parts: parts.length, sample: parts.slice(0, 6).map((p) => [+p.x.toFixed(3), +p.y.toFixed(3), +p.r0.toFixed(3), +(p.age / p.life).toFixed(2)]), cols: G.cols, rows: G.rows, ss: perf.ss }; }
  };

  if (PORTAL_MODE) {
    st.intro = 12;
    addEventListener('message', (event) => {
      if (event.origin !== location.origin || event.source !== parent || event.data?.type !== 'portfolio-scene') return;
      if (event.data.action === 'pause') {
        setPaused(true);
        // Render once without the temporary flare before freezing the canvas.
        G.pageDirty = true;
      }
      if (event.data.action === 'play') setPaused(false);
      if (event.data.action === 'enable-move') {
        H.manual = true; H.tx = H.x; H.ty = H.y; H.vx = H.vy = 0;
      }
      if (event.data.action === 'disable-move') {
        H.manual = false; H.tx = H.ty = 0; H.vx = H.vy = 0;
        if (st.paused || reduced()) H.x = H.y = 0;
        G.pageDirty = true;
      }
      if (event.data.action === 'move' && H.manual && Number.isFinite(event.data.x) && Number.isFinite(event.data.y)) {
        const x = Math.max(.08, Math.min(.92, event.data.x));
        const y = Math.max(.08, Math.min(.92, event.data.y));
        H.x = H.tx = (x - .5) * G.W / G.unit;
        H.y = H.ty = (.5 - y) * G.H / G.unit;
        H.vx = H.vy = 0;
        sent = 0;
        G.pageDirty = true;
      }
      if (event.data.action === 'resize' && Number.isFinite(event.data.delta)) {
        const delta = Math.max(-120, Math.min(120, event.data.delta));
        setMass(Math.min(innerWidth < 640 ? 0.9 : 1.4, S.mass * Math.exp(-delta * 0.0012)));
        G.pageDirty = true;
      }
      if (event.data.action === 'reset-size') {
        setMass(innerWidth < 640 ? 0.48 : 0.78);
        G.pageDirty = true;
      }
      if (event.data.action === 'feed') { setPaused(false); feed(); }
    });
  }

  G.dpr = Math.min(2, devicePixelRatio || 1);
  applyTheme(true);
  el.stats.hidden = !S.stats;
  applyMouse(false);
  rebuildGlyphs();

  let last = performance.now(), sent = 0, renderedW = 0, renderedH = 0;
  function loop(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    tick(dt);
    if (!PORTAL_MODE || !st.paused || G.W !== renderedW || G.H !== renderedH || G.pageDirty) {
      const firstFrame = renderedW === 0;
      render(); renderedW = G.W; renderedH = G.H;
      if (PORTAL_MODE && firstFrame) parent.postMessage({ type: 'portfolio-ready' }, location.origin);
    }
    if (PORTAL_MODE && (!sent || now - sent > 45)) {
      parent.postMessage({ type: 'portfolio-gravity', time: st.sim,
        x: H.x * G.unit / G.W, y: -H.y * G.unit / G.H,
        reduced: reduced(), paused: st.paused }, location.origin);
      sent = now;
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame((t) => { last = t; requestAnimationFrame(loop); });
  fontsReady.then(() => { rebuildGlyphs(); placeAll(); });
}

boot();
