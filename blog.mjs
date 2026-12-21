import { readdirSync, readFileSync } from 'node:fs';
import { marked } from 'marked';

const origin = 'https://pym96.github.io';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

function readPost(file) {
  const slug = file.slice(0, -3);
  const raw = readFileSync('posts/' + file, 'utf8').trim().replaceAll('\r\n', '\n');
  const [meta, heading, summary, ...rest] = raw.split(/\n\n+/);
  const [date, topic] = meta.split(' | ');
  if (!/^[a-z0-9-]+$/.test(slug) || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !topic || !heading?.startsWith('# ') || !summary || !rest.length) {
    throw new Error('Invalid post in ' + file + '. See README.md for the format.');
  }
  const title = heading.slice(2);
  const url = '/blog/' + slug + '/';
  const body = marked.parse(rest.join('\n\n'));
  const minutes = Math.ceil(raw.split(/\s+/).length / 200);
  const label = new Date(date).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
  const html = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} · Ryan Pan</title>
<meta name="description" content="${escape(summary)}">
<link rel="canonical" href="${origin}${url}">
<link rel="icon" href="/favicon.svg">
<link rel="alternate" type="application/rss+xml" title="Ryan Pan · Blog" href="/rss.xml">
<link rel="stylesheet" href="/article.css">
</head><body>
<header><a href="/">[/] ryan.pan</a><a href="/#blog">← Blog</a></header>
<main><article>
<div class="meta">${escape(topic)} · <time datetime="${date}">${label}</time> · <span>${minutes} min read</span></div>
<h1>${escape(title)}</h1>
<p class="lead">${escape(summary)}</p>
${body}
</article></main>
<footer><a href="/#blog">← All posts</a><a href="/rss.xml">RSS ↗</a></footer>
</body></html>`;
  return { html, entry: { url, title, summary, topic, date, minutes } };
}

export function blog() {
  const posts = readdirSync('posts').filter(file => file.endsWith('.md')).map(readPost)
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date) || a.entry.title.localeCompare(b.entry.title));
  const entries = posts.map(post => post.entry);
  const pages = new Map(posts.map(post => [post.entry.url + 'index.html', post.html]));
  pages.set('/rss.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Ryan Pan · Blog</title><link>${origin}/#blog</link>
<description>Notes on building software and doing research.</description>
${entries.map(p => `<item><title>${escape(p.title)}</title><link>${origin}${p.url}</link>
<guid>${origin}${p.url}</guid><category>${escape(p.topic)}</category>
<pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${escape(p.summary)}</description></item>`).join('\n')}
</channel></rss>`);

  return {
    name: 'portfolio-blog',
    config: () => ({ define: { __POSTS__: JSON.stringify(entries) } }),
    generateBundle() {
      for (const [path, source] of pages) this.emitFile({ type: 'asset', fileName: path.slice(1), source });
    },
    configureServer(server) {
      server.watcher.on('all', (_, path) => {
        if (path.includes('/posts/') && path.endsWith('.md')) void server.restart();
      });
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0].replace(/\/$/, '/index.html');
        if (!pages.has(path)) return next();
        res.setHeader('Content-Type', (path.endsWith('.xml') ? 'application/rss+xml' : 'text/html') + '; charset=utf-8');
        res.end(pages.get(path));
      });
    },
  };
}
