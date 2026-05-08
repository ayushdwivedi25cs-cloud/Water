'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Activity,
  BellRing,
  CheckCircle2,
  Database,
  Home,
  Map,
  RadioTower,
  Save,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'
import Navigation from '@components/common/Navigation'
import { demoAlerts, demoZones } from '@/data/mockData'

interface AdminControlCenterProps {
  standalone?: boolean
}

const roles = [
  { label: 'Admin', users: 3, access: 'Full operations' },
  { label: 'Analyst', users: 8, access: 'Model and dashboard' },
  { label: 'Viewer', users: 42, access: 'Read-only public brief' },
]

export default function AdminControlCenter({ standalone = false }: AdminControlCenterProps) {
  const [pollutionThreshold, setPollutionThreshold] = useState(72)
  const [oxygenThreshold, setOxygenThreshold] = useState(5)
  const [autoDispatch, setAutoDispatch] = useState(true)
  const [publicAlerts, setPublicAlerts] = useState(true)
  const [saved, setSaved] = useState(false)

  const criticalZones = useMemo(
    () => demoZones.filter((zone) => zone.pollutionLevel >= pollutionThreshold || zone.dissolvedOxygen <= oxygenThreshold),
    [oxygenThreshold, pollutionThreshold]
  )

  const content = (
    <main className={`${standalone ? 'min-h-screen px-4 pb-16 pt-28 sm:px-6 lg:px-8' : ''}`}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.26em] text-accent">Role-based operations</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Admin Control Center
            </h1>
            <p className="mt-3 max-w-2xl text-white/60">
              Configure thresholds, dispatch policies, sensor health, and public communication rules for the lake
              intelligence platform.
            </p>
          </div>

          {standalone && (
            <div className="flex flex-wrap gap-3">
              <Link href="/">
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white/70 hover:text-white">
                  <Home size={16} />
                  Home
                </span>
              </Link>
              <Link href="/map">
                <span className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
                  <Map size={16} />
                  Map
                </span>
              </Link>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="glass-panel rounded-3xl p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <SlidersHorizontal size={22} />
              </div>
              <div>
                <h2 className="text-xl font-black text-white">Alert Automation Rules</h2>
                <p className="text-sm text-white/50">Changes apply instantly to the local command surface.</p>
              </div>
            </div>

            <div className="space-y-6">
              <label className="block">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-bold text-white/70">Pollution critical threshold</span>
                  <span className="font-black text-accent">{pollutionThreshold}%</span>
                </div>
                <input
                  type="range"
                  min="45"
                  max="95"
                  value={pollutionThreshold}
                  onChange={(event) => setPollutionThreshold(Number(event.target.value))}
                  className="w-full accent-cyan-300"
                />
              </label>

              <label className="block">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-bold text-white/70">Dissolved oxygen minimum</span>
                  <span className="font-black text-accent">{oxygenThreshold.toFixed(1)} mg/L</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="9"
                  step="0.1"
                  value={oxygenThreshold}
                  onChange={(event) => setOxygenThreshold(Number(event.target.value))}
                  className="w-full accent-cyan-300"
                />
              </label>

              {[
                {
                  label: 'Auto-dispatch response team',
                  text: 'Creates an intervention task when a zone crosses the critical threshold.',
                  value: autoDispatch,
                  setValue: setAutoDispatch,
                },
                {
                  label: 'Publish citizen-facing alerts',
                  text: 'Generates a simplified public advisory when health scores degrade.',
                  value: publicAlerts,
                  setValue: setPublicAlerts,
                },
              ].map((setting) => (
                <button
                  key={setting.label}
                  type="button"
                  onClick={() => setting.setValue(!setting.value)}
                  className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-accent/40"
                >
                  <span>
                    <span className="block font-black text-white">{setting.label}</span>
                    <span className="mt-1 block text-sm text-white/50">{setting.text}</span>
                  </span>
                  <span
                    className={`relative h-7 w-12 rounded-full transition ${
                      setting.value ? 'bg-accent shadow-glow-sm' : 'bg-white/20'
                    }`}
                  >
                    <span
                      className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
                        setting.value ? 'left-6' : 'left-1'
                      }`}
                    />
                  </span>
                </button>
              ))}

              <motion.button
                type="button"
                onClick={() => {
                  setSaved(true)
                  window.setTimeout(() => setSaved(false), 1800)
                }}
                className="button-sheen flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-light px-5 py-3 font-black text-navy"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
                {saved ? 'Rules Saved' : 'Save Control Rules'}
              </motion.button>
            </div>
          </section>

          <section className="space-y-5">
            <div className="glass-panel rounded-3xl p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-white">Triggered Zones</h2>
                  <p className="text-sm text-white/50">Based on current thresholds.</p>
                </div>
                <span className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-sm font-black text-red-200">
                  {criticalZones.length}
                </span>
              </div>
              <div className="space-y-3">
                {criticalZones.map((zone) => (
                  <div key={zone.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-black text-white">{zone.name}</p>
                        <p className="text-xs text-white/50">{zone.id}</p>
                      </div>
                      <p className="text-lg font-black text-accent">{zone.pollutionLevel}%</p>
                    </div>
                  </div>
                ))}
                {criticalZones.length === 0 && (
                  <p className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-200">
                    No zones currently cross the configured thresholds.
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: 'Sensor uptime', value: '99.2%', icon: RadioTower },
                { label: 'Database sync', value: 'Live', icon: Database },
                { label: 'Open alerts', value: String(demoAlerts.length), icon: BellRing },
                { label: 'RBAC status', value: 'Secure', icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="glass-panel rounded-2xl p-5">
                    <Icon className="text-accent" size={22} />
                    <p className="mt-4 text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-sm text-white/50">{item.label}</p>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <section className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {roles.map((role) => (
            <div key={role.label} className="glass-panel rounded-2xl p-5">
              <div className="mb-4 flex items-center gap-3">
                <Activity className="text-accent" size={20} />
                <p className="font-black text-white">{role.label}</p>
              </div>
              <p className="text-3xl font-black text-accent">{role.users}</p>
              <p className="mt-1 text-sm text-white/60">{role.access}</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  )

  if (standalone) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#030712] via-navy to-[#07111f] text-white">
        <Navigation />
        {content}
      </div>
    )
  }

  return content
}
