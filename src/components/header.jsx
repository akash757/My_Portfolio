import { useEffect, useRef, useState } from 'react'

const ROLES = [
  'Team Lead — Full Stack & AI',
  'Gen AI & LLM Engineer',
  'MCP & AI Agent Architect',
  'Microservices & Cloud Builder',
]

export const Header = ({ data, onOpenAi }) => {
  const canvasRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    const speed = isDeleting ? 40 : 75

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === current) {
        setTimeout(() => setIsDeleting(true), 1400)
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
      } else {
        setTypedText(
          isDeleting
            ? current.substring(0, typedText.length - 1)
            : current.substring(0, typedText.length + 1)
        )
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, roleIndex])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    const mouse = { x: null, y: null }

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = 65
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      r: Math.random() * 2 + 1.2,
    }))

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        if (mouse.x !== null) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.hypot(dx, dy)
          if (dist < 140) {
            p.x -= dx * 0.012
            p.y -= dy * 0.012
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(34, 211, 238, 0.75)'
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < 130) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - dist / 130) * 0.35})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }

        if (mouse.x !== null) {
          const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y)
          if (mDist < 160) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mDist / 160) * 0.45})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <header id='header' className='ai-hero'>
      <canvas ref={canvasRef} className='ai-hero-canvas' />
      <div className='container'>
        <div className='ai-hero-content'>
          <div className='ai-status-pill'>
            <span className='ai-pulse'></span>
            <span>Team Lead • Full Stack &amp; Gen AI • Vadodara, IN</span>
          </div>

          <h1 className='ai-hero-title'>
            Building Intelligent{' '}
            <span className='ai-gradient-text'>AI &amp; Web Systems</span>
          </h1>

          <div className='ai-typing-line'>
            &gt; {typedText}
            <span className='ai-cursor' />
          </div>

          <p className='ai-hero-desc'>
            {data
              ? data.paragraph
              : 'Software Engineer with 5 years of experience designing, developing, and delivering scalable web applications, Generative AI, MCP servers, and AI guardrails.'}
          </p>

          <div className='ai-cta-group'>
            <button type='button' onClick={onOpenAi} className='btn-ai-primary'>
              <i className='fa fa-magic'></i> Ask Akash AI
            </button>
            <a href='#portfolio' className='btn-ai-secondary page-scroll'>
              <i className='fa fa-code'></i> Explore Projects
            </a>
            <a
              href='/Akash_Kushwaha_Resume.pdf'
              download='Akash_Kushwaha_Resume.pdf'
              className='btn-ai-secondary'
            >
              <i className='fa fa-download'></i> Download Resume
            </a>
          </div>

          <div className='ai-metrics-row'>
            <div className='ai-metric-card'>
              <div className='ai-metric-value'>5+ Yrs</div>
              <div className='ai-metric-label'>Engineering Experience</div>
            </div>
            <div className='ai-metric-card'>
              <div className='ai-metric-value'>9+</div>
              <div className='ai-metric-label'>Production Systems</div>
            </div>
            <div className='ai-metric-card'>
              <div className='ai-metric-value'>GenAI + MCP</div>
              <div className='ai-metric-label'>Agents &amp; Guardrails</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
