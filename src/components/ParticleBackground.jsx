import { useEffect, useRef } from 'react'

export default function ParticleBackground({ scrollY }) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const particlesRef = useRef([])
  const linesRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight

    const PARTICLE_COUNT = Math.min(80, Math.floor(width * height / 15000))
    
    // Create particles
    const particles = []
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        color: Math.random() > 0.5 ? '#00d4ff' : '#8b5cf6',
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02,
      })
    }
    particlesRef.current = particles

    // Floating orbs
    const orbs = []
    for (let i = 0; i < 5; i++) {
      orbs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        radius: 60 + Math.random() * 80,
        opacity: 0.03 + Math.random() * 0.03,
        color: Math.random() > 0.5 ? '#00d4ff' : '#8b5cf6',
        phase: Math.random() * Math.PI * 2,
      })
    }

    const handleMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener('mousemove', handleMouse)
    window.addEventListener('resize', handleResize)

    let frame = 0

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      frame++

      const scrollFactor = scrollY * 0.0001

      // Draw orbs
      orbs.forEach(orb => {
        orb.x += orb.vx
        orb.y += orb.vy
        orb.phase += 0.005

        if (orb.x < -orb.radius) orb.x = width + orb.radius
        if (orb.x > width + orb.radius) orb.x = -orb.radius
        if (orb.y < -orb.radius) orb.y = height + orb.radius
        if (orb.y > height + orb.radius) orb.y = -orb.radius

        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius)
        gradient.addColorStop(0, orb.color + Math.round((orb.opacity + Math.sin(orb.phase) * 0.01) * 255).toString(16).padStart(2, '0'))
        gradient.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })

      // Update & draw particles
      particles.forEach((p, i) => {
        p.pulse += p.pulseSpeed
        p.x += p.vx
        p.y += p.vy + scrollFactor * 0.5

        // Mouse interaction
        const dx = mouseRef.current.x - p.x
        const dy = mouseRef.current.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          p.x -= dx * 0.003
          p.y -= dy * 0.003
        }

        // Wrap
        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        const pulsedOpacity = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse))
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color + Math.round(pulsedOpacity * 255).toString(16).padStart(2, '0')
        ctx.fill()

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx2 = p.x - p2.x
          const dy2 = p.y - p2.y
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2)
          if (dist2 < 100) {
            const lineOpacity = (1 - dist2 / 100) * 0.15
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(0,212,255,${lineOpacity})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      // Draw grid nodes at intersections (subtle)
      if (frame % 2 === 0) {
        const gridSize = 80
        for (let gx = 0; gx < width; gx += gridSize) {
          for (let gy = 0; gy < height; gy += gridSize) {
            const dx = mouseRef.current.x - gx
            const dy = mouseRef.current.y - gy
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 200) {
              const nodeOpacity = (1 - dist / 200) * 0.3
              ctx.beginPath()
              ctx.arc(gx, gy, 1.5, 0, Math.PI * 2)
              ctx.fillStyle = `rgba(0,212,255,${nodeOpacity})`
              ctx.fill()
            }
          }
        }
      }

      animRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('mousemove', handleMouse)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  )
}
