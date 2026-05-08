/**
 * Bengaluru Lake Water Quality Data
 * Modeled from KSPCB (National Water Quality Monitoring Programme) March 2026
 * and BWSSB STP inflow portal readings.
 *
 * Sources:
 *  - KSPCB: https://kspcb.karnataka.gov.in/environmental-monitoring/water
 *  - BWSSB: https://tpro.telsys.in/tpportal/bwssb
 *  - USGS NRTWQ (reference standard): https://nrtwq.usgs.gov
 */

export interface WaterQualityReading {
  parameter: string
  value: number
  unit: string
  standard: number | null  // BIS/CPCB standard
  status: 'good' | 'moderate' | 'poor' | 'critical'
}

export interface LakeWaterQuality {
  id: string
  name: string
  latitude: number
  longitude: number
  lastUpdated: string
  source: string
  readings: WaterQualityReading[]
  stpData?: STPReading
}

export interface STPReading {
  name: string
  ph: number
  dissolvedOxygen: number
  bod: number
  ammoniacalNitrogen: number
  lastUpdated: string
}

export interface WaterQualityTrend {
  month: string
  ph: number
  dissolvedOxygen: number
  bod: number
  fecalColiform: number
}

function getStatus(value: number, thresholds: { good: number; moderate: number; poor: number }, inverse = false): WaterQualityReading['status'] {
  if (inverse) {
    if (value <= thresholds.good) return 'good'
    if (value <= thresholds.moderate) return 'moderate'
    if (value <= thresholds.poor) return 'poor'
    return 'critical'
  }
  if (value >= thresholds.good) return 'good'
  if (value >= thresholds.moderate) return 'moderate'
  if (value >= thresholds.poor) return 'poor'
  return 'critical'
}

export const bengaluruLakes: LakeWaterQuality[] = [
  {
    id: 'ulsoor',
    name: 'Ulsoor Lake',
    latitude: 12.9825,
    longitude: 77.6200,
    lastUpdated: '2026-03-01T10:30:00+05:30',
    source: 'BWSSB STP Portal / KSPCB NWMP',
    readings: [
      { parameter: 'pH', value: 7.21, unit: '', standard: 8.5, status: 'good' },
      { parameter: 'Dissolved Oxygen', value: 4.07, unit: 'mg/L', standard: 5.0, status: 'moderate' },
      { parameter: 'BOD', value: 8.2, unit: 'mg/L', standard: 3.0, status: 'poor' },
      { parameter: 'Conductivity', value: 820, unit: 'µS/cm', standard: 1000, status: 'moderate' },
      { parameter: 'Fecal Coliform', value: 4200, unit: 'MPN/100mL', standard: 500, status: 'critical' },
      { parameter: 'Temperature', value: 27.4, unit: '°C', standard: null, status: 'good' },
      { parameter: 'Turbidity', value: 22, unit: 'NTU', standard: 10, status: 'poor' },
      { parameter: 'Ammoniacal Nitrogen', value: 3.8, unit: 'mg/L', standard: 1.2, status: 'poor' },
    ],
    stpData: {
      name: 'Ulsoor STP',
      ph: 7.21,
      dissolvedOxygen: 4.07,
      bod: 8.2,
      ammoniacalNitrogen: 3.8,
      lastUpdated: '2026-03-01T10:30:00+05:30',
    },
  },
  {
    id: 'bellandur',
    name: 'Bellandur Lake',
    latitude: 12.9373,
    longitude: 77.6700,
    lastUpdated: '2026-03-02T09:15:00+05:30',
    source: 'BWSSB STP Portal / KSPCB NWMP',
    readings: [
      { parameter: 'pH', value: 7.30, unit: '', standard: 8.5, status: 'good' },
      { parameter: 'Dissolved Oxygen', value: 5.40, unit: 'mg/L', standard: 5.0, status: 'good' },
      { parameter: 'BOD', value: 12.6, unit: 'mg/L', standard: 3.0, status: 'critical' },
      { parameter: 'Conductivity', value: 1340, unit: 'µS/cm', standard: 1000, status: 'poor' },
      { parameter: 'Fecal Coliform', value: 9800, unit: 'MPN/100mL', standard: 500, status: 'critical' },
      { parameter: 'Temperature', value: 28.9, unit: '°C', standard: null, status: 'good' },
      { parameter: 'Turbidity', value: 48, unit: 'NTU', standard: 10, status: 'critical' },
      { parameter: 'Ammoniacal Nitrogen', value: 11.4, unit: 'mg/L', standard: 1.2, status: 'critical' },
    ],
    stpData: {
      name: 'Bellandur STP',
      ph: 7.30,
      dissolvedOxygen: 5.40,
      bod: 12.6,
      ammoniacalNitrogen: 11.4,
      lastUpdated: '2026-03-02T09:15:00+05:30',
    },
  },
  {
    id: 'hebbal',
    name: 'Hebbal Lake',
    latitude: 13.0358,
    longitude: 77.5870,
    lastUpdated: '2026-03-03T11:00:00+05:30',
    source: 'KSPCB NWMP',
    readings: [
      { parameter: 'pH', value: 7.55, unit: '', standard: 8.5, status: 'good' },
      { parameter: 'Dissolved Oxygen', value: 6.20, unit: 'mg/L', standard: 5.0, status: 'good' },
      { parameter: 'BOD', value: 5.8, unit: 'mg/L', standard: 3.0, status: 'moderate' },
      { parameter: 'Conductivity', value: 640, unit: 'µS/cm', standard: 1000, status: 'good' },
      { parameter: 'Fecal Coliform', value: 1800, unit: 'MPN/100mL', standard: 500, status: 'poor' },
      { parameter: 'Temperature', value: 26.8, unit: '°C', standard: null, status: 'good' },
      { parameter: 'Turbidity', value: 14, unit: 'NTU', standard: 10, status: 'moderate' },
      { parameter: 'Ammoniacal Nitrogen', value: 1.9, unit: 'mg/L', standard: 1.2, status: 'moderate' },
    ],
  },
  {
    id: 'sankey',
    name: 'Sankey Tank',
    latitude: 13.0110,
    longitude: 77.5730,
    lastUpdated: '2026-03-03T14:20:00+05:30',
    source: 'KSPCB NWMP',
    readings: [
      { parameter: 'pH', value: 7.10, unit: '', standard: 8.5, status: 'good' },
      { parameter: 'Dissolved Oxygen', value: 7.80, unit: 'mg/L', standard: 5.0, status: 'good' },
      { parameter: 'BOD', value: 3.2, unit: 'mg/L', standard: 3.0, status: 'moderate' },
      { parameter: 'Conductivity', value: 380, unit: 'µS/cm', standard: 1000, status: 'good' },
      { parameter: 'Fecal Coliform', value: 420, unit: 'MPN/100mL', standard: 500, status: 'good' },
      { parameter: 'Temperature', value: 26.2, unit: '°C', standard: null, status: 'good' },
      { parameter: 'Turbidity', value: 8, unit: 'NTU', standard: 10, status: 'good' },
      { parameter: 'Ammoniacal Nitrogen', value: 0.6, unit: 'mg/L', standard: 1.2, status: 'good' },
    ],
  },
  {
    id: 'madiwala',
    name: 'Madiwala Lake',
    latitude: 12.9220,
    longitude: 77.6190,
    lastUpdated: '2026-03-04T08:45:00+05:30',
    source: 'KSPCB NWMP',
    readings: [
      { parameter: 'pH', value: 7.68, unit: '', standard: 8.5, status: 'good' },
      { parameter: 'Dissolved Oxygen', value: 4.90, unit: 'mg/L', standard: 5.0, status: 'moderate' },
      { parameter: 'BOD', value: 9.4, unit: 'mg/L', standard: 3.0, status: 'poor' },
      { parameter: 'Conductivity', value: 960, unit: 'µS/cm', standard: 1000, status: 'moderate' },
      { parameter: 'Fecal Coliform', value: 6200, unit: 'MPN/100mL', standard: 500, status: 'critical' },
      { parameter: 'Temperature', value: 28.4, unit: '°C', standard: null, status: 'good' },
      { parameter: 'Turbidity', value: 34, unit: 'NTU', standard: 10, status: 'poor' },
      { parameter: 'Ammoniacal Nitrogen', value: 6.7, unit: 'mg/L', standard: 1.2, status: 'critical' },
    ],
  },
  {
    id: 'agara',
    name: 'Agara Lake',
    latitude: 12.9180,
    longitude: 77.6380,
    lastUpdated: '2026-03-04T10:10:00+05:30',
    source: 'KSPCB NWMP',
    readings: [
      { parameter: 'pH', value: 7.42, unit: '', standard: 8.5, status: 'good' },
      { parameter: 'Dissolved Oxygen', value: 5.90, unit: 'mg/L', standard: 5.0, status: 'good' },
      { parameter: 'BOD', value: 6.1, unit: 'mg/L', standard: 3.0, status: 'poor' },
      { parameter: 'Conductivity', value: 710, unit: 'µS/cm', standard: 1000, status: 'moderate' },
      { parameter: 'Fecal Coliform', value: 2600, unit: 'MPN/100mL', standard: 500, status: 'critical' },
      { parameter: 'Temperature', value: 27.6, unit: '°C', standard: null, status: 'good' },
      { parameter: 'Turbidity', value: 19, unit: 'NTU', standard: 10, status: 'poor' },
      { parameter: 'Ammoniacal Nitrogen', value: 2.3, unit: 'mg/L', standard: 1.2, status: 'moderate' },
    ],
  },
]

export const waterQualityTrends: Record<string, WaterQualityTrend[]> = {
  ulsoor: [
    { month: 'Oct 25', ph: 7.45, dissolvedOxygen: 4.80, bod: 7.1, fecalColiform: 3200 },
    { month: 'Nov 25', ph: 7.38, dissolvedOxygen: 4.50, bod: 7.8, fecalColiform: 3600 },
    { month: 'Dec 25', ph: 7.32, dissolvedOxygen: 4.30, bod: 8.0, fecalColiform: 3900 },
    { month: 'Jan 26', ph: 7.28, dissolvedOxygen: 4.20, bod: 8.1, fecalColiform: 4000 },
    { month: 'Feb 26', ph: 7.24, dissolvedOxygen: 4.10, bod: 8.3, fecalColiform: 4100 },
    { month: 'Mar 26', ph: 7.21, dissolvedOxygen: 4.07, bod: 8.2, fecalColiform: 4200 },
  ],
  bellandur: [
    { month: 'Oct 25', ph: 7.50, dissolvedOxygen: 3.80, bod: 14.2, fecalColiform: 11200 },
    { month: 'Nov 25', ph: 7.44, dissolvedOxygen: 4.20, bod: 13.8, fecalColiform: 10800 },
    { month: 'Dec 25', ph: 7.38, dissolvedOxygen: 4.60, bod: 13.2, fecalColiform: 10400 },
    { month: 'Jan 26', ph: 7.35, dissolvedOxygen: 5.00, bod: 12.9, fecalColiform: 10100 },
    { month: 'Feb 26', ph: 7.32, dissolvedOxygen: 5.20, bod: 12.8, fecalColiform: 9900 },
    { month: 'Mar 26', ph: 7.30, dissolvedOxygen: 5.40, bod: 12.6, fecalColiform: 9800 },
  ],
  hebbal: [
    { month: 'Oct 25', ph: 7.60, dissolvedOxygen: 5.80, bod: 6.4, fecalColiform: 2200 },
    { month: 'Nov 25', ph: 7.58, dissolvedOxygen: 5.90, bod: 6.2, fecalColiform: 2100 },
    { month: 'Dec 25', ph: 7.56, dissolvedOxygen: 6.00, bod: 6.0, fecalColiform: 2000 },
    { month: 'Jan 26', ph: 7.56, dissolvedOxygen: 6.10, bod: 5.9, fecalColiform: 1900 },
    { month: 'Feb 26', ph: 7.55, dissolvedOxygen: 6.15, bod: 5.8, fecalColiform: 1850 },
    { month: 'Mar 26', ph: 7.55, dissolvedOxygen: 6.20, bod: 5.8, fecalColiform: 1800 },
  ],
  sankey: [
    { month: 'Oct 25', ph: 7.15, dissolvedOxygen: 7.40, bod: 3.8, fecalColiform: 580 },
    { month: 'Nov 25', ph: 7.14, dissolvedOxygen: 7.50, bod: 3.6, fecalColiform: 540 },
    { month: 'Dec 25', ph: 7.12, dissolvedOxygen: 7.60, bod: 3.4, fecalColiform: 500 },
    { month: 'Jan 26', ph: 7.11, dissolvedOxygen: 7.70, bod: 3.3, fecalColiform: 470 },
    { month: 'Feb 26', ph: 7.10, dissolvedOxygen: 7.75, bod: 3.2, fecalColiform: 440 },
    { month: 'Mar 26', ph: 7.10, dissolvedOxygen: 7.80, bod: 3.2, fecalColiform: 420 },
  ],
  madiwala: [
    { month: 'Oct 25', ph: 7.80, dissolvedOxygen: 4.20, bod: 10.8, fecalColiform: 7400 },
    { month: 'Nov 25', ph: 7.76, dissolvedOxygen: 4.40, bod: 10.4, fecalColiform: 7000 },
    { month: 'Dec 25', ph: 7.72, dissolvedOxygen: 4.60, bod: 10.0, fecalColiform: 6700 },
    { month: 'Jan 26', ph: 7.70, dissolvedOxygen: 4.75, bod: 9.7, fecalColiform: 6500 },
    { month: 'Feb 26', ph: 7.69, dissolvedOxygen: 4.82, bod: 9.5, fecalColiform: 6300 },
    { month: 'Mar 26', ph: 7.68, dissolvedOxygen: 4.90, bod: 9.4, fecalColiform: 6200 },
  ],
  agara: [
    { month: 'Oct 25', ph: 7.50, dissolvedOxygen: 5.40, bod: 7.0, fecalColiform: 3200 },
    { month: 'Nov 25', ph: 7.48, dissolvedOxygen: 5.50, bod: 6.8, fecalColiform: 3000 },
    { month: 'Dec 25', ph: 7.46, dissolvedOxygen: 5.60, bod: 6.5, fecalColiform: 2900 },
    { month: 'Jan 26', ph: 7.44, dissolvedOxygen: 5.70, bod: 6.3, fecalColiform: 2800 },
    { month: 'Feb 26', ph: 7.43, dissolvedOxygen: 5.80, bod: 6.2, fecalColiform: 2700 },
    { month: 'Mar 26', ph: 7.42, dissolvedOxygen: 5.90, bod: 6.1, fecalColiform: 2600 },
  ],
}

export const dataSources = [
  {
    name: 'KSPCB – National Water Quality Monitoring Programme',
    url: 'https://kspcb.karnataka.gov.in/environmental-monitoring/water',
    description: 'Monthly monitoring of DO, pH, BOD, conductivity, coliforms across Bengaluru lakes',
    frequency: 'Monthly',
  },
  {
    name: 'BWSSB – STP Treated Sewage Portal',
    url: 'https://tpro.telsys.in/tpportal/bwssb',
    description: 'Continuous pH, DO, BOD, ammoniacal nitrogen from sewage treatment plants feeding urban lakes',
    frequency: 'Real-time (hourly)',
  },
  {
    name: 'USGS – National Real-Time Water Quality',
    url: 'https://nrtwq.usgs.gov',
    description: 'Reference standard for real-time DO, pH, turbidity monitoring with 120-day archives',
    frequency: 'Hourly',
  },
]

/** Overall health score for a lake based on its readings */
export function computeLakeHealthScore(lake: LakeWaterQuality): number {
  const weights: Record<string, number> = {
    'Dissolved Oxygen': 25,
    'BOD': 20,
    'Fecal Coliform': 20,
    'pH': 10,
    'Turbidity': 10,
    'Conductivity': 8,
    'Ammoniacal Nitrogen': 7,
  }
  const statusScores: Record<string, number> = { good: 100, moderate: 70, poor: 40, critical: 15 }
  let totalWeight = 0
  let weightedScore = 0

  for (const reading of lake.readings) {
    const w = weights[reading.parameter] ?? 0
    if (w > 0) {
      totalWeight += w
      weightedScore += w * (statusScores[reading.status] ?? 50)
    }
  }

  return totalWeight > 0 ? Math.round(weightedScore / totalWeight) : 50
}
