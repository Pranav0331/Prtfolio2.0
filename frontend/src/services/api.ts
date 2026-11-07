import type { HealthCheckResponse } from '../types';

const API_BASE_URL: string = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

/**
 * Base fetch wrapper with standardized error handling
 */
async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL.replace(/\/$/, '')}/${endpoint.replace(/^\//, '')}`;

  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    const message = (errorBody as { message?: string }).message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export const apiService = {
  getBaseUrl(): string {
    return API_BASE_URL;
  },

  async checkHealth(): Promise<HealthCheckResponse> {
    return request<HealthCheckResponse>('/health');
  },
};

export default apiService;

