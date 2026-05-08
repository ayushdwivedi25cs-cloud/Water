'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { BellRing, Check, Info, ShieldAlert, TriangleAlert } from 'lucide-react'
import { useAppStore } from '@store/appStore'
import { alertService } from '@services/api'
import { chartAnimation } from '@animations/index'

const alertMeta = {
  critical: {
    icon: ShieldAlert,
    className: 'bg-red-500/10 border-red-400/30 text-red-100',
    chip: 'bg-red-400/20 text-red-200 border-red-400/30',
  },
  warning: {
    icon: TriangleAlert,
    className: 'bg-yellow-500/10 border-yellow-300/30 text-yellow-100',
    chip: 'bg-yellow-300/20 text-yellow-100 border-yellow-300/30',
  },
  info: {
    icon: Info,
    className: 'bg-blue-500/10 border-blue-300/30 text-blue-100',
    chip: 'bg-blue-300/20 text-blue-100 border-blue-300/30',
  },
}

export default function AlertsPanel() {
  const { alerts, setAlerts } = useAppStore()

  async function acknowledge(id: string) {
    await alertService.acknowledgeAlert(id)
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  return (
    <motion.section variants={chartAnimation} className="glass-panel rounded-3xl p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-400/10 text-red-200">
            <BellRing size={23} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Environmental Alerts</h2>
            <p className="text-sm text-white/50">Acknowledge and triage live incidents.</p>
          </div>
        </div>
        <motion.span
          className="rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-sm font-black text-red-200"
          animate={{ scale: alerts.length ? [1, 1.08, 1] : 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {alerts.length}
        </motion.span>
      </div>

      <div className="max-h-[440px] space-y-3 overflow-y-auto pr-1">
        {alerts.map((alert, index) => {
          const meta = alertMeta[alert.type]
          const Icon = meta.icon
          return (
            <motion.article
              key={alert.id}
              className={`rounded-2xl border p-4 ${meta.className}`}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="flex items-start gap-3">
                <Icon className="mt-0.5 shrink-0" size={20} />
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-black uppercase ${meta.chip}`}>
                      {alert.type}
                    </span>
                    <span className="text-xs text-white/50">{alert.timestamp}</span>
                  </div>
                  <p className="text-sm font-bold leading-6 text-white/102">{alert.message}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => acknowledge(alert.id)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-black text-white/70 transition hover:border-accent/40 hover:text-accent"
              >
                <Check size={14} />
                Acknowledge
              </button>
            </motion.article>
          )
        })}
      </div>

      {alerts.length === 0 && (
        <p className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-center text-sm text-emerald-200">
          All alerts acknowledged. Monitoring remains active.
        </p>
      )}
    </motion.section>
  )
}
