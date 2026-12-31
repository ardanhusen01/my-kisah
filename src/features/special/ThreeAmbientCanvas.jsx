import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const DEFAULT_PALETTE = {
  primary: '#CFA35A',
  secondary: '#B5654D',
  glow: '#FAF6F0',
}

const PRESET_PROFILES = {
  valentine: {
    particleCount: 74,
    driftX: 0.08,
    driftY: 0.14,
    ribbonTilt: -0.14,
    ribbonWaveSpeed: 0.42,
    ribbonAmplitude: 0.34,
    ribbonY: 0.1,
    parallaxStrength: 0.55,
  },
  'birthday-him': {
    particleCount: 72,
    driftX: 0.11,
    driftY: 0.09,
    ribbonTilt: 0.11,
    ribbonWaveSpeed: 0.38,
    ribbonAmplitude: 0.3,
    ribbonY: -0.05,
    parallaxStrength: 0.52,
  },
  'birthday-her': {
    particleCount: 80,
    driftX: -0.07,
    driftY: 0.13,
    ribbonTilt: -0.18,
    ribbonWaveSpeed: 0.46,
    ribbonAmplitude: 0.38,
    ribbonY: 0.16,
    parallaxStrength: 0.58,
  },
  anniversary: {
    particleCount: 84,
    driftX: 0.06,
    driftY: 0.11,
    ribbonTilt: 0.08,
    ribbonWaveSpeed: 0.36,
    ribbonAmplitude: 0.36,
    ribbonY: 0.04,
    parallaxStrength: 0.6,
  },
}

function hexToRgba(hex, alpha) {
  if (typeof hex !== 'string') {
    return `rgba(207, 163, 90, ${alpha})`
  }
  const clean = hex.trim().replace(/^#/, '')
  const normalized =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean

  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return `rgba(207, 163, 90, ${alpha})`
  }

  const r = parseInt(normalized.slice(0, 2), 16)
  const g = parseInt(normalized.slice(2, 4), 16)
  const b = parseInt(normalized.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function createBokehTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (ctx) {
    const half = size / 2
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.94)')
    gradient.addColorStop(0.26, 'rgba(255, 255, 255, 0.62)')
    gradient.addColorStop(0.58, 'rgba(255, 255, 255, 0.2)')
    gradient.addColorStop(0.82, 'rgba(255, 255, 255, 0.04)')
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)')

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function createSilkRibbonTexture(primary, secondary, glow) {
  const width = 256
  const height = 128
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  if (ctx) {
    // Base warm silk color gradient along the ribbon length
    const colorGrad = ctx.createLinearGradient(0, 0, width, 0)
    colorGrad.addColorStop(0, secondary)
    colorGrad.addColorStop(0.28, primary)
    colorGrad.addColorStop(0.52, glow)
    colorGrad.addColorStop(0.76, primary)
    colorGrad.addColorStop(1, secondary)
    ctx.fillStyle = colorGrad
    ctx.fillRect(0, 0, width, height)

    // Soft vertical feathering for a luminous translucent silk spine
    ctx.globalCompositeOperation = 'destination-in'
    const verticalMask = ctx.createLinearGradient(0, 0, 0, height)
    verticalMask.addColorStop(0, 'rgba(255, 255, 255, 0)')
    verticalMask.addColorStop(0.24, 'rgba(255, 255, 255, 0.16)')
    verticalMask.addColorStop(0.46, 'rgba(255, 255, 255, 0.78)')
    verticalMask.addColorStop(0.54, 'rgba(255, 255, 255, 0.82)')
    verticalMask.addColorStop(0.76, 'rgba(255, 255, 255, 0.16)')
    verticalMask.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = verticalMask
    ctx.fillRect(0, 0, width, height)

    // Fade both horizontal tips smoothly to zero so no hard edges appear
    const edgeMask = ctx.createLinearGradient(0, 0, width, 0)
    edgeMask.addColorStop(0, 'rgba(255, 255, 255, 0)')
    edgeMask.addColorStop(0.16, 'rgba(255, 255, 255, 1)')
    edgeMask.addColorStop(0.84, 'rgba(255, 255, 255, 1)')
    edgeMask.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = edgeMask
    ctx.fillRect(0, 0, width, height)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function ThreeAmbientCanvas({
  palette = DEFAULT_PALETTE,
  preset = 'anniversary',
  active = true,
  className = '',
}) {
  const containerRef = useRef(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialReducedMotion)

  const primary = palette?.primary || DEFAULT_PALETTE.primary
  const secondary = palette?.secondary || DEFAULT_PALETTE.secondary
  const glow = palette?.glow || DEFAULT_PALETTE.glow

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionChange = (event) => {
      setPrefersReducedMotion(event.matches)
    }

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleMotionChange)
      return () => mediaQuery.removeEventListener('change', handleMotionChange)
    }

    mediaQuery.addListener(handleMotionChange)
    return () => mediaQuery.removeListener(handleMotionChange)
  }, [])

  useEffect(() => {
    if (!active || prefersReducedMotion) {
      return undefined
    }

    const container = containerRef.current
    if (!container) {
      return undefined
    }

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
        depth: false,
        stencil: false,
      })
    } catch {
      // WebGL unavailable — static warm CSS backdrop remains visible with zero errors
      return undefined
    }

    const profile = PRESET_PROFILES[preset] || PRESET_PROFILES.anniversary
    const particleCount = Math.min(profile.particleCount, 88)

    const initialRect = container.getBoundingClientRect()
    let width = Math.max(initialRect.width || window.innerWidth || 1, 1)
    let height = Math.max(initialRect.height || window.innerHeight || 1, 1)
    let rectLeft = initialRect.left
    let rectTop = initialRect.top

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height, false)
    renderer.setClearColor(0x000000, 0)

    const domElement = renderer.domElement
    domElement.style.position = 'absolute'
    domElement.style.inset = '0'
    domElement.style.width = '100%'
    domElement.style.height = '100%'
    domElement.style.display = 'block'
    domElement.style.pointerEvents = 'none'
    container.appendChild(domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 30)
    camera.position.set(0, 0, 8.2)

    const ambientGroup = new THREE.Group()
    scene.add(ambientGroup)

    // 1. Delicate translucent warm silk light ribbon
    const ribbonGeometry = new THREE.PlaneGeometry(16.5, 2.25, 72, 8)
    const ribbonPosAttr = ribbonGeometry.attributes.position
    const ribbonBasePositions = new Float32Array(ribbonPosAttr.array)
    const ribbonTexture = createSilkRibbonTexture(primary, secondary, glow)
    const ribbonMaterial = new THREE.MeshBasicMaterial({
      map: ribbonTexture,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })

    const ribbonMesh = new THREE.Mesh(ribbonGeometry, ribbonMaterial)
    ribbonMesh.position.set(0, profile.ribbonY, -1.65)
    ribbonMesh.rotation.z = profile.ribbonTilt
    ambientGroup.add(ribbonMesh)

    // 2. Warm soft circular bokeh light dust via InstancedMesh (<= 88)
    const bokehGeometry = new THREE.PlaneGeometry(1, 1)
    const bokehTexture = createBokehTexture()
    const bokehMaterial = new THREE.MeshBasicMaterial({
      map: bokehTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

    const bokehMesh = new THREE.InstancedMesh(bokehGeometry, bokehMaterial, particleCount)
    bokehMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    const paletteColors = [
      new THREE.Color(primary),
      new THREE.Color(secondary),
      new THREE.Color(glow),
    ]
    const scratchColor = new THREE.Color()

    const boundX = 7.4
    const boundY = 4.6
    const particles = new Array(particleCount)

    for (let i = 0; i < particleCount; i += 1) {
      const z = -3.6 + Math.random() * 5.2
      const depthFactor = (z + 3.6) / 5.2
      const baseScale = 0.22 + depthFactor * 0.68 + (i % 7 === 0 ? 0.34 : 0)

      particles[i] = {
        x: (Math.random() * 2 - 1) * boundX,
        y: (Math.random() * 2 - 1) * boundY,
        z,
        depthFactor,
        baseScale,
        speedX: (Math.random() - 0.5) * 0.08 + profile.driftX * (0.5 + depthFactor * 0.7),
        speedY: (Math.random() - 0.5) * 0.06 + profile.driftY * (0.45 + depthFactor * 0.7),
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.55 + Math.random() * 0.85,
        swayAmp: 0.14 + Math.random() * 0.24,
      }

      const colorIndex = i % 5 === 0 ? 2 : i % 2 === 0 ? 0 : 1
      scratchColor.copy(paletteColors[colorIndex])
      // Gentle luminance shading by depth so distant bokeh softly recedes
      const shade = 0.65 + depthFactor * 0.35
      scratchColor.multiplyScalar(shade)
      bokehMesh.setColorAt(i, scratchColor)
    }

    if (bokehMesh.instanceColor) {
      bokehMesh.instanceColor.needsUpdate = true
    }
    ambientGroup.add(bokehMesh)

    // Pre-allocated animation state & scratch objects (zero per-frame allocations)
    const dummy = new THREE.Object3D()
    const targetPointer = { x: 0, y: 0 }
    const smoothPointer = { x: 0, y: 0 }
    const pulseOrigin = { x: 0, y: 0 }
    let pulseStrength = 0
    let pulseWave = 0

    let rafId = 0
    let isDisposed = false
    let isContextLost = false
    let elapsed = 0
    let lastTime = performance.now()

    const updateSize = () => {
      if (isDisposed) return
      const rect = container.getBoundingClientRect()
      width = Math.max(rect.width || 1, 1)
      height = Math.max(rect.height || 1, 1)
      rectLeft = rect.left
      rectTop = rect.top
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      renderer.setSize(width, height, false)
    }

    const handlePointerMove = (event) => {
      const nx = ((event.clientX - rectLeft) / width) * 2 - 1
      const ny = -(((event.clientY - rectTop) / height) * 2 - 1)
      targetPointer.x = Math.max(-1.2, Math.min(1.2, nx))
      targetPointer.y = Math.max(-1.2, Math.min(1.2, ny))
    }

    const handlePointerDown = (event) => {
      const nx = ((event.clientX - rectLeft) / width) * 2 - 1
      const ny = -(((event.clientY - rectTop) / height) * 2 - 1)
      targetPointer.x = Math.max(-1.2, Math.min(1.2, nx))
      targetPointer.y = Math.max(-1.2, Math.min(1.2, ny))
      pulseOrigin.x = targetPointer.x * (boundX * 0.65)
      pulseOrigin.y = targetPointer.y * (boundY * 0.65)
      pulseStrength = 1
      pulseWave = 0
    }

    const renderFrame = (now) => {
      if (isDisposed || isContextLost || document.hidden) {
        rafId = 0
        return
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      elapsed += dt

      // Smooth damped pointer parallax (lerp 0.05)
      smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.05
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.05

      // Decay soft tap/click ripple pulse
      if (pulseStrength > 0.002) {
        pulseStrength *= Math.pow(0.18, dt)
        pulseWave += dt * 4.2
      } else {
        pulseStrength = 0
      }

      // Subtle camera & group parallax drift
      ambientGroup.position.x = smoothPointer.x * profile.parallaxStrength * 0.48
      ambientGroup.position.y = smoothPointer.y * profile.parallaxStrength * 0.34
      ambientGroup.rotation.y = smoothPointer.x * 0.06
      ambientGroup.rotation.x = -smoothPointer.y * 0.045

      // Animate delicate silk light ribbon vertices
      const posArr = ribbonPosAttr.array
      for (let i = 0; i < posArr.length; i += 3) {
        const bx = ribbonBasePositions[i]
        const by = ribbonBasePositions[i + 1]
        const bz = ribbonBasePositions[i + 2]

        const primaryWave =
          Math.sin(bx * 0.42 + elapsed * profile.ribbonWaveSpeed) * profile.ribbonAmplitude
        const secondaryWave =
          Math.cos(bx * 0.24 - elapsed * (profile.ribbonWaveSpeed * 0.72) + by * 0.6) *
          (profile.ribbonAmplitude * 0.45)

        let rippleLift = 0
        if (pulseStrength > 0) {
          const distToPulse = Math.abs(bx - pulseOrigin.x)
          rippleLift =
            Math.sin(distToPulse * 1.15 - pulseWave * 2.2) *
            Math.exp(-distToPulse * 0.32) *
            pulseStrength *
            0.28
        }

        posArr[i] = bx
        posArr[i + 1] = by + primaryWave + secondaryWave + rippleLift + smoothPointer.y * 0.22
        posArr[i + 2] = bz + Math.sin(bx * 0.3 + elapsed * 0.35) * 0.42
      }
      ribbonPosAttr.needsUpdate = true
      ribbonMaterial.opacity = 0.24 + Math.sin(elapsed * 0.5) * 0.035 + pulseStrength * 0.07

      // Animate warm circular bokeh instances
      for (let i = 0; i < particleCount; i += 1) {
        const p = particles[i]
        p.x += p.speedX * dt
        p.y += p.speedY * dt

        if (p.x > boundX) p.x = -boundX
        if (p.x < -boundX) p.x = boundX
        if (p.y > boundY) p.y = -boundY
        if (p.y < -boundY) p.y = boundY

        const swayX = Math.sin(elapsed * 0.45 + p.phase) * p.swayAmp
        const swayY = Math.cos(elapsed * 0.38 + p.phase * 1.3) * (p.swayAmp * 0.75)

        let px = p.x + swayX + smoothPointer.x * (0.25 + p.depthFactor * 0.55)
        let py = p.y + swayY + smoothPointer.y * (0.18 + p.depthFactor * 0.42)

        // Soft ripple bloom near tap/click origin
        let pulseBoost = 0
        if (pulseStrength > 0) {
          const dx = px - pulseOrigin.x
          const dy = py - pulseOrigin.y
          const dist = Math.hypot(dx, dy)
          const ring = Math.exp(-Math.pow(dist - pulseWave * 1.15, 2) * 0.38)
          pulseBoost = ring * pulseStrength * 0.35
          if (dist > 0.001) {
            const push = ring * pulseStrength * 0.24
            px += (dx / dist) * push
            py += (dy / dist) * push
          }
        }

        // Smooth edge feathering so wrapping particles never pop
        const edgeX = 1 - Math.min(Math.abs(p.x) / boundX, 1)
        const edgeY = 1 - Math.min(Math.abs(p.y) / boundY, 1)
        const edgeFade = Math.min(1, Math.min(edgeX, edgeY) * 5.5)

        const twinkle = 0.82 + Math.sin(elapsed * p.twinkleSpeed + p.phase) * 0.18
        const finalScale = Math.max(0.001, p.baseScale * (twinkle + pulseBoost) * edgeFade)

        dummy.position.set(px, py, p.z)
        dummy.scale.set(finalScale, finalScale, 1)
        dummy.updateMatrix()
        bokehMesh.setMatrixAt(i, dummy.matrix)
      }
      bokehMesh.instanceMatrix.needsUpdate = true

      renderer.render(scene, camera)
      rafId = window.requestAnimationFrame(renderFrame)
    }

    const startLoop = () => {
      if (isDisposed || isContextLost || document.hidden || rafId) {
        return
      }
      lastTime = performance.now()
      rafId = window.requestAnimationFrame(renderFrame)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      } else {
        startLoop()
      }
    }

    const handleContextLost = (event) => {
      event.preventDefault()
      isContextLost = true
      domElement.style.display = 'none'
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const resizeObserver =
      typeof ResizeObserver === 'function' ? new ResizeObserver(updateSize) : null
    if (resizeObserver) {
      resizeObserver.observe(container)
    } else {
      window.addEventListener('resize', updateSize, { passive: true })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    domElement.addEventListener('webglcontextlost', handleContextLost, false)

    startLoop()

    return () => {
      isDisposed = true

      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }

      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      domElement.removeEventListener('webglcontextlost', handleContextLost, false)

      if (resizeObserver) {
        resizeObserver.disconnect()
      } else {
        window.removeEventListener('resize', updateSize)
      }

      ambientGroup.remove(bokehMesh)
      ambientGroup.remove(ribbonMesh)
      scene.remove(ambientGroup)

      bokehMesh.dispose()
      bokehGeometry.dispose()
      bokehMaterial.dispose()
      bokehTexture.dispose()

      ribbonGeometry.dispose()
      ribbonMaterial.dispose()
      ribbonTexture.dispose()

      renderer.dispose()

      if (domElement.parentNode === container) {
        container.removeChild(domElement)
      }
    }
  }, [active, prefersReducedMotion, primary, secondary, glow, preset])

  const backdropStyle = {
    backgroundImage: [
      `radial-gradient(64% 54% at 20% 22%, ${hexToRgba(primary, active && !prefersReducedMotion ? 0.16 : 0.22)} 0%, transparent 72%)`,
      `radial-gradient(58% 52% at 82% 76%, ${hexToRgba(secondary, active && !prefersReducedMotion ? 0.14 : 0.2)} 0%, transparent 74%)`,
      `radial-gradient(46% 40% at 50% 45%, ${hexToRgba(glow, 0.08)} 0%, transparent 70%)`,
    ].join(', '),
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
      style={backdropStyle}
    />
  )
}
