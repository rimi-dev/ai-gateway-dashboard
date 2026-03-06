// API Key
export interface ApiKey {
  id: string;
  key: string;
  name: string;
  teamId: string;
  projectId?: string;
  permissions: string[];
  allowedModels: string[];
  rateLimitRpm: number;
  rateLimitTpm: number;
  budget?: {
    monthlyLimitUsd: number;
    currentUsageUsd: number;
    currency: string;
  };
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

// Model Config
export interface ModelConfig {
  id: string;
  modelAlias: string;
  provider: 'ANTHROPIC' | 'OPENAI' | 'GOOGLE';
  modelName: string;
  endpoint: string;
  costPerInputToken: number;
  costPerOutputToken: number;
  maxContextTokens: number;
  supportsStreaming: boolean;
  rateLimitRpm: number;
  rateLimitTpm: number;
  fallbackChain: string[];
  circuitBreakerState?: 'CLOSED' | 'OPEN' | 'HALF_OPEN';
  enabled: boolean;
}

// Request Log
export interface RequestLog {
  id: string;
  requestId: string;
  apiKeyId: string;
  teamId: string;
  provider: string;
  model: string;
  requestedModel: string;
  status: 'SUCCESS' | 'FAILED' | 'FALLBACK' | 'CACHED' | 'RATE_LIMITED' | 'TIMEOUT';
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  costUsd: number;
  latencyMs: number;
  ttftMs?: number;
  cacheHit: boolean;
  fallbackUsed: boolean;
  errorCode?: string;
  errorMessage?: string;
  createdAt: string;
}

// Routing Rule
export interface RoutingRule {
  id: string;
  name: string;
  description?: string;
  priority: number;
  condition: {
    maxInputTokens?: number;
    minInputTokens?: number;
    budgetMode?: boolean;
    qualityMode?: boolean;
    teamId?: string;
    headerMatch?: Record<string, string>;
  };
  targetModel: string;
  enabled: boolean;
}

// Usage Stats
export interface UsageStat {
  date: string;
  model?: string;
  teamId?: string;
  requestCount: number;
  successCount: number;
  inputTokens: number;
  outputTokens: number;
  totalCostUsd: number;
  avgLatencyMs: number;
  cacheHitRate?: number;
}

// Dashboard Overview
export interface DashboardOverview {
  totalRequests: number;
  successRate: number;
  avgLatencyMs: number;
  totalCostUsd: number;
  cacheHitRate: number;
  activeModels: number;
  requestTrend: { date: string; count: number }[];
  costTrend: { date: string; cost: number }[];
  modelDistribution: { model: string; count: number }[];
}

// Health
export interface SystemHealth {
  status: 'UP' | 'DOWN' | 'DEGRADED';
  models: ModelHealth[];
}

export interface ModelHealth {
  modelAlias: string;
  provider: string;
  status: 'HEALTHY' | 'DEGRADED' | 'DOWN';
  circuitBreakerState: 'CLOSED' | 'OPEN' | 'HALF_OPEN';
  errorRate: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  p99LatencyMs: number;
  requestsPerMinute: number;
}
