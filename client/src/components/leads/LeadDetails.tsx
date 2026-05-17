import React from 'react';
import { Mail, Calendar, Globe, User, Clock } from 'lucide-react';
import { ILead } from '../../types';
import { formatDateTime, getStatusColor, getSourceColor } from '../../utils/helpers';

interface LeadDetailsProps {
  lead: ILead;
}

const LeadDetails: React.FC<LeadDetailsProps> = ({ lead }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Lead Header */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xl font-bold shadow-glow">
          {lead.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            {lead.name}
          </h3>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            {lead.email}
          </p>
        </div>
      </div>

      {/* Badges */}
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium ${getStatusColor(
            lead.status
          )}`}
        >
          {lead.status}
        </span>
        <span
          className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium ${getSourceColor(
            lead.source
          )}`}
        >
          {lead.source}
        </span>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DetailItem
          icon={<User className="w-4 h-4" />}
          label="Full Name"
          value={lead.name}
        />
        <DetailItem
          icon={<Mail className="w-4 h-4" />}
          label="Email"
          value={lead.email}
        />
        <DetailItem
          icon={<Globe className="w-4 h-4" />}
          label="Source"
          value={lead.source}
        />
        <DetailItem
          icon={<Clock className="w-4 h-4" />}
          label="Status"
          value={lead.status}
        />
        <DetailItem
          icon={<Calendar className="w-4 h-4" />}
          label="Created At"
          value={formatDateTime(lead.createdAt)}
        />
        <DetailItem
          icon={<Calendar className="w-4 h-4" />}
          label="Last Updated"
          value={formatDateTime(lead.updatedAt)}
        />
      </div>

      {/* Created By */}
      {lead.createdBy && (
        <div className="pt-4 border-t border-surface-200 dark:border-surface-700">
          <p className="text-xs font-medium text-surface-400 dark:text-surface-500 uppercase tracking-wider mb-2">
            Created By
          </p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-surface-200 dark:bg-surface-700 flex items-center justify-center text-xs font-semibold text-surface-600 dark:text-surface-300">
              {lead.createdBy.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
                {lead.createdBy.name}
              </p>
              <p className="text-xs text-surface-500">{lead.createdBy.email}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-component for detail items
const DetailItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <div className="bg-surface-50 dark:bg-surface-900/50 rounded-xl p-3">
    <div className="flex items-center gap-2 mb-1">
      <span className="text-surface-400">{icon}</span>
      <p className="text-xs font-medium text-surface-500 dark:text-surface-400 uppercase tracking-wider">
        {label}
      </p>
    </div>
    <p className="text-sm font-medium text-surface-900 dark:text-surface-100 pl-6">
      {value}
    </p>
  </div>
);

export default LeadDetails;
