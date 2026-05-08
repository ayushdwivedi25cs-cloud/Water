'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BarChart3, Map, Radar, Sparkles } from 'lucide-react'
import { staggerItem } from '@animations/index'

const metrics = [
  { label: 'Lake zones monitored', value: '24' },
  { label: 'Telemetry points/day', value: '1.2M' },
  { label: 'Forecast confidence', value: '91%' },
]

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="absolute inset-0 ambient-grid opacity-60" />
      <motion.div
        className="absolute inset-x-0 top-0 h-[720px]"
        animate={{
          background: [
            'radial-gradient(circle at 28% 20%, rgba(0, 217, 255, 0.28), transparent 42%), radial-gradient(circle at 72% 16%, rgba(168, 85, 247, 0.2), transparent 36%)',
            'radial-gradient(circle at 34% 30%, rgba(16, 185, 129, 0.24), transparent 40%), radial-gradient(circle at 68% 18%, rgba(0, 217, 255, 0.22), transparent 38%)',
            'radial-gradient(circle at 28% 20%, rgba(0, 217, 255, 0.28), transparent 42%), radial-gradient(circle at 72% 16%, rgba(168, 85, 247, 0.2), transparent 36%)',
          ],
        }}
        transition={{ duration: 16, repeat: Infinity }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div className="max-w-3xl space-y-8" variants={staggerItem}>
          <motion.div
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-bold text-accent shadow-glow-sm backdrop-blur-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Sparkles size={16} />
            AI-powered urban lake intelligence
          </motion.div>

          <div className="space-y-5">
            <motion.h1
              className="max-w-5xl text-5xl font-black leading-[0.96] tracking-tight text-white sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
            >
              AI-Powered Urban Lake Intelligence System
            </motion.h1>
            <motion.p
              className="max-w-2xl text-lg leading-8 text-white/70 sm:text-xl"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
            >
              A cinematic environmental command center that explains pollution behavior, forecasts contamination risk,
              and turns live GIS data into decisions authorities can act on immediately.
            </motion.p>
          </div>

          <motion.div
            className="flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24 }}
          >
            <Link href="/dashboard">
              <motion.span
                className="button-sheen flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-light px-7 py-4 text-base font-black text-navy shadow-glow"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                Launch Dashboard
                <ArrowRight size={18} />
              </motion.span>
            </Link>
            <Link href="/map">
              <motion.span
                className="flex items-center justify-center gap-2 rounded-full border border-accent/50 bg-white/5 px-7 py-4 text-base font-black text-accent backdrop-blur-xl transition hover:bg-accent/10"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                Explore GIS Map
                <Map size={18} />
              </motion.span>
            </Link>
          </motion.div>

          <motion.div
            className="grid max-w-2xl grid-cols-1 gap-4 pt-4 sm:grid-cols-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32 }}
          >
            {metrics.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-2xl p-5">
                <p className="text-3xl font-black text-accent">{stat.value}</p>
                <p className="mt-1 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative min-h-[520px]"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18 }}
        >
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-accent/20 via-purple-500/10 to-emerald-400/10 blur-3xl" />
          <div className="holo-border glass-panel relative h-full min-h-[520px] overflow-hidden rounded-[32px] p-4">
            <div className="absolute inset-0 ambient-grid opacity-35" />
            <div className="relative flex items-center justify-between border-b border-white/10 px-3 pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-white/50">Live lake twin</p>
                <p className="mt-1 text-lg font-black text-white">Bellandur Basin Simulation</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-xs font-black text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-glow-emerald" />
                LIVE
              </div>
            </div>

            <div className="relative h-[430px]">
              <motion.svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 720 520"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="lakeFill" x1="120" x2="650" y1="80" y2="470">
                    <stop stopColor="#33e9ff" stopOpacity="0.48" />
                    <stop offset="0.52" stopColor="#00d9ff" stopOpacity="0.18" />
                    <stop offset="1" stopColor="#10b981" stopOpacity="0.28" />
                  </linearGradient>
                  <filter id="softGlow">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <motion.path
                  d="M168 212C199 105 321 70 438 111C549 150 637 225 604 329C571 434 449 474 323 438C206 405 136 321 168 212Z"
                  fill="url(#lakeFill)"
                  stroke="#33e9ff"
                  strokeOpacity="0.72"
                  strokeWidth="2"
                  filter="url(#softGlow)"
                  animate={{ d: [
                    'M168 212C199 105 321 70 438 111C549 150 637 225 604 329C571 434 449 474 323 438C206 405 136 321 168 212Z',
                    'M158 218C206 99 322 78 432 109C557 144 628 232 598 334C564 448 438 466 318 430C198 394 129 318 158 218Z',
                    'M168 212C199 105 321 70 438 111C549 150 637 225 604 329C571 434 449 474 323 438C206 405 136 321 168 212Z',
                  ] }}
                  transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                />
                {[
                  { x: 270, y: 180, r: 58, color: '#10b981', label: '88' },
                  { x: 430, y: 230, r: 74, color: '#f59e0b', label: '68' },
                  { x: 385, y: 338, r: 92, color: '#ef4444', label: '83' },
                  { x: 518, y: 315, r: 46, color: '#00d9ff', label: '31' },
                ].map((zone, index) => (
                  <motion.g key={zone.label}>
                    <motion.circle
                      cx={zone.x}
                      cy={zone.y}
                      r={zone.r}
                      fill={zone.color}
                      fillOpacity="0.16"
                      stroke={zone.color}
                      strokeOpacity="0.42"
                      animate={{ r: [zone.r, zone.r + 12, zone.r] }}
                      transition={{ duration: 3 + index * 0.4, repeat: Infinity }}
                    />
                    <circle cx={zone.x} cy={zone.y} r="6" fill={zone.color} />
                    <text x={zone.x + 14} y={zone.y + 5} fill="white" fontSize="18" fontWeight="800">
                      {zone.label}
                    </text>
                  </motion.g>
                ))}
              </motion.svg>

              <motion.div
                className="absolute left-6 top-8 rounded-2xl border border-white/10 bg-navy/70 p-4 backdrop-blur-xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <Radar className="text-accent" size={24} />
                  <div>
                    <p className="text-sm font-black text-white">Plume detected</p>
                    <p className="text-xs text-white/60">South inlet risk rising</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-8 right-6 rounded-2xl border border-accent/20 bg-navy/75 p-4 backdrop-blur-xl"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <BarChart3 className="text-emerald-300" size={24} />
                  <div>
                    <p className="text-sm font-black text-white">7-day forecast</p>
                    <p className="text-xs text-white/60">Critical window in 48h</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
