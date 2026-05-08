'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, AlertTriangle, CheckCircle, Database, ExternalLink, FlaskConical, Waves, XCircle } from 'lucide-react'
import { bengaluruLakes, dataSources, computeLakeHealthScore } from '@/data/bengaluruLakeData'
import type { LakeWaterQuality, WaterQualityReading } from '@/data/bengaluruLakeData'

const statusColors: Record<string, string> = {
  good: '#10b981',
  moderate: '#f59e0b',
  poor: '#ef4444',
  critical: '#dc2626',
}

const statusIcons: Record<string, React.ReactNode> = {
  good: <CheckCircle size={14} />,
  moderate: <AlertTriangle size={14} />,
  poor: <XCircle size={14} />,
  critical: <XCircle size={14} />,
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider" style={{ color: statusColors[status], background: `${statusColors[status]}18` }}>
      {statusIcons[status]} {status}
    </span>
  )
}

function ReadingGauge({ reading }: { reading: WaterQualityReading }) {
  const pct = reading.standard ? Math.min(100, (reading.value / reading.standard) * 100) : 50
  const barColor = statusColors[reading.status]
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-white/60">{reading.parameter}</span>
        <StatusBadge status={reading.status} />
      </div>
      <div className="mt-2 flex items-end justify-between">
        <span className="text-xl font-black text-white">{reading.value}</span>
        <span className="text-xs text-white/40">{reading.unit}{reading.standard ? ` / ${reading.standard}` : ''}</span>
      </div>
      {reading.standard && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full" style={{ background: barColor }} initial={{ width: 0 }} animate={{ width: `${Math.min(pct, 100)}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
        </div>
      )}
    </div>
  )
}

export default function WaterQualityData() {
  const [selectedLakeId, setSelectedLakeId] = useState(bengaluruLakes[0].id)
  const selectedLake = bengaluruLakes.find(l => l.id === selectedLakeId) ?? bengaluruLakes[0]
  const healthScore = computeLakeHealthScore(selectedLake)

  return (
    <section className="glass-panel rounded-3xl p-6">
      {/* Header */}
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/20 text-accent">
            <FlaskConical size={22} />
          </span>
          <div>
            <h2 className="text-lg font-black text-white">Real-Time Water Quality</h2>
            <p className="text-xs text-white/50">KSPCB · BWSSB · March 2026 Monitoring Data</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-bold text-emerald-400">Live Data Feed</span>
        </div>
      </div>

      {/* Lake selector pills */}
      <div className="mb-5 flex flex-wrap gap-2">
        {bengaluruLakes.map(lake => {
          const active = lake.id === selectedLakeId
          const score = computeLakeHealthScore(lake)
          const scoreColor = score >= 70 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444'
          return (
            <button key={lake.id} onClick={() => setSelectedLakeId(lake.id)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-black transition ${active ? 'border-accent/50 bg-accent/15 text-white' : 'border-white/10 bg-white/5 text-white/50 hover:border-accent/30 hover:text-white'
                }`}>
              <span className="h-2 w-2 rounded-full" style={{ background: scoreColor }} />
              {lake.name}
            </button>
          )
        })}
      </div>

      {/* Selected lake info */}
      <AnimatePresence mode="wait">
        <motion.div key={selectedLake.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {/* Health score + metadata */}
          <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-black text-white">{selectedLake.name}</h3>
              <p className="mt-1 text-xs text-white/40">
                {selectedLake.latitude.toFixed(4)}°N, {selectedLake.longitude.toFixed(4)}°E · Source: {selectedLake.source}
              </p>
              <p className="mt-1 text-xs text-white/30">Last updated: {new Date(selectedLake.lastUpdated).toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                  <circle cx="32" cy="32" r="28" fill="none" stroke={healthScore >= 70 ? '#10b981' : healthScore >= 50 ? '#f59e0b' : '#ef4444'}
                    strokeWidth="4" strokeDasharray={`${(healthScore / 100) * 175.9} 175.9`} strokeLinecap="round" />
                </svg>
                <span className="absolute text-lg font-black text-white">{healthScore}</span>
              </div>
              <div>
                <p className="text-xs font-bold text-white/50">Health Score</p>
                <p className="text-sm font-black" style={{ color: healthScore >= 70 ? '#10b981' : healthScore >= 50 ? '#f59e0b' : '#ef4444' }}>
                  {healthScore >= 70 ? 'Good' : healthScore >= 50 ? 'Moderate' : healthScore >= 30 ? 'Poor' : 'Critical'}
                </p>
              </div>
            </div>
          </div>

          {/* STP data if available */}
          {selectedLake.stpData && (
            <div className="mb-5 rounded-2xl border border-accent/20 bg-accent/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Waves size={16} className="text-accent" />
                <span className="text-sm font-black text-accent">{selectedLake.stpData.name} — Treated Sewage Inflow</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'pH', value: selectedLake.stpData.ph },
                  { label: 'DO', value: `${selectedLake.stpData.dissolvedOxygen} mg/L` },
                  { label: 'BOD', value: `${selectedLake.stpData.bod} mg/L` },
                  { label: 'NH₃-N', value: `${selectedLake.stpData.ammoniacalNitrogen} mg/L` },
                ].map(item => (
                  <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-2 text-center">
                    <p className="text-[10px] font-bold text-white/40">{item.label}</p>
                    <p className="mt-0.5 text-sm font-black text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Water quality parameters grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {selectedLake.readings.map(reading => (
              <ReadingGauge key={reading.parameter} reading={reading} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Data sources footer */}
      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="mb-3 flex items-center gap-2">
          <Database size={14} className="text-accent/60" />
          <span className="text-xs font-black uppercase tracking-widest text-white/40">Data Sources</span>
        </div>
        <div className="space-y-2">
          {dataSources.map(src => (
            <a key={src.name} href={src.url} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-accent/30 hover:bg-white/[0.06]">
              <div>
                <p className="text-xs font-bold text-white/70">{src.name}</p>
                <p className="mt-0.5 text-[10px] text-white/30">{src.description}</p>
              </div>
              <ExternalLink size={14} className="flex-shrink-0 text-accent/40" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
