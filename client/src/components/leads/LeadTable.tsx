import React from 'react';
import { Eye, Edit2, Trash2, Mail, Calendar } from 'lucide-react';
import { ILead, UserRole } from '../../types';
import { formatDate, getStatusColor, getSourceColor } from '../../utils/helpers';
import { useAuth } from '../../contexts/AuthContext';

interface LeadTableProps {
  leads: ILead[];
  onView: (lead: ILead) => void;
  onEdit: (lead: ILead) => void;
  onDelete: (lead: ILead) => void;
}

const LeadTable: React.FC<LeadTableProps> = ({
  leads,
  onView,
  onEdit,
  onDelete,
}) => {
  const { user } = useAuth();
  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full" id="leads-table">
          <thead>
            <tr className="bg-surface-50 dark:bg-surface-800/50">
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Lead
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Status
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Source
              </th>
              <th className="text-left px-6 py-3.5 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Created
              </th>
              <th className="text-right px-6 py-3.5 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 dark:divide-surface-700">
            {leads.map((lead, index) => (
              <tr
                key={lead._id}
                className="hover:bg-surface-50/50 dark:hover:bg-surface-700/30 transition-colors duration-150 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                      {lead.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
                        {lead.name}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-surface-500 dark:text-surface-400">
                        <Mail className="w-3 h-3" />
                        {lead.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      lead.status
                    )}`}
                  >
                    {lead.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getSourceColor(
                      lead.source
                    )}`}
                  >
                    {lead.source}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-surface-600 dark:text-surface-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(lead.createdAt)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(lead)}
                      className="p-2 rounded-lg text-surface-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:text-primary-400 dark:hover:bg-primary-900/20 transition-all duration-200"
                      title="View details"
                      aria-label={`View ${lead.name}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(lead)}
                      className="p-2 rounded-lg text-surface-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:text-amber-400 dark:hover:bg-amber-900/20 transition-all duration-200"
                      title="Edit lead"
                      aria-label={`Edit ${lead.name}`}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => onDelete(lead)}
                        className="p-2 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-900/20 transition-all duration-200"
                        title="Delete lead"
                        aria-label={`Delete ${lead.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-surface-100 dark:divide-surface-700">
        {leads.map((lead, index) => (
          <div
            key={lead._id}
            className="p-4 animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-semibold">
                  {lead.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
                    {lead.name}
                  </p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">
                    {lead.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onView(lead)}
                  className="p-1.5 rounded-lg text-surface-400 hover:text-primary-600 transition-colors"
                  aria-label={`View ${lead.name}`}
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onEdit(lead)}
                  className="p-1.5 rounded-lg text-surface-400 hover:text-amber-600 transition-colors"
                  aria-label={`Edit ${lead.name}`}
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                {isAdmin && (
                  <button
                    onClick={() => onDelete(lead)}
                    className="p-1.5 rounded-lg text-surface-400 hover:text-red-600 transition-colors"
                    aria-label={`Delete ${lead.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                  lead.status
                )}`}
              >
                {lead.status}
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getSourceColor(
                  lead.source
                )}`}
              >
                {lead.source}
              </span>
              <span className="text-xs text-surface-400 dark:text-surface-500 ml-auto">
                {formatDate(lead.createdAt)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeadTable;
