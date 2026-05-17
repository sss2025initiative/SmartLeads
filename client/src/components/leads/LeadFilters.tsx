import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { ILeadFilters, LeadStatus, LeadSource, SortOrder } from '../../types';
import Input from '../common/Input';
import Select from '../common/Select';

interface LeadFiltersProps {
  filters: ILeadFilters;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onFilterChange: (key: keyof ILeadFilters, value: string) => void;
}

const statusOptions = [
  { value: '', label: 'All Statuses' },
  ...Object.values(LeadStatus).map((s) => ({ value: s, label: s })),
];

const sourceOptions = [
  { value: '', label: 'All Sources' },
  ...Object.values(LeadSource).map((s) => ({ value: s, label: s })),
];

const sortOptions = [
  { value: SortOrder.LATEST, label: 'Latest First' },
  { value: SortOrder.OLDEST, label: 'Oldest First' },
];

const LeadFilters: React.FC<LeadFiltersProps> = ({
  filters,
  searchTerm,
  onSearchChange,
  onFilterChange,
}) => {
  return (
    <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-4 sm:p-5 animate-slide-down">
      <div className="flex items-center gap-2 mb-4">
        <SlidersHorizontal className="w-4 h-4 text-primary-500" />
        <h3 className="text-sm font-semibold text-surface-700 dark:text-surface-300">
          Filters & Search
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Input
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            icon={<Search className="w-4 h-4" />}
            id="lead-search"
          />
        </div>

        {/* Status filter */}
        <Select
          value={filters.status || ''}
          onChange={(e) => onFilterChange('status', e.target.value)}
          options={statusOptions}
          id="filter-status"
        />

        {/* Source filter */}
        <Select
          value={filters.source || ''}
          onChange={(e) => onFilterChange('source', e.target.value)}
          options={sourceOptions}
          id="filter-source"
        />

        {/* Sort */}
        <Select
          value={filters.sort || SortOrder.LATEST}
          onChange={(e) => onFilterChange('sort', e.target.value)}
          options={sortOptions}
          id="filter-sort"
        />
      </div>
    </div>
  );
};

export default LeadFilters;
