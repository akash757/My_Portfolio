import { useRef } from 'react'
import { useStickyProgress, stepProgress } from '../hooks/useScrollProgress'

export const Services = (props) => {
  const sectionRef = useRef(null)
  const progress = useStickyProgress(sectionRef)
  const headerP = stepProgress(progress, 0, 0.3)

  return (
    <section
      id='services'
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
            <span className='ai-section-tag'>{'// Capabilities'}</span>
            <h2 className='ai-section-title'>What I Build</h2>
            <p className='ai-section-subtitle'>
              From LLM agent workflows and MCP integrations to distributed
              microservices and responsive frontends.
            </p>
          </div>
          <div className='ai-services-grid'>
            {props.data
              ? props.data.map((d, i) => {
                  const p = stepProgress(progress, 0.1 + i * 0.09, 0.36)
                  return (
                    <div
                      key={`${d.name}-${i}`}
                      className='ai-card'
                      style={{
                        opacity: p,
                        transform: `translateY(${(1 - p) * 52}px) scale(${0.91 + p * 0.09})`,
                      }}
                    >
                      <div className='ai-icon-box'>
                        <i className={d.icon}></i>
                      </div>
                      <h3 style={{ fontSize: '19px', marginBottom: '10px', marginTop: 0 }}>
                        {d.name}
                      </h3>
                      <p style={{ color: '#94a3b8', fontSize: '14.5px', lineHeight: 1.65, margin: 0 }}>
                        {d.text}
                      </p>
                    </div>
                  )
                })
              : 'loading'}
          </div>
        </div>
      </div>
    </section>
  )
}
