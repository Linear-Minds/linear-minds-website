'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const STAR_COUNT = 1200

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

    const scene = new THREE.Scene()
    // Camera sits at origin looking down -Z
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.01, 80)
    camera.position.set(0, 0, 0)

    // ── Star field ────────────────────────────────────────────────────────────
    // Each star: front tip (idx*6+0..2) and trail end (idx*6+3..5)
    const linePositions = new Float32Array(STAR_COUNT * 6)
    const lineColors    = new Float32Array(STAR_COUNT * 6)
    // Per-star data
    const starX    = new Float32Array(STAR_COUNT)
    const starY    = new Float32Array(STAR_COUNT)
    const starZ    = new Float32Array(STAR_COUNT)
    const starSpd  = new Float32Array(STAR_COUNT) // speed multiplier

    // Color palette (mostly white/ice-blue, accent cyan + purple)
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xddeeff),
      new THREE.Color(0xaaccff),
      new THREE.Color('#00d4ff'),
      new THREE.Color('#00d4ff'),
      new THREE.Color('#8b5cf6'),
    ]

    const resetStar = (i: number, atFar = false) => {
      // Cylindrical: radius 0.1–10, random angle, spread across Z
      const r     = 0.1 + Math.sqrt(Math.random()) * 9.9
      const theta = Math.random() * Math.PI * 2
      starX[i]   = Math.cos(theta) * r
      starY[i]   = Math.sin(theta) * r
      starZ[i]   = atFar ? -(20 + Math.random() * 55) : (Math.random() - 0.5) * 70 - 10
      starSpd[i] = 0.4 + Math.random() * 0.9
    }

    for (let i = 0; i < STAR_COUNT; i++) {
      resetStar(i, false)
      const c = palette[Math.floor(Math.random() * palette.length)]
      // Same color for both ends of the trail
      lineColors[i*6]   = c.r; lineColors[i*6+1] = c.g; lineColors[i*6+2] = c.b
      lineColors[i*6+3] = c.r * 0.3; lineColors[i*6+4] = c.g * 0.3; lineColors[i*6+5] = c.b * 0.3
    }

    const lineGeo  = new THREE.BufferGeometry()
    const posAttr  = new THREE.BufferAttribute(linePositions, 3)
    const colAttr  = new THREE.BufferAttribute(lineColors, 3)
    posAttr.setUsage(THREE.DynamicDrawUsage)
    lineGeo.setAttribute('position', posAttr)
    lineGeo.setAttribute('color', colAttr)

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    scene.add(new THREE.LineSegments(lineGeo, lineMat))

    // ── Input state ───────────────────────────────────────────────────────────
    let mx = 0, my = 0, cmx = 0, cmy = 0
    let scrollProg = 0, scrollTarget = 0

    const onMouse = (e: MouseEvent) => {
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

    const tick = () => {
      raf = requestAnimationFrame(tick)

      // Smooth lerp
      scrollProg += (scrollTarget - scrollProg) * 0.055
      cmx += (mx * 2.5 - cmx) * 0.025
      cmy += (-my * 1.8 - cmy) * 0.025
      camera.position.x = cmx * 0.6
      camera.position.y = cmy * 0.6
      camera.rotation.z = cmx * 0.015

      // Warp speed: 0.05 idle → 0.95 at full scroll
      const warp      = 0.05 + scrollProg * 0.90
      // Trail length grows with warp
      const trailLen  = scrollProg * 1.2

      for (let i = 0; i < STAR_COUNT; i++) {
        // Move star toward camera (+Z)
        starZ[i] += warp * starSpd[i]

        // Reset when it passes the camera
        if (starZ[i] > 1.5) resetStar(i, true)

        const x = starX[i], y = starY[i], z = starZ[i]

        // Trail points away from camera direction
        // Direction from star toward center-axis (outward radially as it passes)
        const dist = Math.sqrt(x*x + y*y) || 0.001
        const trailX = x - (x / dist) * trailLen * 0.15
        const trailY = y - (y / dist) * trailLen * 0.15
        const trailZ = z - trailLen * starSpd[i]

        // Front tip
        linePositions[i*6]   = x; linePositions[i*6+1] = y; linePositions[i*6+2] = z
        // Trail end
        linePositions[i*6+3] = trailX; linePositions[i*6+4] = trailY; linePositions[i*6+5] = trailZ
      }
      posAttr.needsUpdate = true

      // Overall opacity: slightly brighter at warp
      lineMat.opacity = 0.70 + scrollProg * 0.25

      renderer.render(scene, camera)
    }
    tick()

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll',    onScroll)
      window.removeEventListener('resize',    onResize)
      lineGeo.dispose(); lineMat.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className={`w-full h-full relative ${className ?? ''}`} />
}
