'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const P = 1500 // particle count

function easeInOut(t: number): number {
  t = Math.max(0, Math.min(1, t))
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// ── Build 4 deterministic formations ────────────────────────────────────────
function buildFormations(count: number): Float32Array[] {

  // 0 — Galaxy spiral disk  (Hero: universe of unsolved problems)
  const f0 = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const angle = i * 2.399963229          // golden angle
    const r     = Math.sqrt(i / count) * 9
    f0[i*3]     = Math.cos(angle) * r
    f0[i*3 + 1] = Math.sin(angle * 0.25) * 1.6
    f0[i*3 + 2] = Math.sin(angle) * r * 0.12
  }

  // 1 — Fibonacci sphere  (Vision: we see the whole world)
  const f1 = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const phi   = Math.acos(1 - 2 * (i + 0.5) / count)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    const r     = 5.5
    f1[i*3]     = r * Math.sin(phi) * Math.cos(theta)
    f1[i*3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    f1[i*3 + 2] = r * Math.cos(phi)
  }

  // 2 — Double helix  (Mission: distilling complexity into structure)
  const f2   = new Float32Array(count * 3)
  const half = Math.floor(count / 2)
  for (let i = 0; i < count; i++) {
    const strand = i < half ? 0 : 1
    const j      = strand === 0 ? i : i - half
    const t2     = j / half
    const angle2 = t2 * Math.PI * 8 + strand * Math.PI
    f2[i*3]      = Math.cos(angle2) * 3.0
    f2[i*3 + 1]  = t2 * 12 - 6
    f2[i*3 + 2]  = Math.sin(angle2) * 3.0
  }

  // 3 — Phone / app grid  (What We Do: simple handheld solutions)
  const f3   = new Float32Array(count * 3)
  const cols = 27
  const rows = Math.ceil(count / cols)
  const W    = 5.2
  const H    = 9.5
  for (let i = 0; i < count; i++) {
    const c    = i % cols
    const r    = Math.floor(i / cols)
    f3[i*3]     = (c / (cols - 1) - 0.5) * W
    f3[i*3 + 1] = (r / (rows - 1) - 0.5) * H
    f3[i*3 + 2] = Math.sin(c * 0.45) * Math.cos(r * 0.45) * 0.25
  }

  return [f0, f1, f2, f3]
}

// Camera position for each formation
const CAM = [
  { pos: new THREE.Vector3(0, 2, 15),  look: new THREE.Vector3(0, 0, 0) },  // galaxy: from above
  { pos: new THREE.Vector3(0, 0, 13),  look: new THREE.Vector3(0, 0, 0) },  // sphere
  { pos: new THREE.Vector3(5, 0, 11),  look: new THREE.Vector3(0, 0, 0) },  // helix: side view
  { pos: new THREE.Vector3(0, 0, 14),  look: new THREE.Vector3(0, 0, 0) },  // phone: straight
]

export default function Scene({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ── Renderer ──────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    Object.assign(renderer.domElement.style, {
      position: 'absolute', inset: '0', width: '100%', height: '100%',
    })
    mount.appendChild(renderer.domElement)

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(65, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.copy(CAM[0].pos)
    camera.lookAt(CAM[0].look)

    // ── Particles ─────────────────────────────────────────────────────────────
    const formations = buildFormations(P)
    const currentPos = new Float32Array(P * 3)
    currentPos.set(formations[0])

    // Per-particle fixed colors — cycle through brand palette
    const cols  = [
      new THREE.Color('#00d4ff'),
      new THREE.Color('#00d4ff'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#3b82f6'),
      new THREE.Color('#c8d8ff'),
      new THREE.Color('#c8d8ff'),
    ]
    const colors = new Float32Array(P * 3)
    for (let i = 0; i < P; i++) {
      const c = cols[i % cols.length]
      colors[i*3] = c.r; colors[i*3+1] = c.g; colors[i*3+2] = c.b
    }

    const geo     = new THREE.BufferGeometry()
    const posAttr = new THREE.BufferAttribute(currentPos, 3)
    posAttr.setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('position', posAttr)
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // ── Input state ───────────────────────────────────────────────────────────
    let mx = 0, my = 0, cmx = 0, cmy = 0
    let scrollProg = 0, scrollTarget = 0

    const onMouse  = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth  - 0.5) * 2
      my = (e.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight
      scrollTarget = max > 0 ? window.scrollY / max : 0
    }
    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener('mousemove', onMouse,  { passive: true })
    window.addEventListener('scroll',    onScroll,  { passive: true })
    window.addEventListener('resize',    onResize)

    // ── Render loop ───────────────────────────────────────────────────────────
    let raf: number
    const clock   = new THREE.Clock()
    const camPos  = new THREE.Vector3()
    const camLook = new THREE.Vector3()

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const t = clock.getElapsedTime()

      // Smooth inputs
      scrollProg += (scrollTarget - scrollProg) * 0.04
      cmx        += (mx * 1.8 - cmx) * 0.024
      cmy        += (-my * 1.3 - cmy) * 0.024

      // ── Determine formation blend ──────────────────────────────────────────
      const s = scrollProg
      let fromIdx = 0, toIdx = 0, blendT = 0

      if      (s < 0.15) { fromIdx = 0; toIdx = 0; blendT = 0 }
      else if (s < 0.35) { fromIdx = 0; toIdx = 1; blendT = easeInOut((s - 0.15) / 0.20) }
      else if (s < 0.52) { fromIdx = 1; toIdx = 1; blendT = 0 }
      else if (s < 0.68) { fromIdx = 1; toIdx = 2; blendT = easeInOut((s - 0.52) / 0.16) }
      else if (s < 0.80) { fromIdx = 2; toIdx = 2; blendT = 0 }
      else               { fromIdx = 2; toIdx = 3; blendT = easeInOut((s - 0.80) / 0.20) }

      const fA = formations[fromIdx]
      const fB = formations[toIdx]

      // ── Lerp positions + subtle alive float ───────────────────────────────
      const floatAmp = 0.07 * (1 - blendT * 0.7)  // float less during transitions
      for (let i = 0; i < P; i++) {
        const i3    = i * 3
        const ph    = i * 0.055
        const lx    = fA[i3]   + (fB[i3]   - fA[i3])   * blendT
        const ly    = fA[i3+1] + (fB[i3+1] - fA[i3+1]) * blendT
        const lz    = fA[i3+2] + (fB[i3+2] - fA[i3+2]) * blendT
        currentPos[i3]   = lx + Math.sin(t * 0.38 + ph) * floatAmp
        currentPos[i3+1] = ly + Math.cos(t * 0.32 + ph) * floatAmp
        currentPos[i3+2] = lz + Math.sin(t * 0.28 + ph * 0.7) * floatAmp * 0.5
      }
      posAttr.needsUpdate = true

      // ── Formation-specific rotation ────────────────────────────────────────
      if (fromIdx === 0 && toIdx === 0) {
        // Galaxy: slow Y spin, slight X tilt for depth
        points.rotation.y = t * 0.07
        points.rotation.x += (0.28 - points.rotation.x) * 0.03
      } else if (fromIdx === 1 && toIdx === 1) {
        // Sphere: slow gentle tumble all axes
        points.rotation.y = t * 0.10
        points.rotation.x = t * 0.035
      } else if (fromIdx === 2 && toIdx === 2) {
        // Helix: faster Y spin to show the spiral
        points.rotation.y = t * 0.20
        points.rotation.x += (0 - points.rotation.x) * 0.03
      } else if (fromIdx === 3 || toIdx === 3) {
        // Phone: face camera, gentle breathing tilt
        points.rotation.y += (Math.sin(t * 0.18) * 0.12 - points.rotation.y) * 0.04
        points.rotation.x += (Math.sin(t * 0.14) * 0.07 - points.rotation.x) * 0.04
      } else {
        // Transition: keep rotating smoothly
        points.rotation.y += 0.003
      }

      // Particle size: smaller for dense phone grid, normal otherwise
      mat.size = (toIdx === 3 || (fromIdx === 3)) ? 0.065 : 0.09

      // ── Camera lerp between formation views ───────────────────────────────
      camPos.lerpVectors(CAM[fromIdx].pos,  CAM[toIdx].pos,  blendT)
      camLook.lerpVectors(CAM[fromIdx].look, CAM[toIdx].look, blendT)
      camera.position.x = camPos.x + cmx
      camera.position.y = camPos.y + cmy
      camera.position.z = camPos.z
      camera.lookAt(camLook.x, camLook.y + cmy * 0.3, camLook.z)

      renderer.render(scene, camera)
    }
    tick()

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll',    onScroll)
      window.removeEventListener('resize',    onResize)
      geo.dispose(); mat.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className={`w-full h-full relative ${className ?? ''}`} />
}
