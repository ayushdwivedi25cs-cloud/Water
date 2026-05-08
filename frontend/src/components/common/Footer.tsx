'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Waves } from 'lucide-react'
import { staggerContainer, staggerItem } from '@animations/index'

const groups = [
  {
    title: 'Platform',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'GIS Map', href: '/map' },
      { label: 'Admin Center', href: '/admin' },
    ],
  },
  {
    title: 'Intelligence',
    links: [
      { label: 'Predictions', href: '/dashboard' },
      { label: 'Alerts', href: '/dashboard' },
      { label: 'Correlations', href: '/dashboard' },
      { label: 'AI Assistant', href: '/dashboard' },
    ],
  },
  {
    title: 'Deployment',
    links: [
      { label: 'API Docs', href: 'http://localhost:8000/docs' },
      { label: 'Architecture', href: '/#platform' },
      { label: 'Security', href: '/admin' },
      { label: 'Monitoring', href: '/dashboard' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy/105 backdrop-blur-xl">
      <div className="px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-7xl"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_2fr]">
            <motion.div variants={staggerItem}>
              <Link href="/" className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/40 bg-accent/20 text-accent">
                  <Waves size={24} />
                </span>
                <span>
                  <span className="block text-xl font-black text-white">EcoPulse</span>
                  <span className="block text-xs uppercase tracking-[0.26em] text-accent/70">Urban Lake OS</span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-6 text-white/60">
                AI-powered environmental intelligence for urban lakes, stormwater systems, and climate response teams.
              </p>
              <div className="mt-6 flex gap-3">
                {[
                  { label: 'Mail', icon: Mail, href: 'mailto:hello@ecopulse.local' },
                  { label: 'LinkedIn', icon: Linkedin, href: '#' },
                  { label: 'GitHub', icon: Github, href: '#' },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:border-accent/40 hover:text-accent"
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {groups.map((group) => (
                <motion.div key={group.title} variants={staggerItem}>
                  <h4 className="text-sm font-black uppercase tracking-[0.2em] text-white/50">{group.title}</h4>
                  <ul className="mt-4 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="text-sm text-white/60 transition hover:text-accent">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
            <p>Copyright 2026 EcoPulse. All rights reserved.</p>
            <p>Built for hackathon-grade climate intelligence demos.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
