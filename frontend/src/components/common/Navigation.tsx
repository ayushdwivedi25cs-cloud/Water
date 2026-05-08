'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, Camera, Map, Menu, ShieldCheck, Sparkles, Waves, X } from 'lucide-react'

const navItems = [
  { label: 'Features', href: '/#features' },
  { label: 'Platform', href: '/#platform' },
  { label: 'Impact', href: '/#impact' },
]

const appItems = [
  { label: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { label: 'Map', href: '/map', icon: Map },
  { label: 'Admin', href: '/admin', icon: ShieldCheck },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <motion.nav
      className={`fixed left-0 right-0 top-0 z-50 px-4 py-4 transition-all duration-300 sm:px-6 lg:px-8 ${
        isScrolled ? 'border-b border-white/10 bg-navy/100 backdrop-blur-xl' : 'bg-transparent'
      }`}
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="group flex items-center gap-3">
          <motion.span
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/40 bg-accent/20 text-accent shadow-glow-sm"
            whileHover={{ rotate: 8, scale: 1.04 }}
          >
            <Waves size={24} />
          </motion.span>
          <span className="leading-none">
            <span className="block text-lg font-black tracking-tight text-white">EcoPulse</span>
            <span className="block text-[11px] uppercase tracking-[0.24em] text-accent/100">Lake OS</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm font-medium text-white/70 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {appItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <motion.span
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${
                    active
                      ? 'border-accent/60 bg-accent/20 text-white shadow-glow-sm'
                      : 'border-white/10 bg-white/5 text-white/70 hover:border-accent/40 hover:text-white'
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Icon size={16} />
                  {item.label}
                </motion.span>
              </Link>
            )
          })}
          <Link href="/dashboard">
            <motion.span
              className="button-sheen ml-2 flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-light px-5 py-2 text-sm font-black text-navy shadow-glow"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Sparkles size={16} />
              Launch
            </motion.span>
          </Link>
        </div>

        <motion.button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-white/5 text-accent md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          whileTap={{ scale: 0.94 }}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mx-auto mt-4 max-w-7xl rounded-2xl border border-white/10 bg-navy/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
          >
            {[...navItems, ...appItems].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold text-white/75 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
