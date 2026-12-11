import { useEffect, useRef, useState } from 'react'

/*
  Interactive mockup of BOBO Butler (repo folder: mom_study_station).
  Left: the desk device (Pico + LCD + rotary encoder). The menu items, the messages they send and the
  reply codes come from bobo_butler_listener.py; the LCD wording itself is a mockup (firmware not included).
  Right: Bobo's Mac. The notification, popup and confirmation copy and colors match server.py.
*/

const REQUESTS = [
  { item: 'Call Bobo', message: 'Mami needs you!' },
  { item: 'Request Tea', message: 'Mami requests tea' },
  { item: 'Request Water', message: 'Mami requests water' },
  { item: 'Request Hugs', message: 'Mami requests hugs' },
]
const REPLIES = {
  coming: { button: 'I’m on my way', title: 'Mami knows you’re on your way', lcd: 'BOBO IS COMING' },
  second: { button: 'Give me a minute', title: 'Mami knows you’ll be a minute', lcd: 'BOBO: 1 MINUTE' },
  meeting: { button: 'I’m in a meeting', title: 'Mami knows you’re in a meeting', lcd: 'BOBO IN MEETING' },
} as const
type Reply = keyof typeof REPLIES
type Stage = 'idle' | 'notified' | 'popup' | 'acked'

const Heart = () => (
  <span className="bb-heart" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path fill="#C9624A" d="M12 20.5c-.3 0-.6-.1-.8-.3C6.6 16.4 3 13.3 3 9.2 3 6.6 5 4.5 7.5 4.5c1.8 0 3.4 1 4.5 2.6 1.1-1.6 2.7-2.6 4.5-2.6C19 4.5 21 6.6 21 9.2c0 4.1-3.6 7.2-8.2 11-.2.2-.5.3-.8.3z" /></svg>
  </span>
)

export default function BoboDemo() {
  const [sel, setSel] = useState(0)
  const [stage, setStage] = useState<Stage>('idle')
  const [sent, setSent] = useState<{ message: string; time: string } | null>(null)
  const [reply, setReply] = useState<Reply | null>(null)
  const [knobTurn, setKnobTurn] = useState(0)
  const [pressed, setPressed] = useState(false)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }

  const turn = (d: number) => { setSel((s) => (s + d + REQUESTS.length) % REQUESTS.length); setKnobTurn((t) => t + d * 30); setReply(null) }
  const press = () => {
    setPressed(true); later(() => setPressed(false), 150)
    const r = REQUESTS[sel]
    const time = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    setSent({ message: r.message, time }); setReply(null); setStage('notified')
  }
  const answer = (r: Reply) => {
    setReply(r); setStage('acked')
    later(() => setStage('idle'), 2200) // popup closes itself ~2.2 s after /ack, like bobo_window.py
  }

  const lcd = stage !== 'idle'
    ? ['SENT TO BOBO...', 'WAITING  ♥']
    : reply ? [REPLIES[reply].lcd, '♥ PRESS TO SEND'] : ['> ' + REQUESTS[sel].item.toUpperCase(), '◀ TURN    PRESS'.padEnd(16)]

  return (
    <section className="bobo" aria-labelledby="h-bobo">
      <h2 id="h-bobo">Try the Interface</h2>
      <p className="demo-hint">
        A working mockup of the whole loop. Turn the knob to pick a request and press it to send; then answer as Bobo on the
        Mac side. The Mac screens match the real app's code; the LCD wording is a mockup.
      </p>
      <div className="bobo-grid">
        <div className="bobo-device">
          <p className="bobo-label">Mami's desk station</p>
          <div className="bb-organizer">
            <div className="bb-lcd" role="status" aria-live="polite">
              {lcd.map((l, i) => <span key={i}>{l.slice(0, 16).padEnd(16, ' ')}</span>)}
            </div>
            <div className="bb-controls">
              <button className="btn bb-arrow" onClick={() => turn(-1)} aria-label="Turn knob left">⟲</button>
              <button className={`bb-knob${pressed ? ' is-pressed' : ''}`} onClick={press} aria-label={`Press knob to send: ${REQUESTS[sel].item}`}
                style={{ rotate: `${knobTurn}deg` }} disabled={stage !== 'idle'}>
                <i aria-hidden="true" />
              </button>
              <button className="btn bb-arrow" onClick={() => turn(1)} aria-label="Turn knob right">⟳</button>
            </div>
            <div className="bb-slots" aria-hidden="true"><span>pens</span><span>photos</span></div>
          </div>
          <ol className="bb-menu" aria-label="Request menu">
            {REQUESTS.map((r, i) => <li key={r.item} className={i === sel ? 'on' : ''}>{r.item}</li>)}
          </ol>
        </div>

        <div className="bobo-mac">
          <p className="bobo-label">Bobo's Mac</p>
          <div className="bb-desktop">
            <div className="bb-menubar" aria-hidden="true"><span></span><span>{sent?.time ?? ''}</span></div>
            {stage === 'notified' && sent && (
              <button className="bb-notif" onClick={() => setStage('popup')}>
                <span className="bb-notif-app">BOBO BUTLER</span>
                <span>{sent.message}</span>
                <small>Click to answer</small>
              </button>
            )}
            {(stage === 'popup' || stage === 'acked') && sent && (
              <div className="bb-window" role="dialog" aria-label="Bobo Butler popup">
                <div className="bb-titlebar"><i /><i /><i /><span>Bobo Butler</span></div>
                {stage === 'popup' ? (
                  <div className="bb-page">
                    <div>
                      <Heart />
                      <p className="bb-eyebrow">From Mami · {sent.time}</p>
                      <p className="bb-h1">{sent.message}</p>
                      <p className="bb-note">Let her know you saw it.</p>
                    </div>
                    <div className="bb-actions">
                      {(Object.keys(REPLIES) as Reply[]).map((k, i) => (
                        <button key={k} className={i === 0 ? 'bb-primary' : 'bb-quiet'} onClick={() => answer(k)}>{REPLIES[k].button}</button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bb-page bb-center">
                    <div><Heart /><p className="bb-h1">{reply && REPLIES[reply].title}</p><p className="bb-note">Sent to her station ♡</p></div>
                  </div>
                )}
              </div>
            )}
            {stage === 'idle' && <p className="bb-empty">{reply ? 'Reply sent: the station shows it now.' : 'Waiting for a request from the station…'}</p>}
          </div>
        </div>
      </div>
      <p className="bb-flow">
        <b>How it works:</b> Pico (USB serial) → Python listener → HTTP server on Bobo's Mac → alert sound + notification →
        popup window → reply polled back over <code>/status</code> → Pico.
      </p>
    </section>
  )
}
