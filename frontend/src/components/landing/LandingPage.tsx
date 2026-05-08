'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ecoPulseAnimations, staggerContainer, staggerItem, scrollReveal } from '@animations/index'
import Navigation from '@components/common/Navigation'
import HeroSection from './HeroSection'
import FeaturesSection from './FeaturesSection'
import DemoSection from './DemoSection'
import CtaSection from './CtaSection'
import Footer from '@components/common/Footer'

export default function LandingPage() {
  const containerRef = useRef(null)

  return (
    <motion.div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-navy via-navy-light to-navy"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{
            background: 'radial-gradient(circle, #00d9ff 0%, transparent 70%)',
          }}
        />
        <motion.div
          className="absolute -bottom-1/2 -left-1/2 w-full h-full rounded-full blur-3xl opacity-20"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          style={{
            background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <motion.div
        className="relative z-10"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Hero Section */}
        <HeroSection />

        {/* Features Section */}
        <FeaturesSection />

        {/* Demo Section */}
        <DemoSection />

        {/* CTA Section */}
        <CtaSection />
      </motion.div>

      {/* Footer */}
      <Footer />
    </motion.div>
  )
}
