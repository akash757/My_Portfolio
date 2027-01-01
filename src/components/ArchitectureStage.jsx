import { useEffect, useRef, useState } from 'react'

export const ArchitectureStage = () => {
  const stageRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let rafId = null

    const update = () => {
      const el = stageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) {
        setProgress(1)
        return
      }
      const raw = -rect.top / scrollable
      setProgress(Math.min(1, Math.max(0, raw)))
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Smooth Apple-style split factor (0 = closed core, 1 = fully opened layers)
  const split = Math.min(1, Math.max(0, progress / 0.55))
  const calloutOpacity = Math.min(1, Math.max(0, (progress - 0.15) / 0.32))
  const titleScale = 1 - split * 0.08

  return (
    <section id='architecture' ref={stageRef} className='ai-apple-stage'>
      <div className='ai-apple-sticky'>
        <div className='container'>
          <div
            className='ai-apple-header'
            style={{
              transform: `scale(${titleScale})`,
            }}
          >
            <span className='ai-section-tag'>{'// Scroll to Inspect'}</span>
            <h2 className='ai-apple-title'>
              The <span className='ai-gradient-text'>architecture</span> of AI.
            </h2>
            <p className='ai-apple-sub'>
              Keep scrolling to open the stack — from interface to MCP orchestration
              and vector intelligence.
            </p>
          </div>

          <div className='ai-exploded-stage'>
            {/* Left Callouts */}
            <div
              className='ai-callout ai-callout-left'
              style={{
                opacity: calloutOpacity,
                transform: `translateX(${(1 - calloutOpacity) * -36}px)`,
              }}
            >
              <div className='ai-callout-box'>
                <span className='ai-callout-label'>01 / EXPERIENCE LAYER</span>
                <h4>Reactive Interfaces</h4>
                <p>Next.js 15/16, React 19, TypeScript &amp; streaming UI.</p>
              </div>
              <div className='ai-callout-box'>
                <span className='ai-callout-label'>03 / INTELLIGENCE CORE</span>
                <h4>RAG, Memory &amp; Guardrails</h4>
                <p>LangGraph, pgvector hybrid search &amp; LangSmith tracing.</p>
              </div>
            </div>

            {/* Exploding 3-Layer Stack */}
            <div className='ai-stack-viewport'>
              <div
                className='ai-stack-beam'
                style={{
                  opacity: split * 0.9,
                  height: `${80 + split * 210}px`,
                }}
              />

              {/* Top Layer */}
              <div
                className='ai-stack-layer ai-layer-top'
                style={{
                  transform: `translateY(${split * -115}px) scale(${1 + split * 0.04}) rotateX(${24 - split * 10}deg)`,
                }}
              >
                <div className='ai-layer-badge'>FRONTEND &amp; PORTALS</div>
                <div className='ai-layer-title'>Next.js • React • TypeScript</div>
              </div>

              {/* Middle Layer */}
              <div
                className='ai-stack-layer ai-layer-mid'
                style={{
                  transform: `translateY(0px) scale(${1 + split * 0.06}) rotateX(${24 - split * 12}deg)`,
                  boxShadow: `0 0 ${20 + split * 35}px rgba(34, 211, 238, ${0.18 + split * 0.25})`,
                }}
              >
                <div className='ai-layer-badge'>ORCHESTRATION &amp; MCP</div>
                <div className='ai-layer-title'>FastAPI • Node.js • Tool Calling</div>
              </div>

              {/* Bottom Layer */}
              <div
                className='ai-stack-layer ai-layer-bot'
                style={{
                  transform: `translateY(${split * 115}px) scale(${1 + split * 0.04}) rotateX(${24 - split * 10}deg)`,
                }}
              >
                <div className='ai-layer-badge'>AI ENGINE &amp; VECTORS</div>
                <div className='ai-layer-title'>LangGraph • pgvector • Redis</div>
              </div>
            </div>

            {/* Right Callout */}
            <div
              className='ai-callout ai-callout-right'
              style={{
                opacity: calloutOpacity,
                transform: `translateX(${(1 - calloutOpacity) * 36}px)`,
              }}
            >
              <div className='ai-callout-box'>
                <span className='ai-callout-label'>02 / ORCHESTRATION</span>
                <h4>MCP &amp; Microservices</h4>
                <p>
                  Fastify, FastAPI &amp; Spring Boot connecting LLMs to live
                  tools, AWS SNS/SQS &amp; databases.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
