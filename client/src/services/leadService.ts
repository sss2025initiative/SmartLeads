import api from './api';
import {
  ILead,
  ICreateLeadInput,
  IUpdateLeadInput,
  ILeadFilters,
  IApiResponse,
  IPaginationMeta,
} from '../types';

/**
 * Lead management API service
 */
export const leadService = {
  async getLeads(
    filters: ILeadFilters
  ): Promise<{ leads: ILead[]; pagination: IPaginationMeta }> {
    // Build query params, excluding empty values
    const params = new URLSearchParams();

    if (filters.status) params.append('status', filters.status);
    if (filters.source) params.append('source', filters.source);
    if (filters.search) params.append('search', filters.search);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());

    const response = await api.get<IApiResponse<ILead[]>>(
      `/leads?${params.toString()}`
    );

    return {
      leads: response.data.data || [],
      pagination: response.data.pagination!,
    };
  },

  async getLeadById(id: string): Promise<ILead> {
    const response = await api.get<IApiResponse<ILead>>(`/leads/${id}`);
    return response.data.data!;
  },

  async createLead(input: ICreateLeadInput): Promise<ILead> {
    const response = await api.post<IApiResponse<ILead>>('/leads', input);
    return response.data.data!;
  },

  async updateLead(id: string, input: IUpdateLeadInput): Promise<ILead> {
    const response = await api.put<IApiResponse<ILead>>(`/leads/${id}`, input);
    return response.data.data!;
  },

  async deleteLead(id: string): Promise<void> {
    await api.delete(`/leads/${id}`);
  },

  async exportCSV(filters: ILeadFilters): Promise<Blob> {
    const params = new URLSearchParams();

    if (filters.status) params.append('status', filters.status);
    if (filters.source) params.append('source', filters.source);
    if (filters.search) params.append('search', filters.search);
    if (filters.sort) params.append('sort', filters.sort);

    const response = await api.get(`/leads/export/csv?${params.toString()}`, {
      responseType: 'blob',
    });

    return response.data as Blob;
  },
};
