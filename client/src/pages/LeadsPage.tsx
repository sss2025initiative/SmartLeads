import React, { useState, useCallback } from 'react';
import { Plus, Download, Trash2 } from 'lucide-react';
import { useLeads } from '../hooks/useLeads';
import { leadService } from '../services/leadService';
import { ILead, ICreateLeadInput, IUpdateLeadInput, ILeadFilters } from '../types';
import LeadFilters from '../components/leads/LeadFilters';
import LeadTable from '../components/leads/LeadTable';
import LeadForm from '../components/leads/LeadForm';
import LeadDetails from '../components/leads/LeadDetails';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Pagination from '../components/common/Pagination';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import { downloadBlob } from '../utils/helpers';
import toast from 'react-hot-toast';

type ModalType = 'create' | 'edit' | 'view' | 'delete' | null;

const LeadsPage: React.FC = () => {
  const {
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
  } = useLeads();

  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedLead, setSelectedLead] = useState<ILead | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  // Modal handlers
  const openCreateModal = () => {
    setSelectedLead(null);
    setModalType('create');
  };

  const openEditModal = (lead: ILead) => {
    setSelectedLead(lead);
    setModalType('edit');
  };

  const openViewModal = (lead: ILead) => {
    setSelectedLead(lead);
    setModalType('view');
  };

  const openDeleteModal = (lead: ILead) => {
    setSelectedLead(lead);
    setModalType('delete');
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedLead(null);
  };

  // CRUD handlers
  const handleCreateLead = useCallback(
    async (data: ICreateLeadInput | IUpdateLeadInput) => {
      try {
        setFormLoading(true);
        await leadService.createLead(data as ICreateLeadInput);
        toast.success('Lead created successfully!');
        closeModal();
        refreshLeads();
      } catch {
        toast.error('Failed to create lead');
      } finally {
        setFormLoading(false);
      }
    },
    [refreshLeads]
  );

  const handleUpdateLead = useCallback(
    async (data: ICreateLeadInput | IUpdateLeadInput) => {
      if (!selectedLead) return;
      try {
        setFormLoading(true);
        await leadService.updateLead(selectedLead._id, data as IUpdateLeadInput);
        toast.success('Lead updated successfully!');
        closeModal();
        refreshLeads();
      } catch {
        toast.error('Failed to update lead');
      } finally {
        setFormLoading(false);
      }
    },
    [selectedLead, refreshLeads]
  );

  const handleDeleteLead = useCallback(async () => {
    if (!selectedLead) return;
    try {
      setFormLoading(true);
      await leadService.deleteLead(selectedLead._id);
      toast.success('Lead deleted successfully!');
      closeModal();
      refreshLeads();
    } catch {
      toast.error('Failed to delete lead. Only admins can delete leads.');
    } finally {
      setFormLoading(false);
    }
  }, [selectedLead, refreshLeads]);

  // CSV Export handler
  const handleExportCSV = async () => {
    try {
      setExportLoading(true);
      const blob = await leadService.exportCSV(filters);
      downloadBlob(blob, `leads-export-${new Date().toISOString().slice(0, 10)}.csv`);
      toast.success('CSV exported successfully!');
    } catch {
      toast.error('Failed to export CSV');
    } finally {
      setExportLoading(false);
    }
  };

  // Filter change handler
  const handleFilterChange = (key: keyof ILeadFilters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
            Leads
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            Manage and track all your leads in one place
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            icon={<Download className="w-4 h-4" />}
            onClick={handleExportCSV}
            loading={exportLoading}
            id="export-csv-btn"
          >
            Export CSV
          </Button>
          <Button
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={openCreateModal}
            id="create-lead-btn"
          >
            Add Lead
          </Button>
        </div>
      </div>

      {/* Filters */}
      <LeadFilters
        filters={filters}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onFilterChange={handleFilterChange}
      />

      {/* Content */}
      {loading ? (
        <LoadingSpinner text="Loading leads..." />
      ) : error ? (
        <ErrorState message={error} onRetry={refreshLeads} />
      ) : leads.length === 0 ? (
        <EmptyState
          title="No leads found"
          description={
            searchTerm || filters.status || filters.source
              ? 'No leads match your current filters. Try adjusting your search or filters.'
              : 'Get started by adding your first lead.'
          }
          actionLabel={!searchTerm && !filters.status && !filters.source ? 'Add Lead' : undefined}
          onAction={!searchTerm && !filters.status && !filters.source ? openCreateModal : undefined}
        />
      ) : (
        <>
          <LeadTable
            leads={leads}
            onView={openViewModal}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
          />
          {pagination && (
            <Pagination pagination={pagination} onPageChange={setPage} />
          )}
        </>
      )}

      {/* Create Lead Modal */}
      <Modal isOpen={modalType === 'create'} onClose={closeModal} title="Create New Lead">
        <LeadForm
          onSubmit={handleCreateLead}
          onCancel={closeModal}
          loading={formLoading}
        />
      </Modal>

      {/* Edit Lead Modal */}
      <Modal isOpen={modalType === 'edit'} onClose={closeModal} title="Edit Lead">
        <LeadForm
          lead={selectedLead}
          onSubmit={handleUpdateLead}
          onCancel={closeModal}
          loading={formLoading}
        />
      </Modal>

      {/* View Lead Modal */}
      <Modal isOpen={modalType === 'view'} onClose={closeModal} title="Lead Details" size="lg">
        {selectedLead && <LeadDetails lead={selectedLead} />}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={modalType === 'delete'} onClose={closeModal} title="Delete Lead" size="sm">
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
            <Trash2 className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-sm text-red-700 dark:text-red-400">
              Are you sure you want to delete{' '}
              <span className="font-semibold">{selectedLead?.name}</span>?
              This action cannot be undone.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="danger"
              onClick={handleDeleteLead}
              loading={formLoading}
              className="flex-1"
              id="confirm-delete-btn"
            >
              Delete Lead
            </Button>
            <Button
              variant="secondary"
              onClick={closeModal}
              className="flex-1"
              id="cancel-delete-btn"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default LeadsPage;
