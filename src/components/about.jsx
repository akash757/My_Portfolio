import { useRef } from 'react'
import { useStickyProgress, stepProgress } from '../hooks/useScrollProgress'

export const About = (props) => {
  const sectionRef = useRef(null)
  const progress = useStickyProgress(sectionRef)
  const leftP = stepProgress(progress, 0.08, 0.48)
  const rightP = stepProgress(progress, 0.22, 0.48)

  return (
    <section id='about' ref={sectionRef} className='ai-section ai-sticky-stage'>
      <div className='ai-sticky-inner'>
        <div className='container'>
          <div className='row' style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
            <div
              className='col-xs-12 col-md-5'
              style={{
                marginBottom: '32px',
                opacity: leftP,
                transform: `translateX(${(1 - leftP) * -56}px) scale(${0.88 + leftP * 0.12})`,
              }}
            >
              <div className='ai-avatar-wrap'>
                <img src='img/about.jpg' alt='Akash Kushwaha' />
              </div>
            </div>
            <div
              className='col-xs-12 col-md-7'
              style={{
                opacity: rightP,
                transform: `translateX(${(1 - rightP) * 56}px) translateY(${(1 - rightP) * 24}px)`,
              }}
            >
              <span className='ai-section-tag'>{'// About Me'}</span>
              <h2 className='ai-section-title' style={{ textAlign: 'left' }}>
                Architecting Scalable Web &amp; AI Solutions
              </h2>
              <p
                style={{
                  fontSize: '16.5px',
                  lineHeight: 1.8,
                  color: '#cbd5e1',
                  marginBottom: '24px',
                }}
              >
                {props.data ? props.data.paragraph : 'loading...'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href='/Akash_Kushwaha_Resume.pdf'
                  download='Akash_Kushwaha_Resume.pdf'
                  className='btn-ai-primary'
                >
                  <i className='fa fa-download'></i> Download Resume
                </a>
                <a href='#contact' className='btn-ai-secondary page-scroll'>
                  <i className='fa fa-envelope-o'></i> Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
