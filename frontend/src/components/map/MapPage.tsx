'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  Building2,
  CloudRain,
  Droplets,
  Home,
  Layers3,
  MapPin,
  Pause,
  Play,
  RadioTower,
  Route,
  Waves,
} from 'lucide-react'
import Navigation from '@components/common/Navigation'
import { demoZones, mapAssets, timelineFrames, zoneMapPositions } from '@/data/mockData'
import { LakeZone } from '@/types'

type LayerId = 'heatmap' | 'drainage' | 'sewage' | 'rainfall' | 'landUse' | 'industrial'

const layerConfig: Array<{ id: LayerId; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }> = [
  { id: 'heatmap', label: 'Pollution Heatmap', icon: Waves },
  { id: 'drainage', label: 'Drainage Network', icon: Route },
  { id: 'sewage', label: 'Sewage System', icon: Droplets },
  { id: 'rainfall', label: 'Rainfall Overlay', icon: CloudRain },
  { id: 'landUse', label: 'Land Use', icon: Layers3 },
  { id: 'industrial', label: 'Industrial Zones', icon: Building2 },
]

function zoneColor(zone: LakeZone) {
  if (zone.pollutionLevel >= 80) return '#ef4444'
  if (zone.pollutionLevel >= 60) return '#f59e0b'
  if (zone.pollutionLevel >= 40) return '#00d9ff'
  return '#10b981'
}

export default function MapPage() {
  const [activeLayers, setActiveLayers] = useState<Record<LayerId, boolean>>({
    heatmap: true,
    drainage: true,
    sewage: true,
    rainfall: false,
    landUse: false,
    industrial: true,
  })
  const [selectedZoneId, setSelectedZoneId] = useState('Z-03')
  const [frameIndex, setFrameIndex] = useState(1)
  const [playing, setPlaying] = useState(false)

  const selectedZone = useMemo(
    () => demoZones.find((zone) => zone.id === selectedZoneId) ?? demoZones[0],
    [selectedZoneId]
  )
  const frame = timelineFrames[frameIndex]

  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % timelineFrames.length)
    }, 1450)
    return () => window.clearInterval(id)
  }, [playing])

  function toggleLayer(layerId: LayerId) {
    setActiveLayers((current) => ({ ...current, [layerId]: !current[layerId] }))
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-[#030712] via-navy to-[#07111f] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Navigation />
      <div className="fixed inset-0 ambient-grid opacity-30" />

      <main className="relative z-10 px-4 pb-10 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <header className="mb-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-accent">GIS lake twin</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl">
                Interactive Urban Lake Map
              </h1>
              <p className="mt-3 max-w-3xl text-white/60">
                Toggle animated environmental layers, replay rainfall-driven pollution changes, and click zones for
                localized explanations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/">
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-black text-white/70 hover:text-white">
                  <Home size={17} />
                  Home
                </span>
              </Link>
              <Link href="/dashboard">
                <span className="button-sheen flex items-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-black text-navy shadow-glow-sm">
                  <BarChart3 size={17} />
                  Dashboard
                </span>
              </Link>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-[300px_1fr_330px]">
            <aside className="space-y-5">
              <section className="glass-panel rounded-3xl p-5">
                <div className="mb-4 flex items-center gap-3">
                  <Layers3 className="text-accent" size={22} />
                  <h2 className="text-lg font-black text-white">Map Layers</h2>
                </div>
                <div className="space-y-3">
                  {layerConfig.map((layer) => {
                    const Icon = layer.icon
                    const active = activeLayers[layer.id]
                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => toggleLayer(layer.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition ${
                          active
                            ? 'border-accent/40 bg-accent/10 text-white'
                            : 'border-white/10 bg-white/5 text-white/50 hover:border-accent/30 hover:text-white'
                        }`}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} className={active ? 'text-accent' : 'text-white/40'} />
                          <span className="text-sm font-black">{layer.label}</span>
                        </span>
                        <span className={`h-3 w-3 rounded-full ${active ? 'bg-accent shadow-glow-sm' : 'bg-white/20'}`} />
                      </motion.button>
                    )
                  })}
                </div>
              </section>

              <section className="glass-panel rounded-3xl p-5">
                <div className="mb-4 flex items-center gap-3">
                  <RadioTower className="text-accent" size={22} />
                  <h2 className="text-lg font-black text-white">Telemetry</h2>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Zones', value: demoZones.length },
                    { label: 'Avg pollution', value: '58%' },
                    { label: 'Runoff pressure', value: `${frame.runoff}%` },
                    { label: 'Rainfall', value: `${frame.rainfall} mm` },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
                      <span className="text-sm text-white/50">{item.label}</span>
                      <span className="font-black text-accent">{item.value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </aside>

            <section className="holo-border glass-panel relative min-h-[680px] overflow-hidden rounded-[32px]">
              <div className="absolute inset-0 ambient-grid opacity-30" />
              <div className="absolute left-5 right-5 top-5 z-20 flex flex-col gap-3 rounded-3xl border border-white/10 bg-navy/75 p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-accent">{frame.hour} playback</p>
                  <p className="mt-1 text-sm text-white/60">{frame.narrative}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPlaying((value) => !value)}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-navy shadow-glow-sm"
                    aria-label={playing ? 'Pause timeline' : 'Play timeline'}
                  >
                    {playing ? <Pause size={18} /> : <Play size={18} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max={timelineFrames.length - 1}
                    value={frameIndex}
                    onChange={(event) => setFrameIndex(Number(event.target.value))}
                    className="w-44 accent-cyan-300"
                    aria-label="Timeline frame"
                  />
                </div>
              </div>

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1040 680" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="lakeMapFill" x1="160" x2="880" y1="100" y2="570">
                    <stop stopColor="#33e9ff" stopOpacity="0.34" />
                    <stop offset="0.5" stopColor="#00d9ff" stopOpacity="0.14" />
                    <stop offset="1" stopColor="#10b981" stopOpacity="0.24" />
                  </linearGradient>
                  <filter id="mapGlow">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {activeLayers.landUse &&
                  mapAssets.landUse.map((area) => (
                    <motion.polygon
                      key={area.id}
                      points={area.points}
                      fill="#a855f7"
                      fillOpacity={0.08 + area.intensity * 0.12}
                      stroke="#a855f7"
                      strokeOpacity="0.32"
                      strokeWidth="1.5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  ))}

                <motion.path
                  d="M188 246C234 108 406 77 555 129C714 185 845 281 797 421C749 561 579 604 406 548C244 496 143 381 188 246Z"
                  fill="url(#lakeMapFill)"
                  stroke="#33e9ff"
                  strokeOpacity="0.72"
                  strokeWidth="2"
                  filter="url(#mapGlow)"
                  animate={{ opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {activeLayers.rainfall &&
                  mapAssets.rainfall.map((cell) => (
                    <motion.circle
                      key={cell.id}
                      cx={cell.x}
                      cy={cell.y}
                      r={cell.radius * (0.8 + frame.rainfall / 80)}
                      fill="#00d9ff"
                      fillOpacity={0.08 + cell.intensity * 0.16}
                      stroke="#33e9ff"
                      strokeOpacity="0.28"
                      animate={{ r: [cell.radius, cell.radius + 18, cell.radius] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  ))}

                {activeLayers.drainage &&
                  mapAssets.drainage.map((line) => (
                    <motion.polyline
                      key={line.id}
                      points={line.points}
                      fill="none"
                      stroke="#00d9ff"
                      strokeOpacity={0.32 + line.intensity * 0.4}
                      strokeWidth="4"
                      strokeDasharray="10 10"
                      animate={{ strokeDashoffset: [0, -40] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    />
                  ))}

                {activeLayers.sewage &&
                  mapAssets.sewage.map((line) => (
                    <motion.polyline
                      key={line.id}
                      points={line.points}
                      fill="none"
                      stroke="#ef4444"
                      strokeOpacity={0.4 + line.intensity * 0.45}
                      strokeWidth="5"
                      strokeDasharray="6 12"
                      animate={{ strokeDashoffset: [0, -36] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                    />
                  ))}

                {activeLayers.industrial &&
                  mapAssets.industrial.map((site) => (
                    <motion.g key={site.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      <rect x={site.x - 16} y={site.y - 16} width="32" height="32" rx="8" fill="#a855f7" fillOpacity="0.22" stroke="#d8b4fe" />
                      <text x={site.x + 24} y={site.y + 5} fill="#d8b4fe" fontSize="13" fontWeight="800">
                        {site.load}%
                      </text>
                    </motion.g>
                  ))}

                {demoZones.map((zone) => {
                  const pos = zoneMapPositions[zone.id]
                  const color = zoneColor(zone)
                  const adjustedPollution = Math.min(98, zone.pollutionLevel * frame.pollutionMultiplier)
                  const selected = selectedZone.id === zone.id
                  return (
                    <motion.g
                      key={zone.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedZoneId(zone.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') setSelectedZoneId(zone.id)
                      }}
                      className="cursor-pointer"
                    >
                      {activeLayers.heatmap && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r={34 + adjustedPollution * 0.68}
                          fill={color}
                          fillOpacity={0.1 + adjustedPollution / 600}
                          stroke={color}
                          strokeOpacity={selected ? 0.9 : 0.35}
                          strokeWidth={selected ? 3 : 1.5}
                          animate={{ r: [34 + adjustedPollution * 0.58, 42 + adjustedPollution * 0.68, 34 + adjustedPollution * 0.58] }}
                          transition={{ duration: 2.6, repeat: Infinity }}
                        />
                      )}
                      <circle cx={pos.x} cy={pos.y} r={selected ? 10 : 7} fill={color} stroke="white" strokeOpacity="0.7" />
                      <text x={pos.x + 14} y={pos.y + 5} fill="white" fontSize="14" fontWeight="900">
                        {zone.id}
                      </text>
                    </motion.g>
                  )
                })}
              </svg>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedZone.id}
                  className="absolute bottom-5 left-5 z-20 w-[min(440px,calc(100%-40px))] rounded-3xl border border-white/10 bg-navy/102 p-5 backdrop-blur-xl"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 18 }}
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.22em] text-accent">{selectedZone.id}</p>
                      <h2 className="mt-1 text-2xl font-black text-white">{selectedZone.name}</h2>
                    </div>
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Pollution', value: `${Math.round(selectedZone.pollutionLevel * frame.pollutionMultiplier)}%` },
                      { label: 'Quality', value: `${selectedZone.waterQuality}%` },
                      { label: 'Oxygen', value: selectedZone.dissolvedOxygen.toFixed(1) },
                    ].map((item) => (
                      <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <p className="text-xs text-white/50">{item.label}</p>
                        <p className="mt-1 font-black text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </section>

            <aside className="space-y-5">
              <section className="glass-panel rounded-3xl p-5">
                <div className="mb-4 flex items-center gap-3">
                  <MapPin className="text-accent" size={22} />
                  <h2 className="text-lg font-black text-white">Zone Details</h2>
                </div>
                <div className="space-y-3">
                  {demoZones.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`w-full rounded-2xl border p-3 text-left transition ${
                        selectedZone.id === zone.id
                          ? 'border-accent/40 bg-accent/10'
                          : 'border-white/10 bg-white/5 hover:border-accent/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-black text-white">{zone.name}</span>
                        <span className="text-sm font-black" style={{ color: zoneColor(zone) }}>
                          {zone.pollutionLevel.toFixed(0)}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-white/50">{zone.id}</p>
                    </button>
                  ))}
                </div>
              </section>

              <section className="glass-panel rounded-3xl p-5">
                <h2 className="mb-4 text-lg font-black text-white">Legend</h2>
                <div className="space-y-3">
                  {[
                    { color: '#10b981', label: 'Optimal' },
                    { color: '#00d9ff', label: 'Moderate' },
                    { color: '#f59e0b', label: 'Warning' },
                    { color: '#ef4444', label: 'Critical' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-bold text-white/70">{item.label}</span>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </motion.div>
  )
}
