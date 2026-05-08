'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Gauge, Thermometer, Waves } from 'lucide-react'
import { LakeZone } from '@/types'
import { chartAnimation } from '@animations/index'

interface HealthScoreWidgetProps {
  selectedZone: LakeZone
  overallScore: number
}

export default function HealthScoreWidget({ selectedZone, overallScore }: HealthScoreWidgetProps) {
  const zoneScore = Math.round((selectedZone.waterQuality + (100 - selectedZone.pollutionLevel) + selectedZone.dissolvedOxygen * 10) / 3)
  const displayScore = Math.round((overallScore + zoneScore) / 2)
  const status = displayScore >= 80 ? 'Excellent' : displayScore >= 65 ? 'Stable' : displayScore >= 50 ? 'Watch' : 'Critical'

  return (
    <motion.section variants={chartAnimation} className="glass-panel relative overflow-hidden rounded-3xl p-6">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-emerald-400/10" />
      <div className="relative">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <Gauge size={23} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Health Score</h2>
            <p className="text-sm text-white/50">{selectedZone.name}</p>
          </div>
        </div>

        <div className="mb-7 flex items-center justify-center">
          <div className="relative h-52 w-52">
            <motion.svg className="h-full w-full -rotate-90" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="82" stroke="rgba(255,255,255,0.09)" strokeWidth="14" fill="none" />
              <motion.circle
                cx="100"
                cy="100"
                r="82"
                stroke="url(#healthGradient)"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: displayScore / 100 }}
                transition={{ duration: 1.2 }}
              />
              <defs>
                <linearGradient id="healthGradient" x1="0" x2="1" y1="0" y2="1">
                  <stop stopColor="#00d9ff" />
                  <stop offset="1" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </motion.svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-5xl font-black text-white">{displayScore}</p>
              <p className="mt-1 text-sm font-bold text-accent">{status}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { label: 'pH Level', value: selectedZone.ph.toFixed(1), icon: Waves, tone: 'text-accent' },
            { label: 'Dissolved Oxygen', value: `${selectedZone.dissolvedOxygen.toFixed(1)} mg/L`, icon: Gauge, tone: 'text-emerald-300' },
            { label: 'Temperature', value: `${selectedZone.temperature.toFixed(1)} C`, icon: Thermometer, tone: 'text-purple-200' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
                <span className="flex items-center gap-2 text-sm text-white/60">
                  <Icon className={item.tone} size={16} />
                  {item.label}
                </span>
                <span className="font-black text-white">{item.value}</span>
              </div>
            )
          })}
        </div>
      </div>
    </motion.section>
  )
}
