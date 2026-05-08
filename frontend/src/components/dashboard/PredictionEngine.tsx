'use client'

import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BrainCircuit, Play, RefreshCcw, ShieldAlert } from 'lucide-react'
import { predictionService } from '@services/api'
import { LakeZone, Prediction } from '@/types'
import { predictionSeries } from '@/data/mockData'

interface PredictionEngineProps {
  selectedZone: LakeZone
  predictions: Prediction[]
}

export default function PredictionEngine({ selectedZone, predictions }: PredictionEngineProps) {
  const [horizon, setHorizon] = useState(7)
  const [running, setRunning] = useState(false)
  const [localSeries, setLocalSeries] = useState(predictionSeries)

  const selectedPrediction = useMemo(
    () => predictions.find((prediction) => prediction.zone_id === selectedZone.id) ?? predictions[0],
    [predictions, selectedZone.id]
  )

  async function runForecast() {
    setRunning(true)
    const response = await predictionService.predictZone(selectedZone.id, horizon)
    const points = Array.isArray(response?.predictions)
      ? response.predictions.map((point: any, index: number) => ({
          day: index === 0 ? '+1d' : `+${index + 1}d`,
          pollution: Math.round(point.predicted_pollution ?? selectedZone.pollutionLevel + index * 2),
          risk: Math.round((point.predicted_pollution ?? selectedZone.pollutionLevel + index * 2) + 4),
          rainfall: Math.max(8, 30 - index * 2),
        }))
      : predictionSeries

    setLocalSeries(points)
    setRunning(false)
  }

  return (
    <section className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
            <BrainCircuit size={23} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">AI Prediction Engine</h2>
            <p className="text-sm text-white/50">Forecasting {selectedZone.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {[3, 7, 14].map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => setHorizon(days)}
              className={`rounded-full px-3 py-2 text-xs font-black transition ${
                horizon === days ? 'bg-accent text-navy' : 'border border-white/10 bg-white/5 text-white/60'
              }`}
            >
              {days}d
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_260px]">
        <div className="h-72 rounded-2xl border border-white/10 bg-navy/50 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={localSeries}>
              <defs>
                <linearGradient id="predictionPollution" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="predictionRisk" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="rgba(255,255,255,0.4)" tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.35)" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(15,23,42,0.94)',
                  border: '1px solid rgba(51,233,255,0.2)',
                  borderRadius: 16,
                  color: 'white',
                }}
              />
              <Area type="monotone" dataKey="pollution" stroke="#00d9ff" fill="url(#predictionPollution)" strokeWidth={3} />
              <Area type="monotone" dataKey="risk" stroke="#ef4444" fill="url(#predictionRisk)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="mb-5 flex items-center gap-3">
            <ShieldAlert className="text-red-300" size={22} />
            <div>
              <p className="text-sm font-black text-white">Risk verdict</p>
              <p className="text-xs uppercase tracking-[0.18em] text-red-200">{selectedPrediction?.risk_level ?? 'medium'}</p>
            </div>
          </div>
          <p className="text-4xl font-black text-accent">
            {Math.round(selectedPrediction?.predicted_pollution ?? selectedZone.pollutionLevel)}%
          </p>
          <p className="mt-2 text-sm leading-6 text-white/60">
            Confidence {(Number(selectedPrediction?.confidence ?? 0.86) * 100).toFixed(0)}%. The model weights rainfall,
            sewage overflow, oxygen drop, and recent turbidity.
          </p>
          <motion.button
            type="button"
            onClick={runForecast}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 font-black text-navy"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            {running ? <RefreshCcw className="animate-spin" size={17} /> : <Play size={17} />}
            {running ? 'Running Model' : 'Run Forecast'}
          </motion.button>
        </div>
      </div>
    </section>
  )
}
