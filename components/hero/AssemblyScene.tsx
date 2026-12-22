'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Hero 3D moment: scattered interface fragments (forms, chats, calendars,
 * lists) drift in, then converge into one phone running one simple app.
 * Plays once on load; afterwards the stage only parallaxes with the pointer.
 */

const BLUE = '#1a6bf5'
const INK = '#0a0a0a'
const GREY = '#e8e8eb'
const MUTED = '#a1a1aa'

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}

/** A white UI card with a soft shadow baked into the texture. */
function cardTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => void) {
  const pad = 28
  const canvas = document.createElement('canvas')
  canvas.width = w + pad * 2
  canvas.height = h + pad * 2
  const c = canvas.getContext('2d')!
  c.save()
  c.shadowColor = 'rgba(10,10,10,0.14)'
  c.shadowBlur = 24
  c.shadowOffsetY = 10
  rr(c, pad, pad, w, h, 22)
  c.fillStyle = '#ffffff'
  c.fill()
  c.restore()
  rr(c, pad + 0.5, pad + 0.5, w - 1, h - 1, 22)
  c.strokeStyle = 'rgba(10,10,10,0.08)'
  c.lineWidth = 1.5
  c.stroke()
  draw(c, pad, pad, w, h)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return { tex, aspect: canvas.width / canvas.height }
}

const bar = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h = 14, color = GREY) => {
  rr(c, x, y, w, h, h / 2)
  c.fillStyle = color
  c.fill()
}

/** Font family resolved at runtime so canvas text renders in the page's Geist. */
let FONT = 'system-ui, sans-serif'
const txt = (c: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, weight = 500, color = INK, align: CanvasTextAlign = 'left') => {
  c.font = `${weight} ${size}px ${FONT}`
  c.fillStyle = color
  c.textAlign = align
  c.fillText(s, x, y)
  c.textAlign = 'left'
}

const FRAGMENTS: Array<() => { tex: THREE.CanvasTexture; aspect: number }> = [
  // booking form
  () => cardTexture(360, 260, (c, x, y) => {
    txt(c, 'Book a visit', x + 28, y + 44, 22, 600)
    const fields = [['Name', 'Priya Sharma'], ['Reason', 'Follow-up check']]
    fields.forEach(([label, value], i) => {
      txt(c, label, x + 28, y + 78 + i * 64, 13, 500, '#71717a')
      rr(c, x + 28, y + 86 + i * 64, 304, 38, 10)
      c.strokeStyle = '#d4d4d8'; c.lineWidth = 2; c.stroke()
      txt(c, value, x + 42, y + 111 + i * 64, 15, 500)
    })
    rr(c, x + 28, y + 212, 120, 34, 17); c.fillStyle = BLUE; c.fill()
    txt(c, 'Confirm', x + 88, y + 234, 14, 600, '#ffffff', 'center')
  }),
  // chat
  () => cardTexture(330, 230, (c, x, y) => {
    rr(c, x + 22, y + 26, 210, 44, 22); c.fillStyle = '#f1f1f3'; c.fill()
    txt(c, 'Is the doctor in today?', x + 40, y + 54, 14)
    rr(c, x + 96, y + 88, 212, 44, 22); c.fillStyle = BLUE; c.fill()
    txt(c, 'Yes, till 6 pm. Book here', x + 114, y + 116, 14, 500, '#ffffff')
    rr(c, x + 22, y + 150, 150, 44, 22); c.fillStyle = '#f1f1f3'; c.fill()
    txt(c, 'Done, thanks!', x + 40, y + 178, 14)
  }),
  // chart
  () => cardTexture(300, 230, (c, x, y) => {
    txt(c, 'Collected this week', x + 26, y + 40, 15, 600)
    txt(c, '₹12,480', x + 26, y + 70, 22, 600)
    const hs = [40, 70, 52, 96, 66, 110]
    hs.forEach((h, i) => {
      rr(c, x + 30 + i * 42, y + 206 - h, 26, h, 6)
      c.fillStyle = i === 5 ? BLUE : '#dbe6fb'
      c.fill()
    })
  }),
  // checklist
  () => cardTexture(320, 250, (c, x, y) => {
    txt(c, 'Today', x + 26, y + 42, 19, 600)
    const items = ['BP tablet, 8 am', 'Vitamin D, 1 pm', 'Evening walk', 'Sugar check, 9 pm']
    items.forEach((it, i) => {
      const done = i < 2
      const yy = y + 66 + i * 44
      rr(c, x + 26, yy, 24, 24, 7)
      if (done) { c.fillStyle = BLUE; c.fill() } else { c.strokeStyle = '#d4d4d8'; c.lineWidth = 2.5; c.stroke() }
      if (done) {
        c.strokeStyle = '#fff'; c.lineWidth = 3.2; c.lineCap = 'round'
        c.beginPath(); c.moveTo(x + 32, yy + 12); c.lineTo(x + 37, yy + 17); c.lineTo(x + 44, yy + 8); c.stroke()
      }
      txt(c, it, x + 64, yy + 18, 15, 500, done ? '#a1a1aa' : INK)
    })
  }),
  // reminder toggle
  () => cardTexture(330, 110, (c, x, y) => {
    txt(c, 'Bill reminders', x + 26, y + 48, 17, 600)
    txt(c, '2 days before due', x + 26, y + 74, 13, 500, '#71717a')
    rr(c, x + 240, y + 37, 64, 36, 18); c.fillStyle = BLUE; c.fill()
    c.beginPath(); c.arc(x + 286, y + 55, 14, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill()
  }),
  // bills
  () => cardTexture(300, 240, (c, x, y) => {
    txt(c, 'Shared bills', x + 26, y + 42, 19, 600)
    const rows = [['Rent', '₹28,000'], ['Electricity', '₹2,340'], ['Wi-Fi', '₹999'], ['You owe', '₹6,175']]
    rows.forEach(([k, v], i) => {
      const last = i === 3
      txt(c, k, x + 26, y + 84 + i * 38, 14, last ? 600 : 500, last ? INK : '#52525b')
      txt(c, v, x + 274, y + 84 + i * 38, 14, 600, last ? BLUE : INK, 'right')
    })
  }),
  // calendar
  () => cardTexture(300, 290, (c, x, y) => {
    txt(c, 'December', x + 26, y + 42, 19, 600)
    const days = ['M', 'T', 'W', 'T', 'F', 'S']
    days.forEach((d, k) => txt(c, d, x + 42 + k * 42, y + 76, 12, 500, '#a1a1aa', 'center'))
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) {
      const n = r * 6 + k + 1
      const on = n === 16
      rr(c, x + 26 + k * 42, y + 88 + r * 46, 32, 32, 8)
      c.fillStyle = on ? BLUE : '#f4f4f5'
      c.fill()
      txt(c, String(n), x + 42 + k * 42, y + 109 + r * 46, 13, on ? 600 : 500, on ? '#ffffff' : '#3f3f46', 'center')
    }
  }),
  // search
  () => cardTexture(340, 96, (c, x, y) => {
    c.beginPath(); c.arc(x + 44, y + 46, 11, 0, Math.PI * 2); c.strokeStyle = MUTED; c.lineWidth = 3; c.stroke()
    c.beginPath(); c.moveTo(x + 52, y + 54); c.lineTo(x + 60, y + 62); c.stroke()
    txt(c, 'Search customers', x + 76, y + 53, 15, 500, '#a1a1aa')
  }),
  // notification
  () => cardTexture(340, 120, (c, x, y) => {
    rr(c, x + 24, y + 28, 64, 64, 16); c.fillStyle = '#eef4ff'; c.fill()
    c.strokeStyle = BLUE; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round'
    c.beginPath(); c.moveTo(x + 44, y + 61); c.lineTo(x + 53, y + 70); c.lineTo(x + 70, y + 51); c.stroke()
    txt(c, 'Your turn is next', x + 106, y + 54, 16, 600)
    txt(c, 'Token 14 · Room 2', x + 106, y + 80, 13, 500, '#71717a')
  }),
]

/** The phone's single, legible app screen: a clinic queue, one job. */
function screenTexture() {
  const W = 600
  const H = 1260
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const c = canvas.getContext('2d')!
  c.fillStyle = '#fafafa'
  c.fillRect(0, 0, W, H)
  txt(c, '9:41', 60, 58, 24, 600)
  rr(c, 500, 40, 44, 22, 6); c.strokeStyle = INK; c.lineWidth = 2.5; c.stroke()
  rr(c, 504, 44, 30, 14, 3); c.fillStyle = INK; c.fill()

  txt(c, 'City Care Clinic', 48, 160, 26, 500, '#71717a')
  txt(c, 'Your appointment', 48, 214, 46, 600)

  rr(c, 40, 260, 520, 360, 40); c.fillStyle = BLUE; c.fill()
  txt(c, 'Your token', 84, 320, 26, 500, 'rgba(255,255,255,0.75)')
  txt(c, '14', 80, 440, 128, 600, '#ffffff')
  txt(c, 'Now serving 11', 84, 520, 26, 500, '#ffffff')
  txt(c, '~25 min', 516, 520, 26, 600, '#ffffff', 'right')
  rr(c, 84, 548, 432, 14, 7); c.fillStyle = 'rgba(255,255,255,0.28)'; c.fill()
  rr(c, 84, 548, 312, 14, 7); c.fillStyle = '#ffffff'; c.fill()

  txt(c, 'Tomorrow', 48, 700, 30, 600)
  const slots = ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00']
  slots.forEach((t, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 40 + col * 178
    const y = 730 + row * 92
    const on = i === 2
    rr(c, x, y, 164, 76, 20)
    c.fillStyle = on ? '#eef4ff' : '#ffffff'
    c.fill()
    c.strokeStyle = on ? BLUE : '#e4e4e7'
    c.lineWidth = on ? 3 : 2
    c.stroke()
    txt(c, t, x + 82, y + 48, 28, on ? 600 : 500, on ? '#0b3d91' : '#3f3f46', 'center')
  })

  rr(c, 40, 1110, 520, 96, 48); c.fillStyle = INK; c.fill()
  txt(c, 'Book 10:30', 300, 1170, 32, 600, '#ffffff', 'center')
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return tex
}

function roundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

export function AssemblyScene({ className, onFail }: { className?: string; onFail?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let cancelled = false
    let cleanup: (() => void) | undefined
    const init = (): (() => void) | undefined => {
    FONT = getComputedStyle(document.body).fontFamily || FONT
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.innerWidth < 768

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      onFail?.()
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.6 : 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.display = 'block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.add(new THREE.AmbientLight('#ffffff', 0.6))
    const key = new THREE.DirectionalLight('#ffffff', 1.6)
    key.position.set(-3, 5, 6)
    scene.add(key)

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    const stage = new THREE.Group()
    scene.add(stage)

    /* phone */
    const PH = 4.2
    const PW = 2.02
    const phone = new THREE.Group()
    const bodyGeo = new THREE.ExtrudeGeometry(roundedRectShape(PW, PH, 0.32), {
      depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 16,
    })
    bodyGeo.translate(0, 0, -0.08)
    const body = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: '#111113', metalness: 0.6, roughness: 0.28, transparent: true }))
    const screenGeo = new THREE.ShapeGeometry(roundedRectShape(PW - 0.14, PH - 0.14, 0.26), 16)
    // map UVs across the screen shape
    const pos = screenGeo.attributes.position as THREE.BufferAttribute
    const uv = new Float32Array(pos.count * 2)
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = (pos.getX(i) + (PW - 0.14) / 2) / (PW - 0.14)
      uv[i * 2 + 1] = (pos.getY(i) + (PH - 0.14) / 2) / (PH - 0.14)
    }
    screenGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture(), transparent: true, toneMapped: false })
    const screen = new THREE.Mesh(screenGeo, screenMat)
    screen.position.z = 0.125
    phone.add(body, screen)
    phone.rotation.set(-0.08, -0.32, 0.02)
    stage.add(phone)

    /* fragments: scattered around the phone */
    const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647) })()
    const frags = FRAGMENTS.map((make, i) => {
      const { tex, aspect } = make()
      const h = 0.95 + rand() * 0.35
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(h * aspect, h), mat)
      const angle = (i / FRAGMENTS.length) * Math.PI * 2 + rand() * 0.4
      const rx = small ? 2.3 : 3.6
      const start = new THREE.Vector3(Math.cos(angle) * rx * (0.85 + rand() * 0.3), Math.sin(angle) * 1.9 * (0.8 + rand() * 0.35), -0.6 + rand() * 1.6)
      const startRot = new THREE.Euler((rand() - 0.5) * 0.5, (rand() - 0.5) * 0.7, (rand() - 0.5) * 0.35)
      // dock: a tidy column of cards either side of the phone
      const side = i % 2 === 0 ? -1 : 1
      const row = Math.floor(i / 2)
      const docked = row < 2
      const target = new THREE.Vector3(
        side * (small ? 1.75 : 2.55 + (row % 2) * 0.25),
        small ? 1.1 - row * 2.2 : 0.72 - row * 1.5,
        -0.1 - (row % 2) * 0.2
      )
      const targetRot = new THREE.Euler(0, side * -0.18 - 0.12, side * 0.02)
      stage.add(mesh)
      return { mesh, mat, start, startRot, target, targetRot, docked, side, delay: i * 0.06 }
    })

    /* layout */
    const fit = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = w + 'px'
      renderer.domElement.style.height = h + 'px'
      camera.aspect = w / h
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const d = Math.max(2.75 / t, (small ? 2.9 : 4.4) / (t * camera.aspect))
      camera.position.set(0, 0.15, d)
      camera.lookAt(0, 0, 0)
      camera.updateProjectionMatrix()
    }
    fit()
    // resizing clears the canvas: redraw at once, since the loop may have stopped
    const ro = new ResizeObserver(() => {
      fit()
      renderer.render(scene, camera)
    })
    ro.observe(host)

    /* pointer parallax */
    const pointer = { x: 0, y: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    io.observe(host)

    const t0 = performance.now()
    const HOLD = 0.9 // fragments float on their own before converging
    const ASSEMBLE = 1.5
    let raf = 0
    let rotX = 0
    let rotY = 0

    function tick(now: number) {
      raf = 0
      const t = reduced ? 99 : (now - t0) / 1000

      frags.forEach((f) => {
        const appear = easeOutExpo(clamp01((t - f.delay) / 0.7))
        const k = easeInOutCubic(clamp01((t - HOLD - f.delay * 0.6) / ASSEMBLE))
        f.mesh.position.lerpVectors(f.start, f.target, k)
        f.mesh.position.y += (1 - appear) * -0.4
        f.mesh.rotation.set(
          f.startRot.x + (f.targetRot.x - f.startRot.x) * k,
          f.startRot.y + (f.targetRot.y - f.startRot.y) * k,
          f.startRot.z + (f.targetRot.z - f.startRot.z) * k
        )
        const s = (0.94 + appear * 0.06) * (small ? 1 - k * 0.42 : 1 + k * (f.docked ? 0.32 : 0))
        f.mesh.scale.setScalar(Math.max(0.001, s))
        f.mat.opacity = appear * (f.docked ? 1 : 1 - k)
        f.mesh.visible = f.mat.opacity > 0.01
      })

      const p = easeOutExpo(clamp01((t - HOLD - 0.55) / 1.1))
      phone.scale.setScalar(0.86 + p * 0.14)
      ;(body.material as THREE.MeshStandardMaterial).opacity = p
      screenMat.opacity = p
      phone.visible = p > 0.01

      rotY += (pointer.x * 0.16 - rotY) * 0.06
      rotX += (pointer.y * 0.08 - rotX) * 0.06
      stage.rotation.set(rotX, rotY, 0)

      renderer.render(scene, camera)
      const moving = t < HOLD + ASSEMBLE + 1.2 || Math.abs(pointer.x * 0.16 - rotY) > 0.0005 || Math.abs(pointer.y * 0.08 - rotX) > 0.0005
      if (visible && !document.hidden && moving) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', wake, { passive: true })
    document.addEventListener('visibilitychange', wake)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointermove', wake)
      document.removeEventListener('visibilitychange', wake)
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.isMesh) {
          m.geometry.dispose()
          const mat = m.material as THREE.MeshBasicMaterial
          mat.map?.dispose()
          mat.dispose()
        }
      })
      env.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
    }
    document.fonts.ready.then(() => {
      if (!cancelled) cleanup = init()
    })
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [onFail])

  return <div ref={hostRef} className={className} />
}
