import apiClient from './client';
import type { ApiResponse, PaginatedResponse, AuditLog } from '../types/admin';

export const auditApi = {
  list: (params?: Record<string, any>) =>
    apiClient.get<ApiResponse<PaginatedResponse<AuditLog>>>('/audit', { params }),
};
