import axios, { AxiosInstance } from 'axios'
import { Alert, DashboardData, EnvironmentalMetrics, LakeZone, Prediction } from '@/types'
import {
  demoAlerts,
  demoMetrics,
  demoPredictions,
  demoZones,
  generateAssistantReply,
  getDemoDashboardData,
  mapAssets,
} from '@/data/mockData'

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 4000,
})

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

function unwrap<T = any>(payload: any): T {
  return payload?.data ?? payload
}

async function withFallback<T>(request: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await request()
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('EcoPulse API fallback activated:', error)
    }
    return fallback
  }
}

function toNumber(value: any, fallback = 0) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

function normalizeZone(zone: any, index = 0): LakeZone {
  const fallback = demoZones[index % demoZones.length]
  const pollutionLevel = toNumber(
    zone.pollutionLevel ?? zone.pollution_level ?? zone.total_suspended_solids,
    fallback.pollutionLevel
  )
  const waterQuality = toNumber(zone.waterQuality ?? zone.water_quality, Math.max(0, 100 - pollutionLevel))

  return {
    id: String(zone.id ?? fallback.id),
    name: String(zone.name ?? fallback.name),
    latitude: toNumber(zone.latitude, fallback.latitude),
    longitude: toNumber(zone.longitude, fallback.longitude),
    area: toNumber(zone.area, fallback.area),
    pollutionLevel,
    waterQuality,
    ph: toNumber(zone.ph, fallback.ph),
    dissolvedOxygen: toNumber(zone.dissolvedOxygen ?? zone.dissolved_oxygen, fallback.dissolvedOxygen),
    turbidity: toNumber(zone.turbidity, fallback.turbidity),
    temperature: toNumber(zone.temperature, fallback.temperature),
    timestamp: String(zone.timestamp ?? zone.updated_at ?? zone.created_at ?? fallback.timestamp),
  }
}

function normalizeMetrics(metrics: any): EnvironmentalMetrics {
  return {
    waterQuality: toNumber(metrics?.waterQuality ?? metrics?.water_quality, demoMetrics.waterQuality),
    pollutionLevel: toNumber(metrics?.pollutionLevel ?? metrics?.pollution_level, demoMetrics.pollutionLevel),
    rainfall: toNumber(metrics?.rainfall, demoMetrics.rainfall),
    runoff: toNumber(metrics?.runoff, demoMetrics.runoff),
    sewageOverflow: toNumber(metrics?.sewageOverflow ?? metrics?.sewage_overflow, demoMetrics.sewageOverflow),
    industrialActivity: toNumber(
      metrics?.industrialActivity ?? metrics?.industrial_activity,
      demoMetrics.industrialActivity
    ),
    populationDensity: toNumber(metrics?.populationDensity ?? metrics?.population_density, demoMetrics.populationDensity),
    landUseChanges: toNumber(metrics?.landUseChanges ?? metrics?.land_use_changes, demoMetrics.landUseChanges),
  }
}

function normalizeAlert(alert: any, index = 0): Alert {
  const fallback = demoAlerts[index % demoAlerts.length]
  const type = alert.type ?? alert.alert_type ?? fallback.type

  return {
    id: String(alert.id ?? fallback.id),
    zone_id: String(alert.zone_id ?? alert.zoneId ?? fallback.zone_id),
    type: type === 'critical' || type === 'warning' || type === 'info' ? type : 'info',
    message: String(alert.message ?? alert.title ?? fallback.message),
    timestamp: String(alert.timestamp ?? fallback.timestamp),
    metadata: alert.metadata ?? fallback.metadata ?? {},
  }
}

function normalizePrediction(prediction: any, index = 0): Prediction {
  const fallback = demoPredictions[index % demoPredictions.length]

  return {
    zone_id: String(prediction.zone_id ?? prediction.zoneId ?? fallback.zone_id),
    timestamp: String(prediction.timestamp ?? prediction.forecast_date ?? fallback.timestamp),
    predicted_pollution: toNumber(prediction.predicted_pollution ?? prediction.predictedPollution, fallback.predicted_pollution),
    confidence: toNumber(prediction.confidence ?? prediction.confidence_score, fallback.confidence),
    risk_level: String(prediction.risk_level ?? prediction.riskLevel ?? fallback.risk_level),
    recommendations: Array.isArray(prediction.recommendations)
      ? prediction.recommendations
      : fallback.recommendations,
  }
}

function normalizeDashboard(data: any): DashboardData {
  const fallback = getDemoDashboardData()
  const zones = Array.isArray(data?.zones) ? data.zones.map(normalizeZone) : fallback.zones
  const alerts = Array.isArray(data?.alerts) ? data.alerts.map(normalizeAlert) : fallback.alerts
  const predictions = Array.isArray(data?.predictions) ? data.predictions.map(normalizePrediction) : fallback.predictions
  const metrics = normalizeMetrics(data?.metrics ?? fallback.metrics)

  return {
    zones: zones.length ? zones : fallback.zones,
    metrics,
    predictions: predictions.length ? predictions : fallback.predictions,
    alerts: alerts.length ? alerts : fallback.alerts,
    healthScore: toNumber(data?.healthScore ?? data?.health_score, fallback.healthScore),
  }
}

export const dashboardService = {
  getDashboardData: async (): Promise<DashboardData> =>
    withFallback(
      async () => {
        const response = await api.get('/api/dashboard/')
        return normalizeDashboard(unwrap(response.data))
      },
      getDemoDashboardData()
    ),

  getZones: async (): Promise<LakeZone[]> =>
    withFallback(
      async () => {
        const response = await api.get('/api/zones/')
        const zones = unwrap<any[]>(response.data)
        return zones.map(normalizeZone)
      },
      demoZones
    ),

  getZoneById: async (id: string): Promise<LakeZone> =>
    withFallback(
      async () => {
        const response = await api.get(`/api/zones/${id}`)
        return normalizeZone(unwrap(response.data))
      },
      demoZones.find((zone) => zone.id === id) ?? demoZones[0]
    ),

  getMetrics: async (): Promise<EnvironmentalMetrics> =>
    withFallback(async () => normalizeMetrics(unwrap((await api.get('/api/dashboard/')).data)?.metrics), demoMetrics),
}

export const predictionService = {
  getPredictions: async (zoneId?: string): Promise<Prediction[]> =>
    withFallback(
      async () => {
        const response = await api.get('/api/predictions/', {
          params: zoneId ? { zone_id: zoneId } : undefined,
        })
        return unwrap<any[]>(response.data).map(normalizePrediction)
      },
      zoneId ? demoPredictions.filter((prediction) => prediction.zone_id === zoneId) : demoPredictions
    ),

  predictZone: async (zoneId: string, horizon = 7) =>
    withFallback(
      async () => {
        const response = await api.post('/api/predictions/predict', null, {
          params: { zone_id: zoneId, horizon },
        })
        return unwrap(response.data)
      },
      {
        zone_id: zoneId,
        predictions: Array.from({ length: horizon }, (_, index) => ({
          forecast_date: new Date(Date.now() + (index + 1) * 86400000).toISOString(),
          predicted_pollution: Math.min(96, (demoZones.find((zone) => zone.id === zoneId)?.pollutionLevel ?? 60) + index * 2),
          confidence: Math.max(0.62, 0.92 - index * 0.04),
          risk_level: index > 2 ? 'high' : 'medium',
        })),
      }
    ),

  getRiskAssessment: async (zoneId: string) =>
    withFallback(
      async () => unwrap((await api.get(`/api/predictions/risk/${zoneId}`)).data),
      {
        zone_id: zoneId,
        risk_level: demoPredictions.find((prediction) => prediction.zone_id === zoneId)?.risk_level ?? 'medium',
        active_alerts: demoAlerts.filter((alert) => alert.zone_id === zoneId).length,
        recommendations: demoPredictions.find((prediction) => prediction.zone_id === zoneId)?.recommendations ?? [],
      }
    ),
}

export const alertService = {
  getAlerts: async (zoneId?: string): Promise<Alert[]> =>
    withFallback(
      async () => {
        const response = await api.get('/api/alerts/', {
          params: zoneId ? { zone_id: zoneId } : undefined,
        })
        return unwrap<any[]>(response.data).map(normalizeAlert)
      },
      zoneId ? demoAlerts.filter((alert) => alert.zone_id === zoneId) : demoAlerts
    ),

  acknowledgeAlert: async (alertId: string) =>
    withFallback(async () => unwrap((await api.post(`/api/alerts/${alertId}/acknowledge`)).data), {
      message: 'Alert acknowledged locally',
    }),
}

export const analyticsService = {
  getPollutionTrends: async (zoneId: string, days = 30) =>
    withFallback(async () => unwrap((await api.get(`/api/analytics/pollution-trends/${zoneId}`, { params: { days } })).data), {
      zone_id: zoneId,
      period_days: days,
      trends: [],
    }),

  getCorrelationAnalysis: async (zoneId: string) =>
    withFallback(async () => unwrap((await api.get(`/api/analytics/correlations/${zoneId}`)).data), null),

  getSeasonalAnalysis: async (zoneId: string) =>
    withFallback(async () => unwrap((await api.get(`/api/analytics/seasonal-analysis/${zoneId}`)).data), null),
}

export const gisService = {
  getHeatmapData: async () =>
    withFallback(async () => unwrap((await api.get('/api/gis/heatmap')).data), {
      type: 'FeatureCollection',
      features: demoZones.map((zone) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [zone.longitude, zone.latitude] },
        properties: {
          id: zone.id,
          name: zone.name,
          pollution_level: zone.pollutionLevel,
          intensity: zone.pollutionLevel / 100,
        },
      })),
    }),

  getDrainageNetwork: async () => withFallback(async () => unwrap((await api.get('/api/gis/drainage-network')).data), mapAssets.drainage),

  getSewageNetwork: async () => withFallback(async () => unwrap((await api.get('/api/gis/sewage-network')).data), mapAssets.sewage),

  getLandUseData: async () => withFallback(async () => unwrap((await api.get('/api/gis/land-use')).data), mapAssets.landUse),

  getRainfallOverlay: async () => withFallback(async () => unwrap((await api.get('/api/gis/rainfall')).data), mapAssets.rainfall),
}

export const insightsService = {
  getInsights: async () => withFallback(async () => unwrap((await api.get('/api/insights')).data), null),

  askAI: async (question: string, context?: string) =>
    withFallback(
      async () => unwrap((await api.post('/api/insights/ask', { question, context })).data),
      {
        answer: generateAssistantReply(question, context),
        confidence: 0.88,
        sources: ['demo-lake-telemetry', 'runoff-correlation-model', 'zone-risk-profile'],
      }
    ),
}

export default api
