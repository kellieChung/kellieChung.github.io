import { lazy, Suspense, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject, projects } from '../content'
import StatusBadge from '../components/StatusBadge'
import TeamBadge from '../components/TeamBadge'
import Portrait from '../components/select/Portrait'
import StatBars from '../components/select/StatBars'
import Sparkles from '../components/Sparkles'
import Demo from '../components/project/Demo'
import VideoClips from '../components/project/VideoClips'
import Polaroids, { Sidelines, useSidelines } from '../components/project/Polaroids'
const ModelViewer = lazy(() => import('../components/project/ModelViewer'))
import Gallery from '../components/project/Gallery'
import Markdown from '../components/project/Markdown'

const GestureDemo = lazy(() => import('../components/project/GestureDemo'))
const BoboDemo = lazy(() => import('../components/project/BoboDemo'))

export default function ProjectPage() {
  const { id } = useParams()
  const p = id ? getProject(id) : undefined

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = p ? `${p.name} — ${p.title} | Kellie Chung` : 'Fighter not found | Kellie Chung'
  }, [p])

  if (!p) return <main className="page"><h1>Fighter not found</h1><Link to="/">Back to Select</Link></main>

  const i = projects.indexOf(p)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const side = useSidelines()
  const bts = p.behindTheScenes
  const hasBts = !!(bts.problem || bts.approach || bts.iterations.length || bts.technicalDetails || bts.results || bts.nextSteps)

  return (
    <main className="page page-project project" style={{ ['--accent' as string]: p.color }}>
      <nav className="topnav" aria-label="Project navigation">
        <Link className="btn" to="/"><img className="arrow" src="/ui/arrow-left.png" alt="" /> Back to Select</Link>
      </nav>
      {hasBts && <a className="btn skip-bts" href="#behind-the-scenes">Skip to Behind the Scenes <img className="arrow arrow-down" src="/ui/arrow-down.png" alt="" /></a>}

      {side && <Sidelines p={p} />}

      <header className="hero">
        <div className="stage hero-stage" style={{ ['--accent' as string]: p.color }}>
          <div className="sunburst" aria-hidden="true" />
          <Sparkles />
          <div className="stage-inner">
            <div className="stage-portrait hero-bob"><Portrait p={p} /></div>
            <div className="nameplate">
              <p className="np-title">{p.title}</p>
              <h1 className="np-name">{p.name}</h1>
            </div>
          </div>
        </div>
        <div className="hero-info frame-card">
          <p className="p1-banner"><span>Player 1</span> Fighter selected!</p>
          <p className="hero-tagline">{p.tagline}</p>
          <div className="badges"><TeamBadge team={p.team} /> <StatusBadge status={p.status} /></div>
          {p.awards?.map((a) => <p className="award" key={a}><span aria-hidden="true">🏆</span> {a}</p>)}
          <p className="special"><span>Special Move</span> {p.specialMove}</p>
          <StatBars stats={p.stats} color={p.color} />
          <div className="role frame-cream"><h2>My Role</h2><p>{p.myRole}</p></div>
          <dl className="meta">
            <dt>Tags</dt><dd>{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</dd>
            <dt>Tech stack</dt><dd>{p.techStack.map((t) => <span className="chip" key={t}>{t}</span>)}</dd>
          </dl>
          <div className="buttons">
            {p.links.live && <a className="btn btn-primary" href={p.links.live} target="_blank" rel="noreferrer">▶ Live demo</a>}
            {p.links.repo && <a className="btn" href={p.links.repo} target="_blank" rel="noreferrer">Repo</a>}
            {p.links.video && <a className="btn" href={`https://www.youtube.com/watch?v=${p.links.video}`} target="_blank" rel="noreferrer">Video</a>}
            {p.links.more?.map((l) => <a className="btn" key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
          </div>
        </div>
      </header>

      {!side && <Polaroids p={p} />}
      {!side && p.models && (
        <section className="models" aria-labelledby="h-models">
          <h2 id="h-models">3D-Printed Parts</h2>
          <p className="demo-hint">The actual CAD files I printed the enclosure from.</p>
          <Suspense fallback={<p>Loading 3D viewer…</p>}><ModelViewer parts={p.models} /></Suspense>
        </section>
      )}
      <VideoClips p={side ? { ...p, clips: p.clips?.filter((c) => !c.sideline) } : p} />

      {p.interactive === 'gesture-mouse' && <Suspense fallback={null}><GestureDemo /></Suspense>}
      {p.interactive === 'bobo-butler' && <Suspense fallback={null}><BoboDemo /></Suspense>}

      <Demo p={p} />

      <Gallery items={p.gallery} note={p.galleryNote} />



      {hasBts && <article id="behind-the-scenes" className="bts frame-card" aria-labelledby="h-bts" tabIndex={-1}>
        <h2 id="h-bts">Behind the Scenes</h2>
        {bts.problem && <><h3>The problem</h3><p>{bts.problem}</p></>}
        {bts.approach && <><h3>Approach</h3><p>{bts.approach}</p></>}
        {bts.iterations.length > 0 && <><h3>Iterations &amp; failures</h3><ol>{bts.iterations.map((t, k) => <li key={k}>{t}</li>)}</ol></>}
        {!side && p.logoEvolution && <><h3>Logo evolution</h3>
          <ol className="logo-evo">{p.logoEvolution.map((l, k) => (
            <li key={l.src}>{k > 0 && <span className="logo-arrow" aria-hidden="true">→</span>}
              <figure><img src={l.src} alt={l.label} loading="lazy" /><figcaption>{l.label}</figcaption></figure></li>
          ))}</ol></>}
        {bts.technicalDetails && <><h3>Technical details</h3><Markdown>{bts.technicalDetails}</Markdown></>}
        {bts.results && <><h3>Results</h3><p>{bts.results}</p></>}
        {bts.nextSteps && <><h3>Next steps</h3><p>{bts.nextSteps}</p></>}
        {p.teamCredits && <><h3>Team credits</h3><p>{p.teamCredits}</p></>}
        {p.credits && <><h3>Asset credits</h3><p>{p.credits}</p></>}
      </article>}


      <nav className="prevnext" aria-label="Other fighters">
        <Link className="btn" to={`/project/${prev.id}`}><img className="arrow" src="/ui/arrow-left.png" alt="" /> {prev.name}</Link>
        <Link className="btn" to="/">Back to Select</Link>
        <Link className="btn" to={`/project/${next.id}`}>{next.name} <img className="arrow" src="/ui/arrow-right.png" alt="" /></Link>
      </nav>
    </main>
  )
}
