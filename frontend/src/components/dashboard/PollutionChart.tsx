'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3 } from 'lucide-react'
import { hourlyTrend } from '@/data/mockData'
import { LakeZone } from '@/types'
import { chartAnimation } from '@animations/index'

interface PollutionChartProps {
  selectedZone: LakeZone
  mode: 'trend' | 'rainfall'
  onModeChange: (mode: 'trend' | 'rainfall') => void
}

export default function PollutionChart({ selectedZone, mode, onModeChange }: PollutionChartProps) {
  return (
    <motion.section variants={chartAnimation} className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <BarChart3 size={23} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Pollution Analytics</h2>
            <p className="text-sm text-white/50">Tracking {selectedZone.name} against high-risk zones.</p>
          </div>
        </div>
        <div className="flex rounded-full border border-white/10 bg-white/5 p-1">
          {[
            { id: 'trend' as const, label: 'Trend' },
            { id: 'rainfall' as const, label: 'Rainfall' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onModeChange(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-black transition ${
                mode === item.id ? 'bg-accent text-navy' : 'text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-80 rounded-2xl border border-white/10 bg-navy/50 p-4">
        <ResponsiveContainer width="100%" height="100%">
          {mode === 'trend' ? (
            <AreaChart data={hourlyTrend}>
              <defs>
                <linearGradient id="northGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="sewageGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.42)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.35)" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(15,23,42,0.94)',
                  border: '1px solid rgba(51,233,255,0.2)',
                  borderRadius: 16,
                  color: 'white',
                }}
              />
              <Area type="monotone" dataKey="north" name="North Inlet" stroke="#00d9ff" fill="url(#northGradient)" strokeWidth={3} />
              <Area type="monotone" dataKey="market" name="Market Edge" stroke="#a855f7" fill="transparent" strokeWidth={3} />
              <Area type="monotone" dataKey="sewage" name="Sewage Intercept" stroke="#ef4444" fill="url(#sewageGradient)" strokeWidth={3} />
              <Area type="monotone" dataKey="wetland" name="Wetland Buffer" stroke="#10b981" fill="transparent" strokeWidth={3} />
            </AreaChart>
          ) : (
            <BarChart data={hourlyTrend}>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.42)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.35)" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(15,23,42,0.94)',
                  border: '1px solid rgba(51,233,255,0.2)',
                  borderRadius: 16,
                  color: 'white',
                }}
              />
              <Bar dataKey="rainfall" name="Rainfall mm" fill="#00d9ff" radius={[8, 8, 0, 0]} />
              <Bar dataKey="sewage" name="Sewage index" fill="#a855f7" radius={[8, 8, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: 'Selected pollution', value: `${selectedZone.pollutionLevel.toFixed(0)}%` },
          { label: 'Water quality', value: `${selectedZone.waterQuality.toFixed(0)}%` },
          { label: 'pH', value: selectedZone.ph.toFixed(1) },
          { label: 'Oxygen', value: `${selectedZone.dissolvedOxygen.toFixed(1)} mg/L` },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs text-white/50">{item.label}</p>
            <p className="mt-2 text-lg font-black text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
