import { useState } from 'react';
import { useChinese } from './language';
import { chineseProjects } from './projects.zh';
import { projects } from './projects';
import ProjectVisual from './ProjectVisual';

type Post = { url: string; title: string; summary: string; topic: string; date: string; minutes: number };
declare const __POSTS__: (Post & { zh?: Post })[];
const posts = __POSTS__;

export function entryLabel(id: string, zh: boolean) {
  if (id === 'blog') return zh ? `阅读 ${posts.length} 篇文章` : `READ ${posts.length} ${posts.length === 1 ? 'POST' : 'POSTS'}`;
  const count = projects.filter(project => project.category === id).length;
  if (zh) return id === 'skills' ? '浏览技能库' : id === 'projects' ? `浏览 ${count} 个项目` : `阅读 ${count} 篇论文`;
  const noun = id === 'skills' ? 'LIBRARY' : id === 'projects' ? 'PROJECTS' : 'PAPERS';
  return `EXPLORE ${count} ${noun}`;
}

const statusLabels: Record<string, string> = { 'In development': '开发中', Completed: '已完成' };
const topicLabels = Object.fromEntries(posts.filter(p => p.zh).map(p => [p.topic, p.zh?.topic]));

function Filters({ label, values, active, select, labels }: {
  label: string; labels: Record<string, string | undefined>; values: string[]; active: string; select: (value: string) => void;
}) {
  const zh = useChinese();
  const counts = new Map<string, number>([['All', values.length]]);
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return <div className="filters" role="group" aria-label={label}>
    {[...counts].map(([name, count]) => <button key={name} aria-pressed={name === active} onClick={() => select(name)}>
      {zh ? (name === 'All' ? '全部' : labels[name] ?? name) : name} <span>{count}</span>
    </button>)}
  </div>;
}

export function Blog() {
  const zh = useChinese();
  const [topic, setTopic] = useState('All');
  return <>
    <div className="blog-bar">
      <Filters label={zh ? '按主题筛选' : 'Filter by topic'} labels={topicLabels} values={posts.map(p => p.topic)} active={topic} select={setTopic} />
      <a href="/rss.xml">RSS ↗</a>
    </div>
    <div className="post-list">
      {posts.filter(post => topic === 'All' || post.topic === topic).map(p => zh && p.zh ? p.zh : p).map(post =>
        <article key={post.url}>
          <a className="post-row" href={post.url}>
            <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
            <div>
              <div className="post-meta">{post.topic} · {zh ? `约 ${post.minutes} 分钟` : `${post.minutes} min read`}</div>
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
  const zh = useChinese();
  const [status, setStatus] = useState('All');
  const items = projects.filter(project => project.category === category)
    .map(p => zh ? { ...p, ...chineseProjects[p.id] } : p);
  return <>
    {category === 'projects' && <div className="project-bar">
      <Filters label={zh ? '按项目状态筛选' : 'Filter by project status'} labels={statusLabels} values={items.flatMap(p => p.status ?? [])} active={status} select={setStatus} />
      <nav className="work-channels" aria-label={zh ? '更多创作' : 'More creative work'}>
        <span>{zh ? '其他平台 /' : 'ELSEWHERE /'}</span>
        <a href="https://github.com/pym1900" target="_blank" rel="noreferrer">pym1900 ↗</a>
        <a href="https://space.bilibili.com/496878537" target="_blank" rel="noreferrer">{zh ? '哔哩哔哩 ↗' : 'Bilibili ↗'}</a>
        <a href="https://www.xiaohongshu.com/user/profile/65e5b215000000000500ac51" target="_blank" rel="noreferrer">{zh ? '小红书 ↗' : 'Xiaohongshu ↗'}</a>
      </nav>
    </div>}
    <div className="project-list">
      {items.filter(p => status === 'All' || p.status === status).map((project, index) =>
        <article className={`work-entry ${category === 'skills' ? 'skills-entry' : ''}`} key={project.id}>
          <div className="work-index">{String(index + 1).padStart(2, '0')}</div>
          <div className="work-body">
            {category !== 'skills' && <div className="work-kind">
              {project.kind}
              {project.status && <span className="work-state" data-active={project.status === 'In development'}>{zh ? statusLabels[project.status] : project.status}</span>}
            </div>}
            <h2>{project.title}</h2>
            <ProjectVisual id={project.id} />
            {(category === 'academic' || !project.description) && <p className="project-summary">{project.headline}</p>}
            {project.description && category !== 'skills' && <p>{project.description}</p>}
            {category !== 'skills' && <div className="tags">{project.tags}</div>}
            {project.note && <details className="project-notes"><summary>{zh ? '补充说明与致谢' : 'Notes & attribution'}</summary><p className="credit">{project.note}</p></details>}
          </div>
          <div className="project-links">
            <a href={project.url} target="_blank" rel="noreferrer">{project.linkLabel} ↗</a>
            {project.secondaryUrl && <a href={project.secondaryUrl} target="_blank" rel="noreferrer">{project.secondaryLabel} ↗</a>}
          </div>
        </article>)}
    </div>
  </>;
}
