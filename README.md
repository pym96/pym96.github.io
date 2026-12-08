# Ryan Pan — Personal Homepage

Live: https://pym96.github.io/

A static React + Vite portfolio with an animated ASCII black hole.

## Local development

Requires Node.js 22.13+.

```sh
npm ci
npm run dev
```

`npm run build` type-checks and builds `docs/`. `npm run preview` serves that output locally.

## Update content

- `src/projects.ts`: work entries, links, and release status.
- `src/App.tsx`: four categories and interaction.
- `src/globals.css`: responsive layout.
- `public/experiments/horizon/`: ASCII renderer.

Run `npm run build`, commit the updated source and `docs/`, then push to `main`. GitHub Pages automatically publishes from `main /docs` using its built-in deployment workflow. The generated `docs/` directory is tracked so publishing does not require a custom Actions workflow. No backend, API keys, or database are required.

## Credits

Black-hole renderer adapted from [SiddDevZ/horizon](https://github.com/SiddDevZ/horizon), MIT; original license retained in `public/experiments/horizon/LICENSE`. Portfolio adaptations add central drift, gravity-responsive labels, and collection transitions.

Background text: Friedrich Nietzsche, *Thus Spake Zarathustra*, Thomas Common translation, Prologue §1, [Project Gutenberg](https://www.gutenberg.org/ebooks/1998).

## Interface and verification

The homepage keeps its original ASCII typography and open four-category layout.
Collection pages use Apple-inspired system typography and quiet reading panels.
Collection navigation and project actions use [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs)
by Bilal Abdullah Gürşen (MIT). The required source files are vendored verbatim
in `src/components/liquid-glass/`; customize through props and site CSS.
The kit supplies a CSS fallback when WebGL2 is unavailable.

Wheel resizing is scoped to the black-hole area so the rest of the page scrolls
normally. Move enables background dragging; keyboard-accessible buttons handle
size and motion. Reduced-motion preferences disable transitions and gravity text
movement. Project videos play only on request and pause when offscreen.

To check the production build:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4175
# In a second terminal:
npm run test:ui
```

The UI checks use installed Google Chrome on macOS. Set `CHROME_PATH` for another
Chrome/Chromium executable and `BASE_URL` for a different preview address. They
cover seven viewport sizes, all collections, keyboard navigation and focus
restoration, scene controls, video playback, and the WebGL2 fallback.
