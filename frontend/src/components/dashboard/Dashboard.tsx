'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Activity,
  CloudRain,
  Droplets,
  Map,
  RadioTower,
  RefreshCcw,
  ShieldAlert,
  Waves,
} from 'lucide-react'
import Navigation from '@components/common/Navigation'
import { useAppStore } from '@store/appStore'
import { dashboardService } from '@services/api'
import { staggerContainer, staggerItem } from '@animations/index'
import EnvironmentalMetricsCard from './EnvironmentalMetricsCard'
import PollutionChart from './PollutionChart'
import ZoneAnalytics from './ZoneAnalytics'
import AlertsPanel from './AlertsPanel'
import HealthScoreWidget from './HealthScoreWidget'
import PredictionEngine from './PredictionEngine'
import CorrelationPanel from './CorrelationPanel'
import InsightsPanel from './InsightsPanel'
import AIAssistant from './AIAssistant'
import AdminControlCenter from './AdminControlCenter'
import WaterQualityData from './WaterQualityData'

function SkeletonDashboard() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="loading-skeleton h-40 rounded-3xl border border-white/10" />
      ))}
    </div>
  )
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [chartMode, setChartMode] = useState<'trend' | 'rainfall'>('trend')
  const [activeWorkspace, setActiveWorkspace] = useState<'overview' | 'forecast' | 'admin'>('overview')
  const [refreshing, setRefreshing] = useState(false)
  const { zones, metrics, alerts, predictions, setZones, setMetrics, setAlerts, setPredictions } = useAppStore()
  const [selectedZoneId, setSelectedZoneId] = useState('Z-03')

  async function loadDashboard(showRefresh = false) {
    if (showRefresh) setRefreshing(true)
    setLoading(!showRefresh)
    const data = await dashboardService.getDashboardData()
    setZones(data.zones)
    setMetrics(data.metrics)
    setAlerts(data.alerts)
    setPredictions(data.predictions)
    setSelectedZoneId((current) => data.zones.some((zone) => zone.id === current) ? current : data.zones[0]?.id ?? 'Z-03')
    setLoading(false)
    setRefreshing(false)
  }

  useEffect(() => {
    void loadDashboard()
  }, [])

  const selectedZone = useMemo(
    () => zones.find((zone) => zone.id === selectedZoneId) ?? zones[0],
    [selectedZoneId, zones]
  )

  const averageHealth = useMemo(
    () => Math.round(zones.reduce((sum, zone) => sum + zone.waterQuality, 0) / Math.max(zones.length, 1)),
    [zones]
  )

  if (loading || !selectedZone || !metrics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#030712] via-navy to-[#07111f] px-4 pb-16 pt-28 text-white sm:px-6 lg:px-8">
        <Navigation />
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 h-24 rounded-3xl border border-white/10 bg-white/5" />
          <SkeletonDashboard />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-[#030712] via-navy to-[#07111f] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Navigation />
      <div className="fixed inset-0 z-0 ambient-grid opacity-30" />
      <motion.div
        className="fixed inset-x-0 top-0 z-0 h-[520px] opacity-80"
        animate={{
          background: [
            'radial-gradient(circle at 22% 14%, rgba(0,217,255,0.24), transparent 38%), radial-gradient(circle at 82% 16%, rgba(168,85,247,0.14), transparent 34%)',
            'radial-gradient(circle at 30% 18%, rgba(16,185,129,0.2), transparent 38%), radial-gradient(circle at 76% 22%, rgba(0,217,255,0.17), transparent 34%)',
            'radial-gradient(circle at 22% 14%, rgba(0,217,255,0.24), transparent 38%), radial-gradient(circle at 82% 16%, rgba(168,85,247,0.14), transparent 34%)',
          ],
        }}
        transition={{ duration: 16, repeat: Infinity }}
      />

      <main className="relative z-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.header
            className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.div variants={staggerItem}>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-accent">Urban Lake Health Intelligence</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                Environmental Command Center
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-white/70">
                Real-time monitoring, GIS context, AI forecasts, correlation analysis, and response operations in one
                cinematic control surface.
              </p>
            </motion.div>

            <motion.div variants={staggerItem} className="flex flex-wrap gap-3">
              <Link href="/map">
                <span className="flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-3 text-sm font-black text-accent transition hover:bg-accent/20">
                  <Map size={17} />
                  Live GIS Map
                </span>
              </Link>
              <motion.button
                type="button"
                onClick={() => loadDashboard(true)}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-black text-white/70 transition hover:border-accent/40 hover:text-white"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <RefreshCcw className={refreshing ? 'animate-spin' : ''} size={17} />
                Refresh
              </motion.button>
            </motion.div>
          </motion.header>

          <div className="mb-8 flex flex-wrap gap-2 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl">
            {[
              { id: 'overview' as const, label: 'Dashboard' },
              { id: 'forecast' as const, label: 'Prediction Lab' },
              { id: 'admin' as const, label: 'Admin Controls' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWorkspace(item.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-black transition ${
                  activeWorkspace === item.id ? 'bg-accent text-navy shadow-glow-sm' : 'text-white/60 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeWorkspace !== 'admin' && (
            <>
              <motion.div
                className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                <EnvironmentalMetricsCard
                  label="Water Quality Index"
                  value={metrics.waterQuality.toFixed(1)}
                  unit="%"
                  trend="up"
                  icon={<Droplets size={24} />}
                />
                <EnvironmentalMetricsCard
                  label="Pollution Pressure"
                  value={metrics.pollutionLevel.toFixed(1)}
                  unit="%"
                  trend="warning"
                  icon={<ShieldAlert size={24} />}
                />
                <EnvironmentalMetricsCard
                  label="Rainfall Runoff"
                  value={metrics.runoff.toFixed(0)}
                  unit="%"
                  trend="up"
                  icon={<CloudRain size={24} />}
                />
                <EnvironmentalMetricsCard
                  label="Active Sensors"
                  value={(zones.length * 8).toString()}
                  unit="nodes"
                  trend="stable"
                  icon={<RadioTower size={24} />}
                />
              </motion.div>

              <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_380px]">
                <PollutionChart selectedZone={selectedZone} mode={chartMode} onModeChange={setChartMode} />
                <HealthScoreWidget selectedZone={selectedZone} overallScore={averageHealth} />
              </section>
            </>
          )}

          {activeWorkspace === 'overview' && (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_410px]">
              <div className="space-y-5">
                <ZoneAnalytics zones={zones} selectedZoneId={selectedZone.id} onSelectZone={setSelectedZoneId} />
                <PredictionEngine selectedZone={selectedZone} predictions={predictions} />
                <CorrelationPanel />
                <WaterQualityData />
              </div>
              <div className="space-y-5">
                <AlertsPanel />
                <InsightsPanel selectedZone={selectedZone} />
                <AIAssistant selectedZone={selectedZone} />
              </div>
            </div>
          )}

          {activeWorkspace === 'forecast' && (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_410px]">
              <div className="space-y-5">
                <PredictionEngine selectedZone={selectedZone} predictions={predictions} />
                <CorrelationPanel />
                <ZoneAnalytics zones={zones} selectedZoneId={selectedZone.id} onSelectZone={setSelectedZoneId} />
              </div>
              <div className="space-y-5">
                <InsightsPanel selectedZone={selectedZone} />
                <AIAssistant selectedZone={selectedZone} />
              </div>
            </div>
          )}

          {activeWorkspace === 'admin' && <AdminControlCenter />}

          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              { label: 'Sewage impact', value: `${metrics.sewageOverflow.toFixed(0)}%`, icon: Waves },
              { label: 'Industrial load', value: `${metrics.industrialActivity.toFixed(0)}%`, icon: Activity },
              { label: 'Critical alerts', value: String(alerts.filter((alert) => alert.type === 'critical').length), icon: ShieldAlert },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="glass-panel rounded-2xl p-5">
                  <Icon className="text-accent" size={22} />
                  <p className="mt-4 text-3xl font-black text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-white/50">{item.label}</p>
                </div>
              )
            })}
          </section>
        </div>
      </main>
    </motion.div>
  )
}
