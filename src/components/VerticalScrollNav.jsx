import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'header', label: 'Intro' },
  { id: 'architecture', label: 'AI Stack' },
  { id: 'features', label: 'Focus' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Capabilities' },
  { id: 'portfolio', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const VerticalScrollNav = ({ scrollProgress }) => {
  const [activeId, setActiveId] = useState('header')

  useEffect(() => {
    const onScroll = () => {
      const midpoint = window.innerHeight * 0.42
      let current = SECTIONS[0].id

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= midpoint) {
          current = sec.id
        }
      }
      setActiveId(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <aside className='ai-vertical-nav' aria-label='Section progress'>
      <div className='ai-vertical-track'>
        <div
          className='ai-vertical-fill'
          style={{ height: `${scrollProgress}%` }}
        />
      </div>
      <ul className='ai-vertical-dots'>
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id
          return (
            <li key={sec.id}>
              <button
                type='button'
                onClick={() => scrollTo(sec.id)}
                className={`ai-vertical-dot ${isActive ? 'active' : ''}`}
                aria-label={`Jump to ${sec.label}`}
              >
                <span className='ai-vertical-tooltip'>{sec.label}</span>
                <span className='ai-dot-core' />
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
