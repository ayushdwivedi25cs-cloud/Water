'use client'

import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, TriangleAlert } from 'lucide-react'
import { staggerItem } from '@animations/index'

interface MetricsCardProps {
  label: string
  value: string
  unit: string
  trend: 'up' | 'down' | 'stable' | 'warning'
  icon: ReactNode
}

const trendMeta = {
  up: { className: 'text-emerald-300', icon: ArrowUpRight, label: 'improving' },
  down: { className: 'text-accent', icon: ArrowDownRight, label: 'falling' },
  stable: { className: 'text-white/60', icon: ArrowRight, label: 'stable' },
  warning: { className: 'text-red-300', icon: TriangleAlert, label: 'attention' },
}

export default function EnvironmentalMetricsCard({ label, value, unit, trend, icon }: MetricsCardProps) {
  const meta = trendMeta[trend]
  const TrendIcon = meta.icon

  return (
    <motion.article
      variants={staggerItem}
      className="glass-panel group relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
      whileHover={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.18)' }}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
          {icon}
        </div>
        <div className={`flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-black ${meta.className}`}>
          <TrendIcon size={14} />
          {meta.label}
        </div>
      </div>

      <p className="text-sm font-bold text-white/60">{label}</p>
      <p className="mt-2 text-4xl font-black tracking-tight text-white">
        {value}
        <span className="ml-2 text-base font-bold text-white/50">{unit}</span>
      </p>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-accent via-accent-purple to-accent-emerald"
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(Math.max(Number(value) || 50, 10), 100)}%` }}
          transition={{ duration: 1 }}
        />
      </div>
    </motion.article>
  )
}
