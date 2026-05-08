'use client'

import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { demoZones } from '@/data/mockData'
import type { TimelineFrame } from '@/data/mockData'
import { bengaluruLakes } from '@/data/bengaluruLakeData'

type LayerId = 'heatmap' | 'drainage' | 'sewage' | 'rainfall' | 'landUse' | 'industrial'

interface LeafletMapProps {
  activeLayers: Record<LayerId, boolean>
  selectedZoneId: string
  frame: TimelineFrame
  onSelectZone: (zoneId: string) => void
  litterReports?: Array<{ id: string; lat: number; lng: number; description: string }>
}

function zoneColor(p: number) {
  if (p >= 80) return '#ef4444'
  if (p >= 60) return '#f59e0b'
  if (p >= 40) return '#00d9ff'
  return '#10b981'
}

const drainageRoutes = [
  { id: 'D1', coords: [[12.983, 77.610], [12.978, 77.615], [12.976, 77.602]] as [number,number][], intensity: 0.7 },
  { id: 'D2', coords: [[12.974, 77.609], [12.970, 77.606], [12.969, 77.604]] as [number,number][], intensity: 0.6 },
]
const sewageRoutes = [
  { id: 'S1', coords: [[12.980, 77.595], [12.975, 77.598], [12.971, 77.596]] as [number,number][], intensity: 0.8 },
  { id: 'S2', coords: [[12.972, 77.610], [12.970, 77.607], [12.969, 77.604]] as [number,number][], intensity: 0.9 },
]
const industrialZones = [
  { center: [12.968, 77.593] as [number,number], name: 'Small Foundry Cluster', load: 63 },
  { center: [12.975, 77.612] as [number,number], name: 'Textile Wash Unit', load: 71 },
]

export default function LeafletMap({ activeLayers, selectedZoneId, frame, onSelectZone, litterReports = [] }: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const groups = useRef<Record<string, L.LayerGroup>>({})

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current, { center: [12.9716, 77.5946], zoom: 13, zoomControl: false, attributionControl: false })
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(map)
    L.control.zoom({ position: 'topright' }).addTo(map)
    const names = ['heatmap','drainage','sewage','rainfall','landUse','industrial','markers','litter','realLakes']
    names.forEach(n => { groups.current[n] = L.layerGroup().addTo(map) })
    mapRef.current = map
    return () => { map.remove(); mapRef.current = null }
  }, [])

  // Zone markers
  useEffect(() => {
    const g = groups.current.markers; if (!g) return; g.clearLayers()
    demoZones.forEach(zone => {
      const c = zoneColor(zone.pollutionLevel), sel = zone.id === selectedZoneId
      const m = L.circleMarker([zone.latitude, zone.longitude], { radius: sel ? 12 : 8, color: '#fff', weight: sel ? 3 : 1.5, fillColor: c, fillOpacity: 0.9 })
      m.bindTooltip(`<div style="font-family:Inter,sans-serif;padding:4px 0"><strong style="color:${c}">${zone.id}</strong> <span style="color:#94a3b8">${zone.name}</span><div style="margin-top:4px;font-size:11px;color:#cbd5e1">Pollution: <b style="color:${c}">${Math.round(zone.pollutionLevel)}%</b> · DO: <b>${zone.dissolvedOxygen.toFixed(1)}</b> · pH: <b>${zone.ph.toFixed(1)}</b></div></div>`, { direction: 'top', offset: [0,-10], className: 'eco-tooltip' })
      m.on('click', () => onSelectZone(zone.id))
      m.addTo(g)
    })
  }, [selectedZoneId, onSelectZone])

  // Heatmap
  useEffect(() => {
    const g = groups.current.heatmap; if (!g) return; g.clearLayers()
    if (!activeLayers.heatmap) return
    demoZones.forEach(zone => {
      const p = Math.min(98, zone.pollutionLevel * frame.pollutionMultiplier), c = zoneColor(zone.pollutionLevel)
      L.circle([zone.latitude, zone.longitude], { radius: 200 + p * 8, color: c, weight: 1, fillColor: c, fillOpacity: 0.1 + p / 400, interactive: false }).addTo(g)
    })
  }, [activeLayers.heatmap, frame])

  // Drainage
  useEffect(() => {
    const g = groups.current.drainage; if (!g) return; g.clearLayers()
    if (!activeLayers.drainage) return
    drainageRoutes.forEach(r => L.polyline(r.coords, { color: '#00d9ff', weight: 4, opacity: 0.3 + r.intensity * 0.4, dashArray: '10 10', interactive: false }).addTo(g))
  }, [activeLayers.drainage])

  // Sewage
  useEffect(() => {
    const g = groups.current.sewage; if (!g) return; g.clearLayers()
    if (!activeLayers.sewage) return
    sewageRoutes.forEach(r => L.polyline(r.coords, { color: '#ef4444', weight: 5, opacity: 0.4 + r.intensity * 0.45, dashArray: '6 12', interactive: false }).addTo(g))
  }, [activeLayers.sewage])

  // Rainfall
  useEffect(() => {
    const g = groups.current.rainfall; if (!g) return; g.clearLayers()
    if (!activeLayers.rainfall) return
    const cells = [{ lat: 12.978, lng: 77.600, r: 600, i: 0.52 },{ lat: 12.971, lng: 77.607, r: 800, i: 0.86 },{ lat: 12.965, lng: 77.598, r: 500, i: 0.42 }]
    cells.forEach(c => L.circle([c.lat, c.lng], { radius: c.r * (0.8 + frame.rainfall / 80), color: '#33e9ff', weight: 1, fillColor: '#00d9ff', fillOpacity: 0.08 + c.i * 0.16, interactive: false }).addTo(g))
  }, [activeLayers.rainfall, frame])

  // Industrial
  useEffect(() => {
    const g = groups.current.industrial; if (!g) return; g.clearLayers()
    if (!activeLayers.industrial) return
    industrialZones.forEach(z => {
      const m = L.circleMarker(z.center, { radius: 14, color: '#d8b4fe', weight: 2, fillColor: '#a855f7', fillOpacity: 0.3 })
      m.bindTooltip(`<strong style="color:#d8b4fe">${z.name}</strong><div style="color:#cbd5e1;font-size:11px">Load: <b style="color:#a855f7">${z.load}%</b></div>`, { direction: 'top', offset: [0,-16], className: 'eco-tooltip' })
      m.addTo(g)
    })
  }, [activeLayers.industrial])

  // Land use
  useEffect(() => {
    const g = groups.current.landUse; if (!g) return; g.clearLayers()
    if (!activeLayers.landUse) return
    const areas = [
      { coords: [[12.980,77.596],[12.980,77.606],[12.974,77.606],[12.974,77.596]] as [number,number][], i: 0.65 },
      { coords: [[12.976,77.608],[12.976,77.618],[12.970,77.618],[12.970,77.608]] as [number,number][], i: 0.42 },
      { coords: [[12.970,77.590],[12.970,77.600],[12.964,77.600],[12.964,77.590]] as [number,number][], i: 0.72 },
    ]
    areas.forEach(a => L.polygon(a.coords, { color: '#a855f7', weight: 1.5, fillColor: '#a855f7', fillOpacity: 0.08 + a.i * 0.12, interactive: false }).addTo(g))
  }, [activeLayers.landUse])

  // Real Bengaluru lake markers
  useEffect(() => {
    const g = groups.current.realLakes; if (!g) return; g.clearLayers()
    bengaluruLakes.forEach(lake => {
      const doR = lake.readings.find(r => r.parameter === 'Dissolved Oxygen')
      const phR = lake.readings.find(r => r.parameter === 'pH')
      const bodR = lake.readings.find(r => r.parameter === 'BOD')
      const sc = doR?.status === 'good' ? '#10b981' : (doR?.status === 'moderate' ? '#f59e0b' : '#ef4444')
      const m = L.circleMarker([lake.latitude, lake.longitude], { radius: 6, color: '#33e9ff', weight: 1, fillColor: sc, fillOpacity: 0.7 })
      m.bindTooltip(`<div style="font-family:Inter,sans-serif"><strong style="color:#33e9ff">${lake.name}</strong><div style="color:#64748b;font-size:10px">${lake.source}</div><div style="margin-top:4px;font-size:11px;color:#cbd5e1">DO: <b>${doR?.value} mg/L</b> · pH: <b>${phR?.value}</b> · BOD: <b>${bodR?.value} mg/L</b></div></div>`, { direction: 'top', offset: [0,-8], className: 'eco-tooltip' })
      m.addTo(g)
    })
  }, [])

  // Litter reports
  useEffect(() => {
    const g = groups.current.litter; if (!g) return; g.clearLayers()
    litterReports.forEach(r => {
      const icon = L.divIcon({ html: '<div style="width:28px;height:28px;border-radius:50%;background:rgba(245,158,11,0.9);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:14px;box-shadow:0 0 12px rgba(245,158,11,0.5)">📷</div>', iconSize: [28,28], iconAnchor: [14,14], className: '' })
      L.marker([r.lat, r.lng], { icon }).bindTooltip(`<strong style="color:#f59e0b">Litter Report</strong><p style="color:#cbd5e1;font-size:11px;margin-top:4px">${r.description}</p>`, { direction: 'top', offset: [0,-18], className: 'eco-tooltip' }).addTo(g)
    })
  }, [litterReports])

  // Fly to selected
  useEffect(() => {
    if (!mapRef.current) return
    const zone = demoZones.find(z => z.id === selectedZoneId)
    if (zone) mapRef.current.flyTo([zone.latitude, zone.longitude], 15, { duration: 0.8 })
  }, [selectedZoneId])

  return (
    <>
      <style>{`.eco-tooltip{background:rgba(15,23,42,0.95)!important;border:1px solid rgba(51,233,255,0.3)!important;border-radius:12px!important;padding:10px 14px!important;box-shadow:0 8px 32px rgba(0,0,0,0.4)!important;color:#e2e8f0!important;font-family:Inter,sans-serif!important}.leaflet-control-zoom a{background:rgba(15,23,42,0.9)!important;color:#00d9ff!important;border-color:rgba(51,233,255,0.2)!important;font-weight:800!important}.leaflet-control-zoom a:hover{background:rgba(0,217,255,0.15)!important}`}</style>
      <div ref={containerRef} className="absolute inset-0 z-0" style={{ borderRadius: 'inherit' }} />
    </>
  )
}
