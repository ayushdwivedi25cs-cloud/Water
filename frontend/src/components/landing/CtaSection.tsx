'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CalendarCheck, ChevronRight, Map, ShieldCheck } from 'lucide-react'
import { scrollReveal, staggerItem } from '@animations/index'

export default function CtaSection() {
  return (
    <section id="impact" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{
          background: [
            'linear-gradient(120deg, rgba(0,217,255,0.16), rgba(168,85,247,0.1), rgba(16,185,129,0.12))',
            'linear-gradient(120deg, rgba(16,185,129,0.16), rgba(0,217,255,0.1), rgba(168,85,247,0.12))',
            'linear-gradient(120deg, rgba(0,217,255,0.16), rgba(168,85,247,0.1), rgba(16,185,129,0.12))',
          ],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div variants={scrollReveal} whileInView="whileInView" initial="initial" viewport={{ once: true }}>
          <p className="mb-5 text-sm font-black uppercase tracking-[0.28em] text-accent">Operational impact</p>
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Turn lake data into fast, defensible environmental action.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            EcoPulse gives agencies a shared command surface for alerts, forecasts, GIS layers, citizen communication,
            and intervention planning.
          </p>
        </motion.div>

        <motion.div variants={staggerItem} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/dashboard">
            <motion.span
              className="button-sheen flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-light px-8 py-4 font-black text-navy shadow-glow"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              Start Command Center
              <ChevronRight size={18} />
            </motion.span>
          </Link>
          <Link href="/map">
            <motion.span
              className="flex items-center justify-center gap-2 rounded-full border border-accent/40 bg-white/5 px-8 py-4 font-black text-accent backdrop-blur-xl"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              View GIS Layers
              <Map size={18} />
            </motion.span>
          </Link>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { title: 'Authority ready', text: 'Role-based controls, thresholds, alert acknowledgement, and audit history.', icon: ShieldCheck },
            { title: 'Demo scheduled', text: 'The Schedule Demo action opens the live command center in demo mode.', icon: CalendarCheck },
            { title: 'Public explainability', text: 'Every alert includes likely causes and a plain-language recommended response.', icon: ChevronRight },
          ].map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                className="glass-panel rounded-2xl p-6 text-left"
                whileHover={{ y: -4, borderColor: 'rgba(51,233,255,0.42)' }}
              >
                <Icon className="text-accent" size={24} />
                <h3 className="mt-5 text-lg font-black text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
