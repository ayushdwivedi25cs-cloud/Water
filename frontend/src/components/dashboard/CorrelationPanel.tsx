'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { GitBranch, TrendingDown, TrendingUp } from 'lucide-react'
import { correlations } from '@/data/mockData'

export default function CorrelationPanel() {
  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <GitBranch size={23} />
        </div>
        <div>
          <h2 className="text-xl font-black text-white">Correlation Analysis Engine</h2>
          <p className="text-sm text-white/50">Explains drivers behind pollution variance.</p>
        </div>
      </div>

      <div className="space-y-4">
        {correlations.map((factor, index) => {
          const positive = factor.coefficient > 0
          const width = Math.abs(factor.coefficient) * 100
          return (
            <motion.div
              key={factor.factor}
              className="rounded-2xl border border-white/10 bg-white/5 p-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {positive ? <TrendingUp className="text-red-300" size={18} /> : <TrendingDown className="text-emerald-300" size={18} />}
                  <p className="font-black text-white">{factor.factor}</p>
                </div>
                <span className={`font-black ${positive ? 'text-red-200' : 'text-emerald-200'}`}>
                  {factor.coefficient.toFixed(2)}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className={`h-full rounded-full ${positive ? 'bg-gradient-to-r from-yellow-300 to-red-400' : 'bg-gradient-to-r from-accent to-emerald-300'}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${width}%` }}
                  transition={{ duration: 0.8, delay: index * 0.08 }}
                />
              </div>
              <p className="mt-3 text-sm leading-6 text-white/56">{factor.explanation}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
