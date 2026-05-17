import { ILead } from '../types';

/**
 * Convert leads data to CSV format
 * No external library needed — clean manual implementation
 */
export const convertLeadsToCSV = (leads: ILead[]): string => {
  const headers = ['Name', 'Email', 'Status', 'Source', 'Created At'];

  const escapeCSVField = (field: string): string => {
    if (field.includes(',') || field.includes('"') || field.includes('\n')) {
      return `"${field.replace(/"/g, '""')}"`;
    }
    return field;
  };

  const rows = leads.map((lead) => {
    return [
      escapeCSVField(lead.name),
      escapeCSVField(lead.email),
      escapeCSVField(lead.status),
      escapeCSVField(lead.source),
      escapeCSVField(new Date(lead.createdAt).toISOString()),
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
};
