import { LeadStatus, LeadSource } from '../types';

/**
 * Format a date string to a readable format
 */
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Format a date string to include time
 */
export const formatDateTime = (dateString: string): string => {
  return new Date(dateString).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Get color classes for lead status badges
 */
export const getStatusColor = (status: LeadStatus): string => {
  const colors: Record<LeadStatus, string> = {
    [LeadStatus.NEW]:
      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    [LeadStatus.CONTACTED]:
      'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    [LeadStatus.QUALIFIED]:
      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    [LeadStatus.LOST]:
      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };
  return colors[status];
};

/**
 * Get color classes for lead source badges
 */
export const getSourceColor = (source: LeadSource): string => {
  const colors: Record<LeadSource, string> = {
    [LeadSource.WEBSITE]:
      'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    [LeadSource.INSTAGRAM]:
      'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    [LeadSource.REFERRAL]:
      'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  };
  return colors[source];
};

/**
 * Trigger file download from blob
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

/**
 * Get initials from a name string
 */
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);
};
