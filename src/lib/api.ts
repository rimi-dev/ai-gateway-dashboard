const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

class ApiClient {
  private baseUrl: string;
  private adminToken: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
    this.adminToken = '';
  }

  setAdminToken(token: string) {
    this.adminToken = token;
  }

  private async fetch<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(this.adminToken && { Authorization: `Bearer ${this.adminToken}` }),
        ...options?.headers,
      },
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: { message: res.statusText } }));
      throw new Error(error.error?.message || `API Error: ${res.status}`);
    }

    return res.json();
  }

  // Dashboard
  async getOverview() {
    return this.fetch<any>('/api/v1/admin/stats/overview');
  }

  async getHealth() {
    return this.fetch<any>('/api/v1/admin/health');
  }

  // API Keys
  async getApiKeys() {
    return this.fetch<any[]>('/api/v1/admin/api-keys');
  }

  async createApiKey(data: any) {
    return this.fetch<any>('/api/v1/admin/api-keys', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateApiKey(id: string, data: any) {
    return this.fetch<any>(`/api/v1/admin/api-keys/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteApiKey(id: string) {
    return this.fetch<void>(`/api/v1/admin/api-keys/${id}`, {
      method: 'DELETE',
    });
  }

  // Models
  async getModels() {
    return this.fetch<any[]>('/api/v1/admin/models');
  }

  async updateModel(id: string, data: any) {
    return this.fetch<any>(`/api/v1/admin/models/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Usage
  async getUsage(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return this.fetch<any>(`/api/v1/admin/usage${query}`);
  }

  // Routing Rules
  async getRoutingRules() {
    return this.fetch<any[]>('/api/v1/admin/routing-rules');
  }

  async updateRoutingRules(rules: any[]) {
    return this.fetch<any>('/api/v1/admin/routing-rules', {
      method: 'PUT',
      body: JSON.stringify(rules),
    });
  }

  // Logs
  async getLogs(params?: Record<string, string>) {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return this.fetch<any>(`/api/v1/admin/logs${query}`);
  }

  async getLogDetail(id: string) {
    return this.fetch<any>(`/api/v1/admin/logs/${id}`);
  }
}

export const api = new ApiClient(API_BASE);
