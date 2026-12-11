import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

type Part = { label: string; src: string; color?: string }

// Mesh files: header [nVerts u32, nIdx u32, min xyz f32, max xyz f32], positions u16×3 (quantized), indices u32.
async function loadMesh(src: string) {
  const buf = await (await fetch(src)).arrayBuffer()
  const dv = new DataView(buf)
  const nv = dv.getUint32(0, true), ni = dv.getUint32(4, true)
  const mn = [0, 1, 2].map((i) => dv.getFloat32(8 + i * 4, true))
  const mx = [0, 1, 2].map((i) => dv.getFloat32(20 + i * 4, true))
  const q = new Uint16Array(buf, 32, nv * 3)
  const pos = new Float32Array(nv * 3)
  for (let i = 0; i < nv * 3; i++) { const a = i % 3; pos[i] = mn[a] + (q[i] / 65535) * (mx[a] - mn[a]) }
  const idxOff = 32 + nv * 6 + ((nv % 2) ? 2 : 0)
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, idxOff, ni), 1))
  const flat = geo.toNonIndexed(); flat.computeVertexNormals(); geo.dispose()
  flat.rotateX(-Math.PI / 2) // print bed Z-up → Y-up
  flat.center()
  return flat
}

export default function ModelViewer({ parts, compact }: { parts: Part[]; compact?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [loading, setLoading] = useState(true)
  const sceneRef = useRef<{ scene: THREE.Scene; mesh?: THREE.Mesh; camera: THREE.PerspectiveCamera; controls: OrbitControls } | null>(null)

  useEffect(() => {
    const el = host.current!
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 1, 5000)
    scene.add(new THREE.HemisphereLight(0xfffbe8, 0x8a5a48, 1.6))
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(1, 2, 1.5); scene.add(key)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true; controls.autoRotate = !matchMedia('(prefers-reduced-motion: reduce)').matches; controls.autoRotateSpeed = 1.6
    sceneRef.current = { scene, camera, controls }
    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix() }
    resize(); const ro = new ResizeObserver(resize); ro.observe(el)
    let raf = 0; const tick = () => { controls.update(); renderer.render(scene, camera); raf = requestAnimationFrame(tick) }; tick()
    return () => { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); renderer.dispose(); el.removeChild(renderer.domElement) }
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    loadMesh(parts[active].src).then((geo) => {
      const s = sceneRef.current; if (cancelled || !s) return geo.dispose()
      if (s.mesh) { s.scene.remove(s.mesh); s.mesh.geometry.dispose() }
      const mat = new THREE.MeshStandardMaterial({ color: parts[active].color ?? '#f7c6d0', roughness: .65 })
      s.mesh = new THREE.Mesh(geo, mat); s.scene.add(s.mesh)
      geo.computeBoundingSphere(); const r = geo.boundingSphere!.radius
      s.camera.position.set(r * 1.9, r * 1.4, r * 2.4); s.controls.target.set(0, 0, 0); s.controls.update()
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [active, parts])

  return (
    <div className={`model-viewer${compact ? ' compact' : ''}`}>
      <div className="mv-tabs" role="tablist">
        {parts.map((p, i) => (
          <button key={p.src} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>{p.label}</button>
        ))}
      </div>
      <div className="mv-canvas" ref={host} aria-label={`3D model of the ${parts[active].label}. Drag to rotate, scroll to zoom.`} role="img">
        {loading && <p className="mv-loading">Loading model…</p>}
      </div>
      {!compact && <p className="mv-hint">Drag to spin · scroll or pinch to zoom</p>}
    </div>
  )
}
