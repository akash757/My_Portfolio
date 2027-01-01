import { useState, useRef } from 'react'
import { useStickyProgress, stepProgress } from '../hooks/useScrollProgress'

const EXPERIENCE = [
  {
    company: 'Reyna Solutions',
    role: 'Team Lead — Full Stack & Gen AI',
    period: '05/2024 – Present',
    badge: 'Team Lead',
    bullets: [
      'Team Lead owning HLD, LLD, System Design, AI engineering, client communication, and team mentoring/task delegation.',
      'Led an AI-powered health & wellness app integrated with CGM devices and wearables for personalized insights.',
      'Built RAG, STM, LTM, LangChain, and LangGraph workflows with MCP servers, tool/function calling, and AI orchestration.',
      'Used LangSmith for LLM tracing, debugging, evaluation, and AI guardrails to improve safety and reliability.',
      'Built an AI dental assistance app using Speech-to-Text (STT) and LangGraph to auto-populate dental forms and charts.',
      'Architected microservices with Node.js (Fastify), Python (FastAPI), Java Spring Boot, AWS SNS, and AWS SQS.',
    ],
  },
  {
    company: 'Webbrains Technologies',
    role: 'Full Stack Developer / Gen AI Developer',
    period: '02/2023 – 05/2024',
    badge: 'Team of the Year Award',
    bullets: [
      'Built an AI-powered e-commerce chatbot using LLMs and RAG with hybrid search and reranking.',
      'Developed and maintained high-performance MERN stack web applications.',
      'Created serverless applications on AWS and migrated services from AWS to GCP.',
      'Worked on Web3 projects and built Python data-scraping pipelines.',
    ],
  },
  {
    company: 'Codemastr apps',
    role: 'Full Stack Developer',
    period: '08/2021 – 02/2023',
    badge: 'Promoted as Lead',
    bullets: [
      'Served as Lead Full Stack Developer for a large-scale e-commerce platform handling high product volumes.',
      'Built microservices architectures and collaborated cross-functionally for robust product delivery.',
      'Implemented Elasticsearch for fast indexing/search and Redis caching for high responsiveness.',
    ],
  },
]

const SKILL_CATEGORIES = [
  'All',
  'Architecture & Leadership',
  'Gen AI & LLMs',
  'Vector & Search',
  'Backend',
  'Frontend',
  'Cloud & DevOps',
  'Security & Observability',
]

const SKILLS = [
  { name: 'HLD (High-Level Design)', cat: 'Architecture & Leadership' },
  { name: 'LLD (Low-Level Design)', cat: 'Architecture & Leadership' },
  { name: 'System Design', cat: 'Architecture & Leadership' },
  { name: 'Client Communication', cat: 'Architecture & Leadership' },
  { name: 'Team Leadership & Mentoring', cat: 'Architecture & Leadership' },
  { name: 'OpenAI API', cat: 'Gen AI & LLMs' },
  { name: 'LangChain', cat: 'Gen AI & LLMs' },
  { name: 'LangGraph', cat: 'Gen AI & LLMs' },
  { name: 'MCP Servers', cat: 'Gen AI & LLMs' },
  { name: 'RAG & Embeddings', cat: 'Gen AI & LLMs' },
  { name: 'AI Agents & Guardrails', cat: 'Gen AI & LLMs' },
  { name: 'Tool/Function Calling', cat: 'Gen AI & LLMs' },
  { name: 'Speech-to-Text (STT)', cat: 'Gen AI & LLMs' },
  { name: 'pgvector', cat: 'Vector & Search' },
  { name: 'Elasticsearch', cat: 'Vector & Search' },
  { name: 'Hybrid Search & Reranking', cat: 'Vector & Search' },
  { name: 'Semantic Search', cat: 'Vector & Search' },
  { name: 'Node.js (Fastify / Express)', cat: 'Backend' },
  { name: 'Python (FastAPI)', cat: 'Backend' },
  { name: 'Java Spring Boot', cat: 'Backend' },
  { name: 'PostgreSQL & Prisma ORM', cat: 'Backend' },
  { name: 'Redis & Bull Queues', cat: 'Backend' },
  { name: 'MongoDB & MySQL', cat: 'Backend' },
  { name: 'Socket.IO & GraphQL', cat: 'Backend' },
  { name: 'React.js & Redux', cat: 'Frontend' },
  { name: 'Next.js 15', cat: 'Frontend' },
  { name: 'TypeScript', cat: 'Frontend' },
  { name: 'React Hook Form & Chart.js', cat: 'Frontend' },
  { name: 'AWS (S3, SNS, SQS, Serverless)', cat: 'Cloud & DevOps' },
  { name: 'GCP', cat: 'Cloud & DevOps' },
  { name: 'Docker & Docker Compose', cat: 'Cloud & DevOps' },
  { name: 'Stripe & Twilio', cat: 'Cloud & DevOps' },
  { name: 'LangSmith', cat: 'Security & Observability' },
  { name: 'Sentry & Swagger/OpenAPI', cat: 'Security & Observability' },
  { name: 'JWT & API Security', cat: 'Security & Observability' },
  { name: 'Git & pnpm', cat: 'Cloud & DevOps' },
]

export const ExperienceSkills = () => {
  const [activeExp, setActiveExp] = useState(0)
  const [activeSkillCat, setActiveSkillCat] = useState('All')
  const expRef = useRef(null)
  const skillsRef = useRef(null)
  const expP = useStickyProgress(expRef)
  const skillsP = useStickyProgress(skillsRef)
  const expLeftP = stepProgress(expP, 0.12, 0.45)
  const expRightP = stepProgress(expP, 0.24, 0.45)
  const skillsHeaderP = stepProgress(skillsP, 0.02, 0.35)
  const skillsGridP = stepProgress(skillsP, 0.16, 0.48)

  const filteredSkills =
    activeSkillCat === 'All'
      ? SKILLS
      : SKILLS.filter((s) => s.cat === activeSkillCat)

  const currentExp = EXPERIENCE[activeExp]

  return (
    <>
      <section id='experience' ref={expRef} className='ai-section ai-section-alt ai-sticky-stage'>
        <div className='ai-sticky-inner'>
          <div className='container'>
          <div
            className='ai-section-header'
            style={{
              opacity: stepProgress(expP, 0.02, 0.42),
              transform: `translateY(${(1 - stepProgress(expP, 0.02, 0.42)) * 30}px)`,
            }}
          >
            <span className='ai-section-tag'>{'// Career Timeline'}</span>
            <h2 className='ai-section-title'>Professional Experience</h2>
            <p className='ai-section-subtitle'>
              Select a role to inspect architecture ownership, AI engineering,
              and shipped systems.
            </p>
          </div>

          <div className='ai-exp-layout'>
            <div
              style={{
                opacity: expLeftP,
                transform: `translateX(${(1 - expLeftP) * -40}px)`,
              }}
            >
              {EXPERIENCE.map((exp, idx) => (
                <button
                  key={exp.company}
                  type='button'
                  onClick={() => setActiveExp(idx)}
                  className={`ai-exp-tab ${activeExp === idx ? 'active' : ''}`}
                >
                  <div className='ai-exp-company'>{exp.company}</div>
                  <div className='ai-exp-period'>{exp.period}</div>
                </button>
              ))}

              <div className='ai-card' style={{ marginTop: '16px', padding: '18px' }}>
                <span className='ai-section-tag' style={{ marginBottom: '6px' }}>
                  Education
                </span>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>
                  BE (Computer Engineering)
                </div>
                <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '4px' }}>
                  Vadodara Institute Of Engineering • 2018 – 2022
                </div>
              </div>
            </div>

            <div
              className='ai-card'
              style={{
                opacity: expRightP,
                transform: `translateX(${(1 - expRightP) * 40}px) scale(${0.95 + expRightP * 0.05})`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: '22px' }}>{currentExp.role}</h3>
                  <div style={{ color: '#22d3ee', marginTop: '4px', fontWeight: 500 }}>
                    {currentExp.company} • {currentExp.period}
                  </div>
                </div>
                <span className='ai-tag'>{currentExp.badge}</span>
              </div>

              <ul className='ai-exp-bullets'>
                {currentExp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        </div>
      </section>

      <section id='skills' ref={skillsRef} className='ai-section ai-sticky-stage'>
        <div className='ai-sticky-inner'>
          <div className='container'>
          <div
            className='ai-section-header'
            style={{
              opacity: skillsHeaderP,
              transform: `translateY(${(1 - skillsHeaderP) * 30}px)`,
            }}
          >
            <span className='ai-section-tag'>{'// Interactive Stack'}</span>
            <h2 className='ai-section-title'>Tech Stack &amp; AI Capabilities</h2>
            <p className='ai-section-subtitle'>
              Filter by domain to explore the frameworks, vector databases, and
              cloud tools I build with.
            </p>
          </div>

          <div
            className='ai-filter-bar'
            style={{
              opacity: skillsGridP,
              transform: `translateY(${(1 - skillsGridP) * 20}px)`,
            }}
          >
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type='button'
                onClick={() => setActiveSkillCat(cat)}
                className={`ai-pill-btn ${activeSkillCat === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            className='ai-skills-grid'
            style={{
              opacity: skillsGridP,
              transform: `scale(${0.92 + skillsGridP * 0.08}) translateY(${(1 - skillsGridP) * 28}px)`,
            }}
          >
            {filteredSkills.map((skill) => (
              <div key={skill.name} className='ai-skill-chip'>
                <span>{skill.name}</span>
                <span className='ai-skill-cat'>{skill.cat.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>
    </>
  )
}
