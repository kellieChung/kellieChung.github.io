import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getProject, projects } from '../content'
import StatusBadge from '../components/StatusBadge'
import Portrait from '../components/select/Portrait'

export default function ProjectPage() {
  const { id } = useParams()
  const p = id ? getProject(id) : undefined
  if (!p) return <main className="page"><h1>Fighter not found</h1><Link to="/">Back to Select</Link></main>

  const i = projects.indexOf(p)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const bts = p.behindTheScenes

  return (
    <main className="page" style={{ ['--accent' as string]: p.color }}>
      <nav><Link to="/">← Back to Select</Link></nav>
      <header className="hero">
        <div className="hero-portrait"><Portrait p={p} /></div>
        <div>
          <h1>{p.name}</h1>
          <p className="subtitle">{p.title} · Special move: <em>{p.specialMove}</em></p>
          <p>{p.tagline}</p>
          <StatusBadge status={p.status} />
          <p><strong>Tags:</strong> {p.tags.join(', ')}</p>
          <p><strong>Tech:</strong> {p.techStack.join(', ')}</p>
          <div className="role"><h2>My Role</h2><p>{p.myRole}</p></div>
          <div className="buttons">
            {p.links.live && <a className="btn" href={p.links.live}>▶ Live demo</a>}
            {p.links.repo && <a className="btn" href={p.links.repo}>Repo</a>}
            {p.links.video && <a className="btn" href={`https://youtu.be/${p.links.video}`}>Video</a>}
          </div>
        </div>
      </header>

      <section aria-labelledby="h-eps">
        <h2 id="h-eps">Episodes</h2>
        {p.episodes.map((ep) => (
          <div key={ep.title}>
            <h3>{ep.title}</h3>
            <ol>{ep.panels.map((pn, k) => <li key={k}>{pn.caption}{pn.speech && ` “${pn.speech}”`}</li>)}</ol>
          </div>
        ))}
      </section>

      <article id="behind-the-scenes" className="bts" aria-labelledby="h-bts">
        <h2 id="h-bts">Behind the Scenes</h2>
        <h3>Problem</h3><p>{bts.problem}</p>
        <h3>Approach</h3><p>{bts.approach}</p>
        <h3>Iterations</h3><ul>{bts.iterations.map((t, k) => <li key={k}>{t}</li>)}</ul>
        <h3>Technical details</h3><ReactMarkdown remarkPlugins={[remarkGfm]}>{bts.technicalDetails}</ReactMarkdown>
        <h3>Results</h3><p>{bts.results}</p>
        <h3>Next steps</h3><p>{bts.nextSteps}</p>
        <h3>Team credits</h3><p>{p.teamCredits}</p>
        {p.credits && <><h3>Asset credits</h3><p>{p.credits}</p></>}
      </article>

      <nav className="prevnext" aria-label="Other fighters">
        <Link to={`/project/${prev.id}`}>← {prev.name}</Link>
        <Link to="/">Back to Select</Link>
        <Link to={`/project/${next.id}`}>{next.name} →</Link>
      </nav>
    </main>
  )
}
