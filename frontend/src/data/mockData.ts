import { Alert, DashboardData, EnvironmentalMetrics, LakeZone, Prediction } from '@/types'

const now = new Date('2026-05-08T09:30:00+05:30')

export interface TimelineFrame {
  hour: string
  rainfall: number
  runoff: number
  pollutionMultiplier: number
  narrative: string
}

export interface Insight {
  id: string
  title: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  zoneId: string
  message: string
  drivers: string[]
  action: string
}

export interface CorrelationFactor {
  factor: string
  coefficient: number
  explanation: string
}

export interface NetworkLine {
  id: string
  points: string
  intensity: number
}

export interface MapAsset {
  drainage: NetworkLine[]
  sewage: NetworkLine[]
  rainfall: Array<{ id: string; x: number; y: number; radius: number; intensity: number }>
  industrial: Array<{ id: string; x: number; y: number; name: string; load: number }>
  landUse: Array<{ id: string; points: string; label: string; intensity: number }>
}

export const demoZones: LakeZone[] = [
  {
    id: 'Z-01',
    name: 'North Inlet',
    latitude: 12.9761,
    longitude: 77.6023,
    area: 12.4,
    pollutionLevel: 47,
    waterQuality: 76,
    ph: 7.3,
    dissolvedOxygen: 8.1,
    turbidity: 18,
    temperature: 27.4,
    timestamp: now.toISOString(),
  },
  {
    id: 'Z-02',
    name: 'Market Runoff Edge',
    latitude: 12.9728,
    longitude: 77.6081,
    area: 9.8,
    pollutionLevel: 68,
    waterQuality: 58,
    ph: 7.8,
    dissolvedOxygen: 5.7,
    turbidity: 37,
    temperature: 28.2,
    timestamp: now.toISOString(),
  },
  {
    id: 'Z-03',
    name: 'Sewage Intercept Zone',
    latitude: 12.9691,
    longitude: 77.6042,
    area: 8.1,
    pollutionLevel: 83,
    waterQuality: 41,
    ph: 8.4,
    dissolvedOxygen: 4.8,
    turbidity: 52,
    temperature: 29.1,
    timestamp: now.toISOString(),
  },
  {
    id: 'Z-04',
    name: 'Wetland Buffer',
    latitude: 12.9663,
    longitude: 77.5994,
    area: 15.7,
    pollutionLevel: 31,
    waterQuality: 88,
    ph: 7.1,
    dissolvedOxygen: 9.3,
    turbidity: 12,
    temperature: 26.8,
    timestamp: now.toISOString(),
  },
  {
    id: 'Z-05',
    name: 'Industrial Canal Mouth',
    latitude: 12.9708,
    longitude: 77.5964,
    area: 6.6,
    pollutionLevel: 74,
    waterQuality: 49,
    ph: 8.1,
    dissolvedOxygen: 5.2,
    turbidity: 44,
    temperature: 29.6,
    timestamp: now.toISOString(),
  },
  {
    id: 'Z-06',
    name: 'Residential Promenade',
    latitude: 12.9742,
    longitude: 77.5982,
    area: 10.3,
    pollutionLevel: 42,
    waterQuality: 81,
    ph: 7.4,
    dissolvedOxygen: 8.6,
    turbidity: 16,
    temperature: 27.7,
    timestamp: now.toISOString(),
  },
]

export const demoMetrics: EnvironmentalMetrics = {
  waterQuality: 65.5,
  pollutionLevel: 57.5,
  rainfall: 22.4,
  runoff: 61,
  sewageOverflow: 38,
  industrialActivity: 44,
  populationDensity: 72,
  landUseChanges: 29,
}

export const demoAlerts: Alert[] = [
  {
    id: 'A-901',
    zone_id: 'Z-03',
    type: 'critical',
    message: 'Dissolved oxygen dropped below ecological safety threshold in Sewage Intercept Zone.',
    timestamp: '2026-05-08 09:18 IST',
    metadata: { metric: 'dissolved_oxygen', threshold: 5.0, actual: 4.8 },
  },
  {
    id: 'A-875',
    zone_id: 'Z-05',
    type: 'warning',
    message: 'Industrial Canal Mouth shows rising turbidity after overnight discharge signal.',
    timestamp: '2026-05-08 08:42 IST',
    metadata: { metric: 'turbidity', threshold: 40, actual: 44 },
  },
  {
    id: 'A-862',
    zone_id: 'Z-02',
    type: 'warning',
    message: 'Rainfall runoff is amplifying suspended solids near Market Runoff Edge.',
    timestamp: '2026-05-08 08:09 IST',
    metadata: { metric: 'runoff', threshold: 55, actual: 67 },
  },
  {
    id: 'A-841',
    zone_id: 'Z-04',
    type: 'info',
    message: 'Wetland Buffer is absorbing pollutant load and improving downstream water quality.',
    timestamp: '2026-05-08 07:51 IST',
    metadata: { metric: 'water_quality', actual: 88 },
  },
]

export const demoPredictions: Prediction[] = [
  {
    zone_id: 'Z-03',
    timestamp: now.toISOString(),
    predicted_pollution: 86,
    confidence: 0.91,
    risk_level: 'critical',
    recommendations: [
      'Inspect sewage overflow gate within 2 hours.',
      'Deploy aeration support near the south inlet.',
      'Temporarily increase sampling frequency to 15 minutes.',
    ],
  },
  {
    zone_id: 'Z-05',
    timestamp: now.toISOString(),
    predicted_pollution: 78,
    confidence: 0.88,
    risk_level: 'high',
    recommendations: [
      'Review upstream industrial discharge logs.',
      'Trigger floating waste capture at canal mouth.',
      'Compare conductivity trend with rainfall runoff.',
    ],
  },
  {
    zone_id: 'Z-02',
    timestamp: now.toISOString(),
    predicted_pollution: 72,
    confidence: 0.84,
    risk_level: 'high',
    recommendations: [
      'Clear blocked stormwater drains around market approach.',
      'Deploy temporary silt traps before next rainfall pulse.',
    ],
  },
  {
    zone_id: 'Z-04',
    timestamp: now.toISOString(),
    predicted_pollution: 29,
    confidence: 0.9,
    risk_level: 'low',
    recommendations: [
      'Protect wetland vegetation buffer.',
      'Use this zone as downstream recovery benchmark.',
    ],
  },
]

export const predictionSeries = [
  { day: 'Today', pollution: 58, risk: 62, rainfall: 22 },
  { day: '+1d', pollution: 63, risk: 68, rainfall: 29 },
  { day: '+2d', pollution: 69, risk: 73, rainfall: 34 },
  { day: '+3d', pollution: 76, risk: 81, rainfall: 41 },
  { day: '+4d', pollution: 71, risk: 75, rainfall: 30 },
  { day: '+5d', pollution: 64, risk: 66, rainfall: 18 },
  { day: '+6d', pollution: 57, risk: 59, rainfall: 12 },
]

export const hourlyTrend = [
  { time: '00:00', north: 42, market: 51, sewage: 67, wetland: 28, rainfall: 3 },
  { time: '04:00', north: 45, market: 58, sewage: 73, wetland: 30, rainfall: 8 },
  { time: '08:00', north: 47, market: 68, sewage: 83, wetland: 31, rainfall: 22 },
  { time: '12:00', north: 53, market: 73, sewage: 88, wetland: 35, rainfall: 31 },
  { time: '16:00', north: 49, market: 64, sewage: 79, wetland: 33, rainfall: 18 },
  { time: '20:00', north: 44, market: 57, sewage: 71, wetland: 29, rainfall: 9 },
]

export const timelineFrames: TimelineFrame[] = [
  {
    hour: '06:00',
    rainfall: 4,
    runoff: 18,
    pollutionMultiplier: 0.88,
    narrative: 'Baseline morning readings show stable oxygen and low runoff pressure.',
  },
  {
    hour: '08:00',
    rainfall: 22,
    runoff: 61,
    pollutionMultiplier: 1.12,
    narrative: 'First rainfall pulse pushes road sediment toward market-side drains.',
  },
  {
    hour: '10:00',
    rainfall: 34,
    runoff: 78,
    pollutionMultiplier: 1.24,
    narrative: 'Overflow risk rises where sewage and drainage networks converge.',
  },
  {
    hour: '12:00',
    rainfall: 28,
    runoff: 69,
    pollutionMultiplier: 1.18,
    narrative: 'Pollution plume expands across the central basin with lower oxygen recovery.',
  },
  {
    hour: '16:00',
    rainfall: 12,
    runoff: 42,
    pollutionMultiplier: 1.02,
    narrative: 'Wetland buffer begins reducing downstream intensity as runoff recedes.',
  },
]

export const insights: Insight[] = [
  {
    id: 'I-01',
    title: 'Localized sewage-rainfall coupling detected',
    severity: 'critical',
    zoneId: 'Z-03',
    message:
      'Zone Z-03 behaves differently because drainage inflow and sewage overflow arrive within the same 30-minute window, creating a concentrated plume before dilution can occur.',
    drivers: ['Sewage overflow', 'Drainage convergence', 'Low dissolved oxygen'],
    action: 'Dispatch maintenance to overflow gate S-17 and increase aeration around the south inlet.',
  },
  {
    id: 'I-02',
    title: 'Market runoff spike is seasonal',
    severity: 'high',
    zoneId: 'Z-02',
    message:
      'The market edge shows fast pollution spikes after rain because impervious land cover and blocked drains accelerate runoff into the lake.',
    drivers: ['Rainfall', 'Population density', 'Solid waste accumulation'],
    action: 'Clear stormwater grates before forecasted rainfall and deploy silt barriers.',
  },
  {
    id: 'I-03',
    title: 'Wetland zone is acting as a recovery buffer',
    severity: 'low',
    zoneId: 'Z-04',
    message:
      'Z-04 has healthier behavior due to vegetation cover and slower inflow velocity, which improves sediment capture and oxygen stability.',
    drivers: ['Vegetation buffer', 'Lower land-use pressure', 'Higher dissolved oxygen'],
    action: 'Protect wetland perimeter and use this area as a benchmark for restoration planning.',
  },
]

export const correlations: CorrelationFactor[] = [
  {
    factor: 'Rainfall runoff',
    coefficient: 0.84,
    explanation: 'Strong positive relationship with suspended solids after intense showers.',
  },
  {
    factor: 'Sewage overflow',
    coefficient: 0.79,
    explanation: 'Critical zones spike when overflow gates exceed capacity.',
  },
  {
    factor: 'Population density',
    coefficient: 0.67,
    explanation: 'Dense catchments add waste load and nutrient pressure near drains.',
  },
  {
    factor: 'Wetland coverage',
    coefficient: -0.58,
    explanation: 'Vegetation buffers reduce downstream pollution intensity.',
  },
]

export const mapAssets: MapAsset = {
  drainage: [
    { id: 'D-1', points: '110,130 260,210 410,250 560,300', intensity: 0.68 },
    { id: 'D-2', points: '210,420 360,355 540,330 700,280', intensity: 0.54 },
    { id: 'D-3', points: '830,115 760,210 690,300', intensity: 0.76 },
  ],
  sewage: [
    { id: 'S-1', points: '150,520 300,455 470,395 620,330', intensity: 0.82 },
    { id: 'S-2', points: '890,470 780,410 705,325 625,300', intensity: 0.7 },
  ],
  rainfall: [
    { id: 'R-1', x: 250, y: 160, radius: 92, intensity: 0.52 },
    { id: 'R-2', x: 620, y: 255, radius: 128, intensity: 0.86 },
    { id: 'R-3', x: 820, y: 385, radius: 84, intensity: 0.42 },
  ],
  industrial: [
    { id: 'IND-1', x: 178, y: 500, name: 'Small Foundry Cluster', load: 63 },
    { id: 'IND-2', x: 875, y: 455, name: 'Textile Wash Unit', load: 71 },
  ],
  landUse: [
    { id: 'LU-1', points: '80,80 330,100 280,235 90,250', label: 'Commercial', intensity: 0.65 },
    { id: 'LU-2', points: '720,80 965,125 910,285 740,240', label: 'Residential', intensity: 0.42 },
    { id: 'LU-3', points: '70,390 300,365 325,555 95,535', label: 'Industrial', intensity: 0.72 },
  ],
}

export const zoneMapPositions: Record<string, { x: number; y: number }> = {
  'Z-01': { x: 365, y: 195 },
  'Z-02': { x: 560, y: 260 },
  'Z-03': { x: 630, y: 360 },
  'Z-04': { x: 765, y: 250 },
  'Z-05': { x: 470, y: 425 },
  'Z-06': { x: 315, y: 318 },
}

export const getDemoDashboardData = (): DashboardData => ({
  zones: demoZones,
  metrics: demoMetrics,
  predictions: demoPredictions,
  alerts: demoAlerts,
  healthScore: Math.round(
    demoZones.reduce((sum, zone) => sum + zone.waterQuality, 0) / Math.max(demoZones.length, 1)
  ),
})

export function generateAssistantReply(question: string, zoneId?: string) {
  const normalized = question.toLowerCase()
  const targetZone = demoZones.find((zone) => zone.id === zoneId) ?? demoZones[2]
  const zoneInsight = insights.find((insight) => insight.zoneId === targetZone.id) ?? insights[0]

  if (normalized.includes('why') || normalized.includes('explain')) {
    return `${targetZone.name} is behaving differently because ${zoneInsight.drivers.join(', ').toLowerCase()} are reinforcing each other. ${zoneInsight.message} Recommended action: ${zoneInsight.action}`
  }

  if (normalized.includes('predict') || normalized.includes('forecast') || normalized.includes('risk')) {
    const prediction = demoPredictions.find((item) => item.zone_id === targetZone.id) ?? demoPredictions[0]
    return `${targetZone.name} is forecast at ${prediction.predicted_pollution.toFixed(0)}% pollution risk with ${(prediction.confidence * 100).toFixed(0)}% confidence. Priority actions: ${prediction.recommendations.slice(0, 2).join(' ')}`
  }

  if (normalized.includes('rain')) {
    return `Rainfall is the strongest current driver with a correlation of 0.84. The highest-impact response is to clear stormwater grates and add silt capture before the next runoff pulse.`
  }

  return `The platform is prioritizing ${targetZone.name}. Current pollution is ${targetZone.pollutionLevel.toFixed(0)}%, water quality is ${targetZone.waterQuality.toFixed(0)}%, and the recommended next move is: ${zoneInsight.action}`
}
