'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface ShapeDef {
  pos: [number, number, number]
  color: string
  size: number
  type: 'ico' | 'octa' | 'torus' | 'box'
}

const SHAPE_DEFS: ShapeDef[] = [
  // Pushed further back (more -Z) and spread wider (larger |X|, |Y|)
  // so they appear at the screen edges, not overlapping center content
  { pos: [-8,  3, -13], color: '#00d4ff', size: 1.0, type: 'ico'  },
  { pos: [ 9, -3, -15], color: '#8b5cf6', size: 1.3, type: 'ico'  },
  { pos: [-10, -4, -17], color: '#00d4ff', size: 0.7, type: 'octa' },
  { pos: [ 10,  4, -14], color: '#8b5cf6', size: 0.9, type: 'octa' },
  { pos: [  4,  7, -19], color: '#00d4ff', size: 1.7, type: 'ico'  },
  { pos: [ -5, -8, -16], color: '#8b5cf6', size: 0.8, type: 'torus'},
  { pos: [  1, -6, -22], color: '#00d4ff', size: 2.0, type: 'ico'  },
  { pos: [-13,  2, -18], color: '#8b5cf6', size: 1.0, type: 'box'  },
]

function makeGeometry(def: ShapeDef): THREE.BufferGeometry {
  switch (def.type) {
    case 'octa': return new THREE.OctahedronGeometry(def.size, 0)
    case 'torus': return new THREE.TorusGeometry(def.size, def.size * 0.3, 6, 8)
    case 'box': return new THREE.BoxGeometry(def.size, def.size, def.size)
    default: return new THREE.IcosahedronGeometry(def.size, 0)
  }
}

interface SceneProps {
  className?: string
}

export default function Scene({ className }: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    Object.assign(renderer.domElement.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
    })
    mount.appendChild(renderer.domElement)

    // ── Scene & Camera ────────────────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )
    camera.position.z = 8

    // ── Lights ────────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.04))
    const cyanLight = new THREE.PointLight(0x00d4ff, 3, 30)
    cyanLight.position.set(8, 8, 4)
    scene.add(cyanLight)
    const purpleLight = new THREE.PointLight(0x8b5cf6, 2, 25)
    purpleLight.position.set(-8, -4, -4)
    scene.add(purpleLight)
    const fillLight = new THREE.PointLight(0xffffff, 0.3, 15)
    fillLight.position.set(0, 0, 5)
    scene.add(fillLight)

    // ── Floating wireframe shapes ─────────────────────────────────────────
    const shapes: THREE.Mesh[] = []
    const floatOffsets: number[] = []

    SHAPE_DEFS.forEach((def, i) => {
      const geo = makeGeometry(def)
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(def.color),
        wireframe: true,
        emissive: new THREE.Color(def.color),
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.35,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...def.pos)
      scene.add(mesh)
      shapes.push(mesh)
      floatOffsets.push(i * 0.8) // phase offset for floating
    })

    // ── Particle cloud ────────────────────────────────────────────────────
    const PARTICLE_COUNT = 400
    const pPositions = new Float32Array(PARTICLE_COUNT * 3)
    const pColors = new Float32Array(PARTICLE_COUNT * 3)
    const cyan = new THREE.Color('#00d4ff')
    const purple = new THREE.Color('#8b5cf6')

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3
      pPositions[i3] = (Math.random() - 0.5) * 40
      pPositions[i3 + 1] = (Math.random() - 0.5) * 30
      pPositions[i3 + 2] = Math.random() * -25 - 2
      const c = cyan.clone().lerp(purple, Math.random())
      pColors[i3] = c.r
      pColors[i3 + 1] = c.g
      pColors[i3 + 2] = c.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3))
    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ── Mouse parallax (smooth lerp via ref values) ───────────────────────
    let mouseX = 0
    let mouseY = 0
    let camX = 0
    let camY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    // ── Resize handler ────────────────────────────────────────────────────
    const handleResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    // ── Animation loop ────────────────────────────────────────────────────
    let animId: number
    const clock = new THREE.Clock()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Smooth camera follow
      camX += (mouseX * 1.5 - camX) * 0.03
      camY += (-mouseY * 0.8 - camY) * 0.03
      camera.position.x = camX
      camera.position.y = camY
      camera.lookAt(0, 0, 0)

      // Rotate and float each shape
      shapes.forEach((mesh, i) => {
        const spd = 0.3 + i * 0.07
        mesh.rotation.x = t * spd * 0.3
        mesh.rotation.y = t * spd * 0.5
        mesh.rotation.z = t * spd * 0.1
        // Floating Y-bob
        const base = SHAPE_DEFS[i].pos[1]
        mesh.position.y = base + Math.sin(t * 0.6 + floatOffsets[i]) * 0.3
      })

      // Drift particles
      particles.rotation.y = t * 0.02
      particles.rotation.x = Math.sin(t * 0.01) * 0.05

      renderer.render(scene, camera)
    }
    animate()

    // ── Cleanup ───────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)

      shapes.forEach((mesh) => {
        mesh.geometry.dispose()
        ;(mesh.material as THREE.Material).dispose()
      })
      particleGeo.dispose()
      particleMat.dispose()
      renderer.dispose()

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={mountRef} className={`w-full h-full relative ${className ?? ''}`} />
}
