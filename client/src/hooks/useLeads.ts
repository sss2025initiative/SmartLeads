import { useState, useEffect, useCallback } from 'react';
import { leadService } from '../services/leadService';
import { ILead, ILeadFilters, IPaginationMeta, SortOrder } from '../types';
import { useDebounce } from './useDebounce';
import toast from 'react-hot-toast';

interface UseLeadsReturn {
  leads: ILead[];
  pagination: IPaginationMeta | null;
  loading: boolean;
  error: string | null;
  filters: ILeadFilters;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setFilters: React.Dispatch<React.SetStateAction<ILeadFilters>>;
  setPage: (page: number) => void;
  refreshLeads: () => void;
}

const DEFAULT_FILTERS: ILeadFilters = {
  status: '',
  source: '',
  search: '',
  sort: SortOrder.LATEST,
  page: 1,
  limit: 10,
};

/**
 * Custom hook for managing leads state with filtering, search, and pagination
 */
export function useLeads(): UseLeadsReturn {
  const [leads, setLeads] = useState<ILead[]>([]);
  const [pagination, setPagination] = useState<IPaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<ILeadFilters>(DEFAULT_FILTERS);
  const [searchTerm, setSearchTerm] = useState('');

  // Debounce search input (500ms)
  const debouncedSearch = useDebounce(searchTerm, 500);

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const queryFilters: ILeadFilters = {
        ...filters,
        search: debouncedSearch || undefined,
      };

      // Remove empty filter values
      if (!queryFilters.status) delete queryFilters.status;
      if (!queryFilters.source) delete queryFilters.source;

      const result = await leadService.getLeads(queryFilters);
      setLeads(result.leads);
      setPagination(result.pagination);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch leads';
      setError(errorMessage);
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [filters, debouncedSearch]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  // Reset to page 1 when filters or search change
  useEffect(() => {
    setFilters((prev) => ({ ...prev, page: 1 }));
  }, [debouncedSearch]);

  const setPage = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  const refreshLeads = useCallback(() => {
    fetchLeads();
  }, [fetchLeads]);

  return {
    leads,
    pagination,
    loading,
    error,
    filters,
    searchTerm,
    setSearchTerm,
    setFilters,
    setPage,
    refreshLeads,
  };
}
