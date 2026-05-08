import { create } from 'zustand'
import { LakeZone, EnvironmentalMetrics, Prediction, Alert, MapLayer } from '@/types'

interface AppStore {
  // UI State
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void

  // Data State
  zones: LakeZone[]
  setZones: (zones: LakeZone[]) => void

  selectedZone: LakeZone | null
  setSelectedZone: (zone: LakeZone | null) => void

  metrics: EnvironmentalMetrics | null
  setMetrics: (metrics: EnvironmentalMetrics) => void

  predictions: Prediction[]
  setPredictions: (predictions: Prediction[]) => void

  alerts: Alert[]
  setAlerts: (alerts: Alert[]) => void

  // Map State
  mapLayers: MapLayer[]
  addMapLayer: (layer: MapLayer) => void
  removeMapLayer: (layerId: string) => void
  updateMapLayer: (layerId: string, layer: Partial<MapLayer>) => void

  // Loading States
  isLoading: boolean
  setIsLoading: (loading: boolean) => void

  // Error State
  error: string | null
  setError: (error: string | null) => void
}

export const useAppStore = create<AppStore>((set) => ({
  sidebarOpen: true,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  zones: [],
  setZones: (zones) => set({ zones }),

  selectedZone: null,
  setSelectedZone: (zone) => set({ selectedZone: zone }),

  metrics: null,
  setMetrics: (metrics) => set({ metrics }),

  predictions: [],
  setPredictions: (predictions) => set({ predictions }),

  alerts: [],
  setAlerts: (alerts) => set({ alerts }),

  mapLayers: [],
  addMapLayer: (layer) =>
    set((state) => ({
      mapLayers: [...state.mapLayers, layer],
    })),
  removeMapLayer: (layerId) =>
    set((state) => ({
      mapLayers: state.mapLayers.filter((l) => l.id !== layerId),
    })),
  updateMapLayer: (layerId, layer) =>
    set((state) => ({
      mapLayers: state.mapLayers.map((l) =>
        l.id === layerId ? { ...l, ...layer } : l
      ),
    })),

  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),

  error: null,
  setError: (error) => set({ error }),
}))
