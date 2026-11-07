/**
 * Reusable Frontend API & Network Types
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface HealthCheckData {
  status: 'ok' | 'degraded' | 'error';
  timestamp: string;
  uptime: number;
  environment: string;
  service: string;
}

export type HealthCheckResponse = ApiResponse<HealthCheckData>;

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  messageId: string;
  receivedAt: string;
}

export type ContactSubmissionResponse = ApiResponse<ContactSubmissionResult>;

