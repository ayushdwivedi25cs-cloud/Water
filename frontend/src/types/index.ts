// Type definitions for the application

export interface LakeZone {
  id: string
  name: string
  latitude: number
  longitude: number
  area: number
  pollutionLevel: number
  waterQuality: number
  ph: number
  dissolvedOxygen: number
  turbidity: number
  temperature: number
  timestamp: string
  historicalData?: PollutionRecord[]
}

export interface PollutionRecord {
  timestamp: string
  value: number
  zone_id: string
  pollution_type: string
}

export interface EnvironmentalMetrics {
  waterQuality: number
  pollutionLevel: number
  rainfall: number
  runoff: number
  sewageOverflow: number
  industrialActivity: number
  populationDensity: number
  landUseChanges: number
}

export interface Prediction {
  zone_id: string
  timestamp: string
  predicted_pollution: number
  confidence: number
  risk_level: string
  recommendations: string[]
}

export interface Alert {
  id: string
  zone_id: string
  type: 'critical' | 'warning' | 'info'
  message: string
  timestamp: string
  metadata: Record<string, any>
}

export interface DashboardData {
  zones: LakeZone[]
  metrics: EnvironmentalMetrics
  predictions: Prediction[]
  alerts: Alert[]
  healthScore: number
}

export interface MapLayer {
  id: string
  name: string
  type: 'heatmap' | 'geojson' | 'circle' | 'line'
  visible: boolean
  opacity: number
  data?: any
}

export interface UserProfile {
  id: string
  email: string
  name: string
  role: 'admin' | 'analyst' | 'viewer'
  preferences: {
    theme: 'light' | 'dark'
    notifications: boolean
    units: 'metric' | 'imperial'
  }
}

export interface APIResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
