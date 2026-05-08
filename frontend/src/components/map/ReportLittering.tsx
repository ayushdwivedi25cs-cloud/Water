'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, ImagePlus, MapPin, Send, Trash2, Upload, X } from 'lucide-react'
import { demoZones } from '@/data/mockData'

export interface LitterReport {
  id: string
  imageData: string
  zoneId: string
  description: string
  lat: number
  lng: number
  timestamp: string
}

interface ReportLitteringProps {
  isOpen: boolean
  onClose: () => void
  onReportAdded: (report: LitterReport) => void
  reports: LitterReport[]
}

const STORAGE_KEY = 'ecopulse_litter_reports'

export function loadReportsFromStorage(): LitterReport[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch { return [] }
}

export function saveReportsToStorage(reports: LitterReport[]) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports.slice(0, 20)))
  } catch { /* storage full */ }
}

export default function ReportLittering({ isOpen, onClose, onReportAdded, reports }: ReportLitteringProps) {
  const [imageData, setImageData] = useState<string | null>(null)
  const [zoneId, setZoneId] = useState(demoZones[0].id)
  const [description, setDescription] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    if (file.size > 5 * 1024 * 1024) { alert('Image must be under 5 MB'); return }
    const reader = new FileReader()
    reader.onload = (e) => setImageData(e.target?.result as string)
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }, [handleFile])

  const handleSubmit = async () => {
    if (!imageData || !description.trim()) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 800))
    const zone = demoZones.find(z => z.id === zoneId) ?? demoZones[0]
    const report: LitterReport = {
      id: `LR-${Date.now()}`,
      imageData,
      zoneId,
      description: description.trim(),
      lat: zone.latitude + (Math.random() - 0.5) * 0.004,
      lng: zone.longitude + (Math.random() - 0.5) * 0.004,
      timestamp: new Date().toISOString(),
    }
    onReportAdded(report)
    setImageData(null); setDescription(''); setSubmitting(false); setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2500)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[60] flex items-start justify-end bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <motion.div
          className="m-4 mt-20 w-full max-w-[480px] overflow-y-auto rounded-3xl border border-white/10 bg-[#0c1424]/95 p-6 shadow-2xl backdrop-blur-xl"
          style={{ maxHeight: 'calc(100vh - 100px)' }}
          initial={{ x: 500, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 500, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        >
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
                <Camera size={20} />
              </span>
              <div>
                <h2 className="text-lg font-black text-white">Report Littering</h2>
                <p className="text-xs text-white/50">Upload a photo of waste near a lake</p>
              </div>
            </div>
            <button onClick={onClose} className="rounded-full p-2 text-white/40 hover:bg-white/10 hover:text-white">
              <X size={20} />
            </button>
          </div>

          {/* Success toast */}
          <AnimatePresence>
            {showSuccess && (
              <motion.div
                className="mb-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center text-sm font-bold text-emerald-400"
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              >
                ✅ Report submitted successfully! It will appear on the map.
              </motion.div>
            )}
          </AnimatePresence>

          {/* Upload area */}
          <div
            className={`group relative mb-5 flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition ${
              dragOver ? 'border-accent bg-accent/10' : imageData ? 'border-white/20 bg-white/5' : 'border-white/15 bg-white/[0.03] hover:border-accent/40'
            }`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]) }} />
            {imageData ? (
              <div className="relative w-full">
                <img src={imageData} alt="Preview" className="max-h-[240px] w-full rounded-xl object-cover" />
                <button
                  onClick={(e) => { e.stopPropagation(); setImageData(null) }}
                  className="absolute right-2 top-2 rounded-full bg-red-500/80 p-1.5 text-white hover:bg-red-500"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 p-8 text-center">
                <div className="rounded-2xl bg-white/10 p-4">
                  <ImagePlus size={32} className="text-accent/60" />
                </div>
                <p className="text-sm font-bold text-white/60">Drop an image here or click to browse</p>
                <p className="text-xs text-white/30">JPG, PNG, WebP · Max 5 MB</p>
              </div>
            )}
          </div>

          {/* Zone selector */}
          <div className="mb-4">
            <label className="mb-2 flex items-center gap-2 text-sm font-bold text-white/60">
              <MapPin size={14} className="text-accent" /> Nearest Zone
            </label>
            <select
              value={zoneId} onChange={(e) => setZoneId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white outline-none focus:border-accent/50"
            >
              {demoZones.map(z => <option key={z.id} value={z.id}>{z.id} — {z.name}</option>)}
            </select>
          </div>

          {/* Description */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-bold text-white/60">Description</label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the littering you observed..."
              rows={3}
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-accent/50"
            />
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!imageData || !description.trim() || submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-light py-3.5 text-sm font-black text-navy shadow-glow-sm transition disabled:opacity-40 disabled:shadow-none hover:shadow-glow"
          >
            {submitting ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-navy border-t-transparent" /> : <Send size={16} />}
            {submitting ? 'Submitting...' : 'Submit Report'}
          </button>

          {/* Recent reports gallery */}
          {reports.length > 0 && (
            <div className="mt-8">
              <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-accent/80">
                Recent Reports ({reports.length})
              </h3>
              <div className="space-y-3">
                {reports.slice(0, 6).map(r => (
                  <div key={r.id} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <img src={r.imageData} alt="" className="h-16 w-16 flex-shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-accent">{r.zoneId}</span>
                        <span className="text-xs text-white/30">{new Date(r.timestamp).toLocaleDateString()}</span>
                      </div>
                      <p className="mt-1 truncate text-xs text-white/60">{r.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
