export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toLocaleString();
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount);
}

export function formatLatency(ms: number): string {
  if (ms >= 1000) return `${(ms / 1000).toFixed(1)}s`;
  return `${Math.round(ms)}ms`;
}

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

export function formatDateTime(date: string): string {
  return new Date(date).toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'SUCCESS': return 'text-green-600';
    case 'CACHED': return 'text-blue-600';
    case 'FALLBACK': return 'text-yellow-600';
    case 'FAILED': return 'text-red-600';
    case 'RATE_LIMITED': return 'text-orange-600';
    case 'TIMEOUT': return 'text-red-400';
    default: return 'text-gray-600';
  }
}

export function getCircuitStateColor(state: string): string {
  switch (state) {
    case 'CLOSED': return 'bg-green-500';
    case 'OPEN': return 'bg-red-500';
    case 'HALF_OPEN': return 'bg-yellow-500';
    default: return 'bg-gray-500';
  }
}

export function getProviderColor(provider: string): string {
  switch (provider) {
    case 'ANTHROPIC': return '#D97706';
    case 'OPENAI': return '#10B981';
    case 'GOOGLE': return '#3B82F6';
    default: return '#6B7280';
  }
}
