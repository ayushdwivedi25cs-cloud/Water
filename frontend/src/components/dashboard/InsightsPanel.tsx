'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Lightbulb, LocateFixed } from 'lucide-react'
import { insights } from '@/data/mockData'
import { LakeZone } from '@/types'

interface InsightsPanelProps {
  selectedZone: LakeZone
}

const severityClasses = {
  low: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200',
  medium: 'border-yellow-400/25 bg-yellow-400/10 text-yellow-100',
  high: 'border-orange-400/25 bg-orange-400/10 text-orange-100',
  critical: 'border-red-400/25 bg-red-400/10 text-red-100',
}

export default function InsightsPanel({ selectedZone }: InsightsPanelProps) {
  const selectedInsights = insights
    .filter((insight) => insight.zoneId === selectedZone.id)
    .concat(insights.filter((insight) => insight.zoneId !== selectedZone.id))
    .slice(0, 3)

  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Lightbulb size={23} />
        </div>
        <div>
          <h2 className="text-xl font-black text-white">Smart Insights Generator</h2>
          <p className="text-sm text-white/50">AI-generated explanations and recommendations.</p>
        </div>
      </div>

      <div className="space-y-4">
        {selectedInsights.map((insight, index) => (
          <motion.article
            key={insight.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <LocateFixed className="text-accent" size={17} />
                <h3 className="font-black text-white">{insight.title}</h3>
              </div>
              <span className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase ${severityClasses[insight.severity]}`}>
                {insight.severity}
              </span>
            </div>
            <p className="text-sm leading-6 text-white/60">{insight.message}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {insight.drivers.map((driver) => (
                <span key={driver} className="rounded-full border border-white/10 bg-navy/60 px-3 py-1 text-xs font-bold text-white/60">
                  {driver}
                </span>
              ))}
            </div>
            <p className="mt-4 rounded-2xl border border-accent/20 bg-accent/10 p-3 text-sm leading-6 text-accent">
              {insight.action}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
