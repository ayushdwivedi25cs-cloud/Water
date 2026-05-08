'use client'

import React, { FormEvent, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Send, Sparkles, UserRound } from 'lucide-react'
import { insightsService } from '@services/api'
import { LakeZone } from '@/types'

interface Message {
  id: string
  role: 'assistant' | 'user'
  text: string
}

interface AIAssistantProps {
  selectedZone: LakeZone
}

const suggestions = [
  'Why is this zone behaving differently?',
  'Predict risk for the next 7 days',
  'What should authorities do first?',
]

export default function AIAssistant({ selectedZone }: AIAssistantProps) {
  const initialMessage = useMemo(
    () => ({
      id: 'm-0',
      role: 'assistant' as const,
      text: `I am monitoring ${selectedZone.name}. Ask me why pollution is changing, what risk is forecast, or which intervention should happen first.`,
    }),
    [selectedZone.name]
  )

  const [messages, setMessages] = useState<Message[]>([initialMessage])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function ask(question: string) {
    if (!question.trim() || loading) return

    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question.trim(),
    }

    setMessages((current) => [...current, userMessage])
    setInput('')
    setLoading(true)

    const response = await insightsService.askAI(question, selectedZone.id)
    const answer = typeof response === 'string' ? response : response?.answer

    setMessages((current) => [
      ...current,
      {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: answer ?? 'The local intelligence model generated no answer for that prompt.',
      },
    ])
    setLoading(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void ask(input)
  }

  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <Bot size={23} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">AI Assistant</h2>
            <p className="text-sm text-white/50">Context-aware lake intelligence</p>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-black text-accent sm:flex">
          <Sparkles size={14} />
          online
        </div>
      </div>

      <div className="h-72 space-y-3 overflow-y-auto pr-1">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {message.role === 'assistant' && (
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Bot size={16} />
              </span>
            )}
            <p
              className={`max-w-[84%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === 'user'
                  ? 'bg-accent text-navy'
                  : 'border border-white/10 bg-white/5 text-white/70'
              }`}
            >
              {message.text}
            </p>
            {message.role === 'user' && (
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                <UserRound size={16} />
              </span>
            )}
          </motion.div>
        ))}
        {loading && <p className="loading-skeleton rounded-2xl px-4 py-3 text-sm text-white/50">Thinking through telemetry...</p>}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => ask(suggestion)}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white/60 transition hover:border-accent/40 hover:text-accent"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={`Ask about ${selectedZone.id}`}
          className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40"
        />
        <motion.button
          type="submit"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-navy shadow-glow-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Send question"
        >
          <Send size={18} />
        </motion.button>
      </form>
    </section>
  )
}
