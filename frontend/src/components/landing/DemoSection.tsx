'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Cpu, Droplets, Gauge, RadioTower, ShieldAlert } from 'lucide-react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { hourlyTrend, insights, predictionSeries } from '@/data/mockData'
import { scrollReveal, staggerContainer, staggerItem } from '@animations/index'

const kpis = [
  { label: 'Avg health score', value: '66', icon: Gauge, color: 'text-accent' },
  { label: 'Runoff pressure', value: '61%', icon: Droplets, color: 'text-blue-300' },
  { label: 'Critical alerts', value: '1', icon: ShieldAlert, color: 'text-red-300' },
  { label: 'Sensor uptime', value: '99.2%', icon: RadioTower, color: 'text-emerald-300' },
]

export default function DemoSection() {
  return (
    <section id="platform" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          variants={scrollReveal}
          whileInView="whileInView"
          initial="initial"
          viewport={{ once: true }}
        >
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-accent">Mission control</p>
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              NASA-grade operations for urban water bodies.
            </h2>
          </div>
          <Link href="/dashboard">
            <motion.span
              className="button-sheen inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-navy"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              Open Live Dashboard
              <ArrowUpRight size={16} />
            </motion.span>
          </Link>
        </motion.div>

        <motion.div
          className="holo-border glass-panel overflow-hidden rounded-[28px]"
          variants={scrollReveal}
          whileInView="whileInView"
          initial="initial"
          viewport={{ once: true }}
        >
          <div className="grid min-h-[640px] grid-cols-1 lg:grid-cols-[280px_1fr_340px]">
            <aside className="border-b border-white/10 p-6 lg:border-b-0 lg:border-r">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/20 text-accent">
                  <Cpu size={22} />
                </div>
                <div>
                  <p className="text-sm font-black text-white">AI Lake Core</p>
                  <p className="text-xs text-white/50">Prediction model active</p>
                </div>
              </div>
              <div className="space-y-3">
                {['Pollution Heatmap', 'Risk Forecast', 'Drainage Network', 'Sewage Impact', 'Citizen Alerts'].map(
                  (item, index) => (
                    <motion.div
                      key={item}
                      className={`rounded-2xl border px-4 py-3 text-sm font-bold ${
                        index === 1
                          ? 'border-accent/40 bg-accent/20 text-white'
                          : 'border-white/10 bg-white/5 text-white/60'
                      }`}
                      whileHover={{ x: 4 }}
                    >
                      {item}
                    </motion.div>
                  )
                )}
              </div>
            </aside>

            <main className="relative overflow-hidden border-b border-white/10 p-6 lg:border-b-0 lg:border-r">
              <div className="absolute inset-0 ambient-grid opacity-25" />
              <div className="relative mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
                {kpis.map((kpi) => {
                  const Icon = kpi.icon
                  return (
                    <div key={kpi.label} className="rounded-2xl border border-white/10 bg-navy/60 p-4 backdrop-blur-xl">
                      <Icon className={kpi.color} size={20} />
                      <p className="mt-4 text-2xl font-black text-white">{kpi.value}</p>
                      <p className="mt-1 text-xs text-white/50">{kpi.label}</p>
                    </div>
                  )
                })}
              </div>

              <div className="relative rounded-3xl border border-white/10 bg-navy/60 p-5 backdrop-blur-xl">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-black text-white">Rainfall vs Pollution Forecast</p>
                    <p className="text-xs text-white/50">7-day predictive intelligence</p>
                  </div>
                  <span className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-black text-red-200">
                    Critical in 48h
                  </span>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={predictionSeries}>
                      <defs>
                        <linearGradient id="pollutionPreview" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.5} />
                          <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="riskPreview" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="5%" stopColor="#a855f7" stopOpacity={0.46} />
                          <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="day" stroke="rgba(255,255,255,0.45)" tickLine={false} axisLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.35)" tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          background: 'rgba(15,23,42,0.94)',
                          border: '1px solid rgba(51,233,255,0.2)',
                          borderRadius: 16,
                          color: 'white',
                        }}
                      />
                      <Area type="monotone" dataKey="pollution" stroke="#00d9ff" fill="url(#pollutionPreview)" strokeWidth={3} />
                      <Area type="monotone" dataKey="risk" stroke="#a855f7" fill="url(#riskPreview)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="relative mt-4 grid grid-cols-2 gap-4">
                {hourlyTrend.slice(0, 2).map((item) => (
                  <div key={item.time} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs text-white/50">{item.time}</p>
                    <p className="mt-2 text-lg font-black text-white">Sewage index {item.sewage}</p>
                    <p className="mt-1 text-xs text-accent">Rainfall {item.rainfall} mm</p>
                  </div>
                ))}
              </div>
            </main>

            <aside className="p-6">
              <p className="mb-5 text-sm font-black uppercase tracking-[0.22em] text-white/50">AI explanations</p>
              <motion.div className="space-y-4" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }}>
                {insights.map((insight) => (
                  <motion.div key={insight.id} variants={staggerItem} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="text-sm font-black text-white">{insight.title}</p>
                      <span className="rounded-full bg-accent/10 px-2 py-1 text-[10px] font-black uppercase text-accent">
                        {insight.zoneId}
                      </span>
                    </div>
                    <p className="text-xs leading-5 text-white/60">{insight.message}</p>
                  </motion.div>
                ))}
              </motion.div>
            </aside>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
