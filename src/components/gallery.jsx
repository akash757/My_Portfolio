import { useState, useRef } from 'react'
import { useScrollProgress, stepProgress } from '../hooks/useScrollProgress'

const PROJECT_DETAILS = [
  {
    title: 'AversA — AI Scope Intelligence & Project Delivery Platform',
    category: 'AI & GenAI',
    scope: 'Personal',
    image: 'img/portfolio/aversa-banner.jpg',
    url: 'https://aversa.in/',
    description:
      'AI-powered Scope Intelligence & Project Delivery Platform turning client calls and documents into agreed scope, estimates, and controlled delivery across a 3-phase workspace (Discovery, Scope & Estimate, Agreement & Client Alignment) with Scope Guardian, Change Requests, Client Portal, and grounded AversA Chat.',
    tags: [
      'Next.js 16',
      'React 19',
      'FastAPI',
      'LangGraph',
      'Gemini AI',
      'Prisma',
      'PostgreSQL',
    ],
  },
  {
    title: 'Customer Warranty Checker',
    category: 'Web Platforms',
    scope: 'Personal',
    image: 'img/portfolio/warranty-checker.svg',
    description:
      'Personal web application enabling customers to verify product warranty status, coverage dates, and claim eligibility using serial numbers or purchase details.',
    tags: ['React.js', 'Node.js', 'REST APIs', 'Warranty Lookup'],
  },
  {
    title: 'Web3 & Global Remittance',
    category: 'Web3',
    scope: 'Company Work',
    image: 'img/portfolio/web3-remittance.svg',
    description:
      'Built a decentralized payment processing platform enabling secure, scalable, and 24/7 international transactions.',
    tags: ['Web3', 'Metamask', 'Node.js', 'React'],
  },
  {
    title: 'Restaurant Booking & Deal Management',
    category: 'Web Platforms',
    scope: 'Company Work',
    image: 'img/portfolio/restaurant-booking.svg',
    description:
      'Developed a multi-role system for table reservations, merchant deal creation, and subscription-based revenue management.',
    tags: ['Node.js', 'Stripe', 'PostgreSQL', 'React'],
  },
  {
    title: 'Real Estate & Data Processing',
    category: 'Web Platforms',
    scope: 'Company Work',
    image: 'img/portfolio/real-estate-data.svg',
    description:
      'Enhanced a property management platform and extracted complex regulatory data from large Excel datasets.',
    tags: ['Python', 'Node.js', 'Data Pipelines', 'AWS'],
  },
  {
    title: 'Jewelry E-commerce',
    category: 'E-Commerce',
    scope: 'Company Work',
    image: 'img/portfolio/jewelry-ecommerce.svg',
    description:
      'Created a role-based e-commerce platform for customized jewelry with secure online payments.',
    tags: ['MERN', 'Stripe', 'Redis', 'REST APIs'],
  },
  {
    title: 'Diamond E-commerce & Data Sync',
    category: 'E-Commerce',
    scope: 'Company Work',
    image: 'img/portfolio/diamond-ecommerce.svg',
    description:
      'Built a diamond marketplace integrating global vendor data with automated synchronization and payments.',
    tags: ['Elasticsearch', 'Redis', 'Microservices', 'Node.js'],
  },
  {
    title: 'AI Chatbot',
    category: 'AI & GenAI',
    scope: 'Company Work',
    image: 'img/portfolio/ai-chatbot.svg',
    description:
      'Developed an AI-powered chatbot using LLMs, RAG, hybrid search, and reranking for interactive user communication.',
    tags: ['OpenAI', 'RAG', 'Hybrid Search', 'LangChain'],
  },
  {
    title: 'Survey Management & Analytics',
    category: 'Web Platforms',
    scope: 'Company Work',
    image: 'img/portfolio/survey-analytics.svg',
    description:
      'Built a scalable survey creation and tracking system with asynchronous message processing via AWS SNS & SQS.',
    tags: ['Node.js', 'AWS SNS', 'AWS SQS', 'Analytics'],
  },
  {
    title: 'Telecom Biometric Validation',
    category: 'Web Platforms',
    scope: 'Company Work',
    image: 'img/portfolio/telecom-biometric.svg',
    description:
      'Developed and led a microservices-based biometric identity verification system for a telecom provider.',
    tags: ['Microservices', 'FastAPI', 'Spring Boot', 'Security'],
  },
  {
    title: 'Healthcare AI & Real-Time Nutrition Monitoring',
    category: 'AI & GenAI',
    scope: 'Company Work',
    image: 'img/portfolio/healthcare-ai.svg',
    description:
      'AI-powered healthcare platform integrated with CGM devices and wearables to deliver personalized nutrition and health insights.',
    tags: ['LangGraph', 'MCP', 'RAG', 'LangSmith'],
  },
  {
    title: 'Fantasy E-Gaming & Live Contests',
    category: 'Web Platforms',
    scope: 'Company Work',
    image: 'img/portfolio/fantasy-egaming.svg',
    description:
      'Real-time fantasy e-gaming platform integrating third-party live match and player data feeds, enabling users to build teams, enter paid contests, and track live leaderboards and wallet transactions.',
    tags: ['Node.js', 'React.js', '3rd-Party Game API', 'Payments', 'Real-Time'],
  },
]

const CATEGORIES = ['All', 'Personal', 'AI & GenAI', 'Web Platforms', 'E-Commerce', 'Web3']

const ScopeBadge = ({ scope }) => {
  const isPersonal = scope === 'Personal'
  return (
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10.5px',
        fontWeight: 600,
        padding: '3px 9px',
        borderRadius: '999px',
        background: isPersonal
          ? 'rgba(16, 185, 129, 0.16)'
          : 'rgba(148, 163, 184, 0.14)',
        color: isPersonal ? '#34d399' : '#cbd5e1',
        border: isPersonal
          ? '1px solid rgba(16, 185, 129, 0.4)'
          : '1px solid rgba(148, 163, 184, 0.25)',
      }}
    >
      {scope}
    </span>
  )
}

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const sectionRef = useRef(null)
  const progress = useScrollProgress(sectionRef, 0.48)
  const headerP = stepProgress(progress, 0, 0.25)

  const filtered =
    activeCategory === 'All'
      ? PROJECT_DETAILS
      : activeCategory === 'Personal'
      ? PROJECT_DETAILS.filter((p) => p.scope === 'Personal')
      : PROJECT_DETAILS.filter((p) => p.category === activeCategory)

  return (
    <section id='portfolio' ref={sectionRef} className='ai-section'>
      <div className='container'>
        <div
          className='ai-section-header'
          style={{
            opacity: headerP,
            transform: `translateY(${(1 - headerP) * 32}px) scale(${0.96 + headerP * 0.04})`,
          }}
        >
          <span className='ai-section-tag'>{'// Selected Work'}</span>
          <h2 className='ai-section-title'>Shipped Projects</h2>
          <p className='ai-section-subtitle'>
            Filter by domain or click any project card to launch or inspect details.
          </p>
        </div>

        <div
          className='ai-filter-bar'
          style={{
            opacity: headerP,
            transform: `translateY(${(1 - headerP) * 20}px)`,
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type='button'
              onClick={() => setActiveCategory(cat)}
              className={`ai-pill-btn ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className='ai-projects-grid'>
          {filtered.map((project, idx) => {
            const cardP = stepProgress(progress, 0.04 + (idx % 3) * 0.05, 0.3)
            const cardContent = (
              <>
                <img
                  src={project.image}
                  alt={project.title}
                  className='ai-project-img'
                />
                <div className='ai-project-body'>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '8px',
                    }}
                  >
                    <ScopeBadge scope={project.scope} />
                    {project.url ? (
                      <span
                        style={{
                          fontSize: '11.5px',
                          color: '#22d3ee',
                          fontWeight: 600,
                        }}
                      >
                        <i className='fa fa-external-link'></i> aversa.in
                      </span>
                    ) : (
                      <span
                        className='ai-section-tag'
                        style={{ fontSize: '10.5px', marginBottom: 0 }}
                      >
                        {project.category}
                      </span>
                    )}
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '18px' }}>
                    {project.title}
                  </h3>
                  <p
                    style={{
                      color: '#94a3b8',
                      fontSize: '13.5px',
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {project.description}
                  </p>
                  <div className='ai-project-tags'>
                    {project.tags.map((tag) => (
                      <span key={tag} className='ai-tag'>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )

            return project.url ? (
              <a
                key={project.title}
                href={project.url}
                target='_blank'
                rel='noopener noreferrer'
                className='ai-project-card'
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  opacity: cardP,
                  transform: `translateY(${(1 - cardP) * 42}px) scale(${0.93 + cardP * 0.07})`,
                }}
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={project.title}
                className='ai-project-card'
                style={{
                  opacity: cardP,
                  transform: `translateY(${(1 - cardP) * 42}px) scale(${0.93 + cardP * 0.07})`,
                }}
                onClick={() => setSelectedProject(project)}
              >
                {cardContent}
              </div>
            )
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          className='ai-modal-backdrop'
          onClick={() => setSelectedProject(null)}
        >
          <div
            className='ai-modal-box'
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              style={{ width: '100%', maxHeight: '240px', objectFit: 'cover' }}
            />
            <div style={{ padding: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <ScopeBadge scope={selectedProject.scope} />
                  <span className='ai-section-tag' style={{ margin: 0 }}>
                    {selectedProject.category}
                  </span>
                </div>
                <button
                  type='button'
                  onClick={() => setSelectedProject(null)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#94a3b8',
                    fontSize: '24px',
                    cursor: 'pointer',
                  }}
                >
                  ×
                </button>
              </div>
              <h3 style={{ margin: '0 0 10px', fontSize: '22px' }}>
                {selectedProject.title}
              </h3>
              <p style={{ color: '#cbd5e1', lineHeight: 1.7, fontSize: '15px' }}>
                {selectedProject.description}
              </p>
              <div className='ai-project-tags'>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className='ai-tag'>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
