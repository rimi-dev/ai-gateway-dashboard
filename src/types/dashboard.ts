export interface StatsCardData {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: string;
}

export interface ChartDataPoint {
  date: string;
  [key: string]: string | number;
}

export interface TimeRange {
  label: string;
  value: string;
  days: number;
}

export const TIME_RANGES: TimeRange[] = [
  { label: '24시간', value: '24h', days: 1 },
  { label: '7일', value: '7d', days: 7 },
  { label: '30일', value: '30d', days: 30 },
  { label: '90일', value: '90d', days: 90 },
];
