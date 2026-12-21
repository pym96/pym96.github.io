import { useState } from 'react';
import { projects } from './projects';
import ProjectVisual from './ProjectVisual';

type Post = { url: string; title: string; summary: string; topic: string; date: string; minutes: number };
declare const __POSTS__: Post[];
const posts = __POSTS__;

export function entryLabel(id: string) {
  if (id === 'blog') return `READ ${posts.length} ${posts.length === 1 ? 'POST' : 'POSTS'}`;
  const count = projects.filter(project => project.category === id).length;
  const noun = id === 'skills' ? 'LIBRARY' : id === 'projects' ? 'PROJECTS' : 'PAPERS';
  return `EXPLORE ${count} ${noun}`;
}

function Filters({ label, values, active, select }: {
  label: string; values: string[]; active: string; select: (value: string) => void;
}) {
  const counts = new Map<string, number>([['All', values.length]]);
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return <div className="filters" role="group" aria-label={label}>
    {[...counts].map(([name, count]) => <button key={name} aria-pressed={name === active} onClick={() => select(name)}>
      {name} <span>{count}</span>
    </button>)}
  </div>;
}

export function Blog() {
  const [topic, setTopic] = useState('All');
  return <>
    <div className="blog-bar">
      <Filters label="Filter by topic" values={posts.map(p => p.topic)} active={topic} select={setTopic} />
      <a href="/rss.xml">RSS ↗</a>
    </div>
    <div className="post-list">
      {posts.filter(post => topic === 'All' || post.topic === topic).map(post =>
        <article key={post.url}>
          <a className="post-row" href={post.url}>
            <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
            <div>
              <div className="post-meta">{post.topic} · {post.minutes} min read</div>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
            </div>
            <span aria-hidden="true">→</span>
          </a>
        </article>)}
    </div>
  </>;
}

export function WorkList({ category }: { category: string }) {
  const [status, setStatus] = useState('All');
  const items = projects.filter(project => project.category === category);
  return <>
    {category === 'projects' && <div className="project-bar">
      <Filters label="Filter by project status" values={items.flatMap(p => p.status ?? [])} active={status} select={setStatus} />
      <nav className="work-channels" aria-label="More creative work">
        <span>ELSEWHERE /</span>
        <a href="https://github.com/pym1900" target="_blank" rel="noreferrer">pym1900 ↗</a>
        <a href="https://space.bilibili.com/496878537" target="_blank" rel="noreferrer">Bilibili ↗</a>
        <a href="https://www.xiaohongshu.com/user/profile/65e5b215000000000500ac51" target="_blank" rel="noreferrer">Xiaohongshu ↗</a>
      </nav>
    </div>}
    <div className="project-list">
      {items.filter(p => status === 'All' || p.status === status).map((project, index) =>
        <article className={`work-entry ${category === 'skills' ? 'skills-entry' : ''}`} key={project.id}>
          <div className="work-index">{String(index + 1).padStart(2, '0')}</div>
          <div className="work-body">
            {category !== 'skills' && <div className="work-kind">
              {project.kind}
              {project.status && <span className="work-state" data-active={project.status === 'In development'}>{project.status}</span>}
            </div>}
            <h2>{project.title}</h2>
            <ProjectVisual id={project.id} />
            {(category === 'academic' || !project.description) && <p className="project-summary">{project.headline}</p>}
            {project.description && category !== 'skills' && <p>{project.description}</p>}
            {category !== 'skills' && <div className="tags">{project.tags}</div>}
            {project.note && <details className="project-notes"><summary>Notes & attribution</summary><p className="credit">{project.note}</p></details>}
          </div>
          <div className="project-links">
            <a href={project.url} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>
            {project.secondaryUrl && <a href={project.secondaryUrl} target="_blank" rel="noreferrer">{project.secondaryLabel} ↗</a>}
          </div>
        </article>)}
    </div>
  </>;
}
