'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  BrainCircuit,
  CloudRain,
  GitBranch,
  Layers3,
  LineChart,
  MapPinned,
  ShieldAlert,
} from 'lucide-react'
import { scrollReveal, staggerContainer, staggerItem } from '@animations/index'

const features = [
  {
    icon: Activity,
    title: 'Real-Time Monitoring',
    description: 'Live water quality, rainfall, runoff, oxygen, pH, turbidity, and sewage telemetry.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Prediction Engine',
    description: 'Forecasts contamination risk and explains why each lake zone changes over time.',
  },
  {
    icon: MapPinned,
    title: 'Interactive GIS Map',
    description: 'Animated pollution heatmaps, drainage networks, sewage layers, and industrial signals.',
  },
  {
    icon: GitBranch,
    title: 'Correlation Analysis',
    description: 'Finds relationships between rainfall, land use, population density, and pollution spikes.',
  },
  {
    icon: ShieldAlert,
    title: 'Smart Alert System',
    description: 'Prioritized environmental alerts with severity, likely cause, and recommended response.',
  },
  {
    icon: Layers3,
    title: 'Zone Intelligence',
    description: 'Compares health, risk, pollutant drivers, and response urgency across lake micro-zones.',
  },
  {
    icon: CloudRain,
    title: 'Rainfall Impact Model',
    description: 'Shows how seasonal rain and blocked drains create localized contamination plumes.',
  },
  {
    icon: LineChart,
    title: 'Health Score System',
    description: 'Turns complex metrics into a clear score for authorities, analysts, and citizens.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-16 max-w-3xl"
          variants={scrollReveal}
          whileInView="whileInView"
          initial="initial"
          viewport={{ once: true }}
        >
          <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-accent">Command capabilities</p>
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            A complete environmental intelligence stack.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/70">
            Built for spatial analysis, predictive operations, public accountability, and fast environmental response.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.article
                key={feature.title}
                variants={staggerItem}
                className={`glass-panel group min-h-[230px] rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 ${
                  index === 1 || index === 2 ? 'md:col-span-1 xl:col-span-2' : ''
                }`}
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent shadow-glow-sm">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-black text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{feature.description}</p>
                <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent via-accent-purple to-accent-emerald"
                    initial={{ width: '22%' }}
                    whileInView={{ width: `${55 + index * 5}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: index * 0.04 }}
                  />
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
