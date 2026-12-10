import { useEffect, useRef, useState } from 'react'
import type { HandLandmarker, NormalizedLandmark } from '@mediapipe/tasks-vision'

/*
  Browser port of the Camera-Controlled Mouse gesture logic (repo: gesture-control-computer-interface).
  Same MediaPipe hand model, thresholds and gesture rules as main.py, but instead of moving the real OS
  cursor it drives a virtual cursor inside the "desktop" panel. Video never leaves the browser.
*/

const CFG = { smoothing: 0.2, offset: 0.2, pinch: 0.05, release: 0.075, clickDelay: 0.2, fistDelay: 0.25, swipe: 0.05, mediaCooldown: 1.0 }
const CONNECTIONS = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[0,9],[9,10],[10,11],[11,12],[0,13],[13,14],[14,15],[15,16],[0,17],[17,18],[18,19],[19,20]]
const TRACKS = ['Lo-fi Study Beats', 'Robot Rock', 'Night Drive', 'Pixel Town Theme']
type Mode = 'CURSOR' | 'SCROLL' | 'PREVIOUS/NEXT' | 'VOLUME' | 'PLAY/PAUSE' | 'NO HAND'

const dist = (a: NormalizedLandmark, b: NormalizedLandmark) => Math.hypot(a.x - b.x, a.y - b.y)
const now = () => performance.now() / 1000

export default function GestureDemo() {
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const note = useRef<HTMLDivElement>(null)
  const cursorEl = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'running' | 'error'>('idle')
  const [error, setError] = useState('')
  const [mode, setMode] = useState<Mode>('NO HAND')
  const [action, setAction] = useState('')
  const [hits, setHits] = useState<boolean[]>([false, false, false])
  const [track, setTrack] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(50)
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const stopRef = useRef<() => void>(() => {})

  useEffect(() => () => stopRef.current(), [])

  async function start() {
    setStatus('loading'); setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 360 } })
      const v = video.current!
      v.srcObject = stream; await v.play()
      const { FilesetResolver, HandLandmarker } = await import('@mediapipe/tasks-vision')
      const fileset = await FilesetResolver.forVisionTasks('/mediapipe/wasm')
      const lm: HandLandmarker = await HandLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: '/models/hand_landmarker.task', delegate: 'GPU' },
        runningMode: 'VIDEO', numHands: 1,
        minHandDetectionConfidence: 0.7, minHandPresenceConfidence: 0.7, minTrackingConfidence: 0.1,
      })
      setStatus('running')
      run(lm, stream)
    } catch (e) {
      setStatus('error')
      setError(e instanceof DOMException && e.name === 'NotAllowedError'
        ? 'Camera permission was blocked. Allow camera access for this site and try again.'
        : 'Could not start the camera or hand model on this device.')
    }
  }

  function run(lm: HandLandmarker, stream: MediaStream) {
    // gesture state, mirroring main.py
    const s = {
      prevX: 0.5, prevY: 0.5, pinchStart: 0, rStart: 0, dragging: false, dragDX: 0, dragDY: 0,
      scrollAnchor: null as number | null, volAnchor: null as number | null, volAnchorLevel: 50,
      fistStart: 0, swipeAnchor: null as number | null, swipeDone: false, mediaTimer: 0, clickCooldown: 0,
      vol: 50, lastMode: '' as string,
    }
    let raf = 0, lastT = -1
    const ctx = canvas.current!.getContext('2d')!

    const flash = (t: string) => { setAction(t); window.setTimeout(() => setAction((a) => (a === t ? '' : a)), 900) }
    const cursorPx = () => {
      const r = screen.current!.getBoundingClientRect()
      return { r, x: r.left + s.prevX * r.width, y: r.top + s.prevY * r.height }
    }
    const clickAt = () => {
      const { x, y } = cursorPx()
      setMenu(null)
      const el = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-gesture]')
      if (el) el.click()
      flash('Left click')
    }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      const v = video.current!
      if (v.readyState < 2 || v.currentTime === lastT) return
      lastT = v.currentTime
      const res = lm.detectForVideo(v, performance.now())
      const c = canvas.current!
      c.width = v.videoWidth; c.height = v.videoHeight
      ctx.save(); ctx.translate(c.width, 0); ctx.scale(-1, 1) // mirrored preview, like flip=True
      ctx.drawImage(v, 0, 0)
      ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3
      ctx.strokeRect(CFG.offset * c.width, CFG.offset * c.height, (1 - 2 * CFG.offset) * c.width, (1 - 2 * CFG.offset) * c.height)

      let m: Mode = 'NO HAND'
      const L = res.landmarks?.[0]
      if (!L) {
        if (s.dragging) s.dragging = false
      } else {
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3
        for (const [a, b] of CONNECTIONS) { ctx.beginPath(); ctx.moveTo(L[a].x * c.width, L[a].y * c.height); ctx.lineTo(L[b].x * c.width, L[b].y * c.height); ctx.stroke() }
        ctx.fillStyle = '#ef4444'
        for (const p of L) { ctx.beginPath(); ctx.arc(p.x * c.width, p.y * c.height, 4, 0, 7); ctx.fill() }

        const hand = res.handedness?.[0]?.[0]?.categoryName ?? 'Right'
        const [thumbTip, thumbMcp, indexTip, indexPip, middleTip, middleMcp, middlePip, ringTip, ringPip, pinkyTip, pinkyPip] =
          [L[4], L[2], L[8], L[6], L[12], L[9], L[10], L[16], L[14], L[20], L[18]]
        const lDist = dist(indexTip, thumbTip), rDist = dist(middleTip, thumbTip)
        const thumbCurled = hand === 'Left' ? thumbTip.x > thumbMcp.x : thumbTip.x < thumbMcp.x
        const thumbExt = !thumbCurled
        const indexCurled = indexTip.y > indexPip.y + 0.02, middleCurled = middleTip.y > middlePip.y + 0.02
        const ringCurled = ringTip.y > ringPip.y, pinkyCurled = pinkyTip.y > pinkyPip.y
        const indexExt = indexTip.y < indexPip.y, middleExt = middleTip.y < middlePip.y
        const pinkyExt = pinkyTip.y < pinkyPip.y - 0.02
        const box = 1 - 2 * CFG.offset
        const relX = Math.max(0, Math.min(1, (middleMcp.x - CFG.offset) / box))
        const relY = Math.max(0, Math.min(1, (middleMcp.y - CFG.offset) / box))
        const t = now()

        if (thumbCurled && ringCurled && pinkyCurled && indexExt && middleExt) {
          m = 'SCROLL'; s.clickCooldown = 0
          const y = (indexTip.y + middleTip.y) / 2
          if (s.scrollAnchor === null) s.scrollAnchor = y
          const off = s.scrollAnchor - y
          if (Math.abs(off) > 0.005) list.current?.scrollBy(0, -(off - 0.005 * Math.sign(off)) * 120)
          s.dragging = false; s.pinchStart = 0
        } else if (thumbExt && indexExt && middleCurled && ringCurled && pinkyCurled) {
          m = 'PREVIOUS/NEXT'
          if (s.swipeAnchor === null) { s.swipeAnchor = middleMcp.x; s.swipeDone = false }
          const off = s.swipeAnchor - middleMcp.x
          if (!s.swipeDone && Math.abs(off) > CFG.swipe && t - s.mediaTimer > CFG.mediaCooldown) {
            // the preview is mirrored, so a swipe to the viewer's right is a negative offset
            if (off < -0.05) { setTrack((k) => (k + TRACKS.length - 1) % TRACKS.length); flash('Previous track') }
            else if (off > 0.05) { setTrack((k) => (k + 1) % TRACKS.length); flash('Next track') }
            s.mediaTimer = t; s.swipeDone = true
          }
        } else if (thumbExt && indexCurled && middleCurled && ringCurled && pinkyExt) {
          m = 'VOLUME'
          if (s.volAnchor === null) { s.volAnchor = middleMcp.y; s.volAnchorLevel = s.vol }
          s.vol = Math.max(0, Math.min(100, s.volAnchorLevel + (s.volAnchor - middleMcp.y) * 125))
          setVolume(Math.round(s.vol))
        } else if (thumbCurled && indexCurled && middleCurled && ringCurled && pinkyCurled) {
          m = 'PLAY/PAUSE'
          if (s.fistStart === 0) s.fistStart = t
          if (t - s.fistStart > CFG.fistDelay && t - s.mediaTimer > CFG.mediaCooldown) {
            setPlaying((p) => { flash(p ? 'Pause' : 'Play'); return !p }); s.mediaTimer = t; s.fistStart = 0
          }
        } else {
          m = 'CURSOR'
          if (s.clickCooldown === 0 || s.volAnchor !== null || s.swipeDone) s.clickCooldown = t
          s.scrollAnchor = null; s.volAnchor = null; s.fistStart = 0; s.swipeAnchor = null; s.swipeDone = false
          if (t - s.clickCooldown > 0.5) {
            s.prevX += ((1 - relX) - s.prevX) * CFG.smoothing
            s.prevY += (relY - s.prevY) * CFG.smoothing
          }
          // left click / drag (index-thumb pinch)
          if (lDist < CFG.pinch) {
            if (s.pinchStart === 0) s.pinchStart = t
            if (!s.dragging && t - s.pinchStart > CFG.clickDelay) {
              s.dragging = true
              const { x, y } = cursorPx(); const n = note.current!.getBoundingClientRect()
              if (x >= n.left && x <= n.right && y >= n.top && y <= n.bottom) { s.dragDX = x - n.left; s.dragDY = y - n.top } else s.dragDX = -1
            }
          } else if (lDist > CFG.release && s.pinchStart !== 0) {
            if (t - s.pinchStart < CFG.clickDelay) clickAt()
            s.dragging = false; s.pinchStart = 0
          }
          // right click (middle-thumb pinch)
          if (s.pinchStart === 0 && !s.dragging) {
            if (rDist < CFG.pinch) { if (s.rStart === 0) s.rStart = t }
            else if (rDist > CFG.release && s.rStart !== 0) {
              if (t - s.rStart < CFG.clickDelay) { setMenu({ x: s.prevX, y: s.prevY }); flash('Right click') }
              s.rStart = 0
            }
          } else s.rStart = 0
          if (s.dragging && s.dragDX >= 0) {
            const { r, x, y } = cursorPx(), n = note.current!
            n.style.left = `${Math.max(0, Math.min(r.width - n.offsetWidth, x - r.left - s.dragDX))}px`
            n.style.top = `${Math.max(0, Math.min(r.height - n.offsetHeight, y - r.top - s.dragDY))}px`
          }
        }
      }
      ctx.restore()
      const cur = cursorEl.current!
      cur.style.left = `${s.prevX * 100}%`; cur.style.top = `${s.prevY * 100}%`
      cur.dataset.drag = String(s.dragging)
      if (m !== s.lastMode) { s.lastMode = m; setMode(m) }
    }
    raf = requestAnimationFrame(frame)
    stopRef.current = () => { cancelAnimationFrame(raf); stream.getTracks().forEach((tr) => tr.stop()); lm.close() }
  }

  function stop() { stopRef.current(); stopRef.current = () => {}; setStatus('idle'); setMode('NO HAND') }

  return (
    <section className="gesture" aria-labelledby="h-gesture">
      <h2 id="h-gesture">Try It in Your Browser</h2>
      <p className="demo-hint">
        A web port of the app's gesture logic, using the same MediaPipe hand model and thresholds. Instead of moving your real
        mouse, it drives the cursor in the panel on the right. Video is processed on your device and never uploaded.
      </p>
      <div className="gesture-grid">
        <div className="gesture-cam">
          <video ref={video} playsInline muted className="sr-only" />
          <canvas ref={canvas} aria-label="Webcam preview with hand tracking" />
          {status !== 'running' && (
            <div className="gesture-overlay">
              {status === 'loading' ? <p>Loading hand model…</p> : (
                <>
                  <button className="btn btn-primary" onClick={start}>▶ Turn on camera</button>
                  {error && <p className="gesture-error">{error}</p>}
                </>
              )}
            </div>
          )}
          {status === 'running' && <span className={`gesture-mode mode-${mode.replace(/\W/g, '')}`}>{mode}</span>}
          {action && <span className="gesture-action">{action}</span>}
        </div>

        <div className="gesture-screen" ref={screen}>
          <div className="gs-targets">
            {hits.map((h, i) => (
              <button key={i} data-gesture className={`gs-target${h ? ' hit' : ''}`}
                onClick={() => setHits((a) => a.map((v, k) => (k === i ? !v : v)))}>{h ? '✓' : `Click ${i + 1}`}</button>
            ))}
          </div>
          <div className="gs-note" ref={note}>Pinch and hold to drag me</div>
          <div className="gs-list" ref={list} aria-label="Scrollable list">
            {Array.from({ length: 24 }, (_, i) => <p key={i}>Scroll item {i + 1}</p>)}
          </div>
          <div className="gs-player">
            <span className="gs-play" aria-hidden="true">{playing ? '❚❚' : '▶'}</span>
            <span className="gs-track">{TRACKS[track]}</span>
            <span className="gs-vol" aria-label={`Volume ${volume}%`}><i style={{ width: `${volume}%` }} /></span>
          </div>
          {menu && <div className="gs-menu" style={{ left: `${menu.x * 100}%`, top: `${menu.y * 100}%` }}>Right-click menu</div>}
          <div className="gs-cursor" ref={cursorEl} aria-hidden="true" />
        </div>
      </div>
      {status === 'running' && <button className="btn" onClick={stop}>■ Turn off camera</button>}

      <dl className="gesture-legend">
        <div><dt>Move</dt><dd>Open hand inside the blue box</dd></div>
        <div><dt>Left click</dt><dd>Quick thumb + index pinch</dd></div>
        <div><dt>Drag</dt><dd>Hold the thumb + index pinch</dd></div>
        <div><dt>Right click</dt><dd>Quick thumb + middle pinch</dd></div>
        <div><dt>Scroll</dt><dd>Index + middle up, move up or down</dd></div>
        <div><dt>Next / previous</dt><dd>Thumb + index out, swipe sideways</dd></div>
        <div><dt>Volume</dt><dd>Thumb + pinky out, move up or down</dd></div>
        <div><dt>Play / pause</dt><dd>Make a fist</dd></div>
      </dl>
    </section>
  )
}
