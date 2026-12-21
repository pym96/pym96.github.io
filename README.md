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

- `src/projects.ts`: work entries and links. Entries in `projects` use either `In development` or `Completed` for their status.
- `src/Collections.tsx`: project status filters and blog index.
- `src/App.tsx`: four categories and interaction.
- `src/globals.css`: responsive layout.
- `public/experiments/horizon/`: ASCII renderer.

Run `npm run build`, commit the updated source and `docs/`, then push to `main`. GitHub Pages automatically publishes from `main /docs` using its built-in deployment workflow. The generated `docs/` directory is tracked so publishing does not require a custom Actions workflow. No backend, API keys, or database are required.

## Publish a blog post

Create a Markdown file such as `posts/reading-a-trace.md`. The filename becomes the permanent URL at `/blog/reading-a-trace/`. Use lowercase letters, digits and hyphens. Separate the first three fields with blank lines and keep the summary in plain text.

```md
2026-12-21 | Agent systems

# Reading a trace

This opening paragraph appears in the index and the RSS feed.

Write the rest of the article here in Markdown.
```

For a Chinese translation, add `posts/reading-a-trace.zh.md` alongside the English source. Use the same date and format, translating the topic consistently across posts. Both versions share one URL and one listing. Articles without a translation display their English text.

The build generates standalone HTML articles, the topic filters, the home counter and the English feed at `/rss.xml` from the files in `posts/`. Newest dates appear first. Keep drafts outside that folder until they are ready to publish. Preview the index at `/#blog` and follow the same build and deploy steps above.

## Credits

Black-hole renderer adapted from [SiddDevZ/horizon](https://github.com/SiddDevZ/horizon), MIT; original license retained in `public/experiments/horizon/LICENSE`. Portfolio adaptations add central drift, gravity-responsive labels, and collection transitions.

Background text: Friedrich Nietzsche, *Thus Spake Zarathustra*, Thomas Common translation, Prologue §1, [Project Gutenberg](https://www.gutenberg.org/ebooks/1998).

## Interface and verification

The homepage keeps its original ASCII typography and open four-category layout.
Collection pages use Apple-inspired system typography and quiet reading panels.
Navigation and actions use plain text controls. The earlier Liquid Glass UI
components remain archived in `src/components/liquid-glass/` with their MIT
license, but are not imported by the current interface.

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
