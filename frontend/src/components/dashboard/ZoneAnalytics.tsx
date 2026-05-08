'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { CircleDot, LocateFixed } from 'lucide-react'
import { LakeZone } from '@/types'
import { chartAnimation } from '@animations/index'

interface ZoneAnalyticsProps {
  zones: LakeZone[]
  selectedZoneId: string
  onSelectZone: (zoneId: string) => void
}

function zoneStatus(zone: LakeZone) {
  if (zone.pollutionLevel >= 80) return { label: 'Critical', color: 'text-red-200', bar: 'from-red-400 to-yellow-300' }
  if (zone.pollutionLevel >= 60) return { label: 'Warning', color: 'text-yellow-100', bar: 'from-yellow-300 to-accent' }
  return { label: 'Stable', color: 'text-emerald-200', bar: 'from-accent to-emerald-300' }
}

export default function ZoneAnalytics({ zones, selectedZoneId, onSelectZone }: ZoneAnalyticsProps) {
  return (
    <motion.section variants={chartAnimation} className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <LocateFixed size={23} />
        </div>
        <div>
          <h2 className="text-xl font-black text-white">Comparative Zone Analytics</h2>
          <p className="text-sm text-white/50">Select a zone to update predictions, insights, and assistant context.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {zones.map((zone, index) => {
          const status = zoneStatus(zone)
          const selected = zone.id === selectedZoneId
          return (
            <motion.button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                selected
                  ? 'border-accent/50 bg-accent/10 shadow-glow-sm'
                  : 'border-white/10 bg-white/5 hover:border-accent/30'
              }`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -2 }}
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="font-black text-white">{zone.name}</p>
                  <p className="text-xs text-white/40">{zone.id}</p>
                </div>
                <span className={`flex items-center gap-1 text-xs font-black uppercase ${status.color}`}>
                  <CircleDot size={13} />
                  {status.label}
                </span>
              </div>

              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-white/50">Pollution pressure</span>
                <span className="font-black text-white">{zone.pollutionLevel.toFixed(0)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${status.bar}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${zone.pollutionLevel}%` }}
                  transition={{ duration: 0.9, delay: index * 0.04 }}
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="text-white/40">WQ</p>
                  <p className="font-black text-accent">{zone.waterQuality.toFixed(0)}</p>
                </div>
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="text-white/40">O2</p>
                  <p className="font-black text-emerald-200">{zone.dissolvedOxygen.toFixed(1)}</p>
                </div>
                <div className="rounded-xl bg-white/5 p-2">
                  <p className="text-white/40">Turb</p>
                  <p className="font-black text-purple-200">{zone.turbidity.toFixed(0)}</p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </motion.section>
  )
}
