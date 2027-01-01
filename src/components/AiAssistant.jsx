import { useState, useRef, useEffect } from 'react'

const SUGGESTED_PROMPTS = [
  'Gen AI & MCP work?',
  'Reyna Solutions role?',
  'Backend & Cloud stack?',
  'How to contact Akash?',
]

const getAiReply = (query) => {
  const q = query.toLowerCase()
  if (q.includes('mcp') || q.includes('gen ai') || q.includes('ai') || q.includes('llm') || q.includes('rag')) {
    return 'Akash specializes in Generative AI using OpenAI API, LangChain, LangGraph, RAG, STM/LTM memory, pgvector, hybrid search & reranking, MCP servers, tool/function calling, Speech-to-Text (STT), and LangSmith evaluation & AI guardrails.'
  }
  if (q.includes('reyna') || q.includes('experience') || q.includes('work') || q.includes('company') || q.includes('lead') || q.includes('hld') || q.includes('lld') || q.includes('system design')) {
    return 'Akash has 5 years of experience: currently Team Lead (Full Stack & Gen AI) at Reyna Solutions (05/2024–Present), owning HLD, LLD, System Design, client communication, and team management. Previously he worked at Webbrains Technologies (02/2023–05/2024, Team of the Year award) and Codemastr apps (08/2021–02/2023).'
  }
  if (q.includes('backend') || q.includes('cloud') || q.includes('stack') || q.includes('skill')) {
    return 'His core stack includes Node.js (Fastify, Express), Python (FastAPI), Java Spring Boot, React.js, Next.js 15, TypeScript, PostgreSQL (pgvector, Prisma), Redis, Elasticsearch, MongoDB, AWS (S3, SNS, SQS, Serverless), GCP, and Docker.'
  }
  if (q.includes('project') || q.includes('aversa') || q.includes('healthcare') || q.includes('web3')) {
    return 'His flagship project is AversA (https://aversa.in/), an AI-powered Scope Intelligence & Project Delivery Platform built with Next.js 16, React 19, Node.js/Express/Prisma, and Python/FastAPI/LangGraph/Gemini AI. He has also shipped Healthcare AI & Nutrition Monitoring, AI Dental Assistance, Telecom Biometric Validation, and Web3/E-Commerce platforms.'
  }
  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('resume')) {
    return 'You can reach Akash at akashkr.kushwaha563@gmail.com or +91 7985350928 (Vadodara, India). You can also use the Contact form below or click "Download Resume" in the header!'
  }
  return 'I am Akash AI! Ask me about his Gen AI & MCP experience, Reyna Solutions leadership, backend/cloud stack, shipped projects, or how to contact him.'
}

export const AiAssistant = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Akash's interactive portfolio assistant. Ask me about his Gen AI, MCP, Full Stack experience, or projects.",
    },
  ])
  const [input, setInput] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    if (isOpen && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const reply = getAiReply(trimmed)
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: reply },
    ])
    setInput('')
  }

  return (
    <>
      {isOpen && (
        <div className='ai-chat-panel'>
          <div className='ai-chat-header'>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className='ai-pulse'></span>
              <strong style={{ fontSize: '14px' }}>Ask Akash AI</strong>
            </div>
            <button
              type='button'
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                fontSize: '18px',
                cursor: 'pointer',
              }}
            >
              ×
            </button>
          </div>

          <div className='ai-chat-messages'>
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className='ai-chat-prompts'>
            {SUGGESTED_PROMPTS.map((p) => (
              <button
                key={p}
                type='button'
                className='ai-prompt-chip'
                onClick={() => sendMessage(p)}
              >
                {p}
              </button>
            ))}
          </div>

          <form
            className='ai-chat-input-row'
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
          >
            <input
              type='text'
              placeholder='Ask about skills, AI, projects...'
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type='submit'>Send</button>
          </form>
        </div>
      )}

      <button
        type='button'
        className='ai-fab'
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className={`fa ${isOpen ? 'fa-times' : 'fa-comments'}`}></i>
        <span>{isOpen ? 'Close AI' : 'Ask Akash AI'}</span>
      </button>
    </>
  )
}
