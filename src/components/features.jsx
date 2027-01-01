import { useRef } from 'react'
import { useStickyProgress, stepProgress } from '../hooks/useScrollProgress'

export const Features = (props) => {
  const sectionRef = useRef(null)
  const progress = useStickyProgress(sectionRef)
  const headerP = stepProgress(progress, 0, 0.32)

  return (
    <section
      id='features'
      ref={sectionRef}
      className='ai-section ai-section-alt ai-sticky-stage'
    >
      <div className='ai-sticky-inner'>
        <div className='container'>
          <div
            className='ai-section-header'
            style={{
              opacity: headerP,
              transform: `translateY(${(1 - headerP) * 32}px) scale(${0.96 + headerP * 0.04})`,
            }}
          >
            <span className='ai-section-tag'>{'// Core Pillars'}</span>
            <h2 className='ai-section-title'>Engineering Focus</h2>
            <p className='ai-section-subtitle'>
              Combining full-stack architecture with production-grade Generative AI,
              MCP orchestration, and cloud scalability.
            </p>
          </div>
          <div className='ai-features-grid'>
            {props.data
              ? props.data.map((d, i) => {
                  const p = stepProgress(progress, 0.14 + i * 0.14, 0.38)
                  return (
                    <div
                      key={`${d.title}-${i}`}
                      className='ai-card'
                      style={{
                        opacity: p,
                        transform: `translateY(${(1 - p) * 56}px) scale(${0.9 + p * 0.1})`,
                      }}
                    >
                      <div className='ai-icon-box'>
                        <i className={d.icon}></i>
                      </div>
                      <h3 style={{ fontSize: '18px', marginBottom: '10px', marginTop: 0 }}>
                        {d.title}
                      </h3>
                      <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
                        {d.text}
                      </p>
                    </div>
                  )
                })
              : 'Loading...'}
          </div>
        </div>
      </div>
    </section>
  )
}
