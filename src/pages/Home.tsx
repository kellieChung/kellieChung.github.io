import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CharacterSelect from '../components/select/CharacterSelect'
import PlayerCard from '../components/select/PlayerCard'
import ProjectList from '../components/ProjectList'

type View = 'select' | 'list'

export default function Home() {
  const [params, setParams] = useSearchParams()
  const [view, setView] = useState<View>(() =>
    params.get('view') === 'list' || localStorage.getItem('view') === 'list' ? 'list' : 'select')

  useEffect(() => { localStorage.setItem('view', view) }, [view])

  const toggle = () => {
    const next: View = view === 'list' ? 'select' : 'list'
    setView(next)
    setParams(next === 'list' ? { view: 'list' } : {}, { replace: true })
  }

  return (
    <main className={`page page-wide${view === 'select' ? ' home-select' : ''}`}>
      <header className="home-header">
        <div>
          <h1 className="site-title">Kellie Chung</h1>
          <p className="intro">Hands-on builder: robotics, computer vision, hardware and software. Pick a fighter to see the build. Contact: <a href="mailto:kelliecpiano@gmail.com">kelliecpiano@gmail.com</a></p>
        </div>
        <div className="header-actions">
          <PlayerCard />
          <button className="btn view-toggle" aria-pressed={view === 'list'} onClick={toggle}>
            <img src={view === 'list' ? '/ui/check-on.png' : '/ui/check-off.png'} alt="" width={28} height={30} /> View as list
          </button>
        </div>
      </header>
      {view === 'list' ? <ProjectList /> : <CharacterSelect onToggleList={toggle} />}
    </main>
  )
}
