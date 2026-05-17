import React, { useEffect, useState } from 'react';
import { Users, UserPlus, UserCheck, UserX, TrendingUp } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { leadService } from '../services/leadService';
import { ILead, LeadStatus, SortOrder } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getStatusColor, formatDate } from '../utils/helpers';

interface StatCard {
  label: string;
  count: number;
  icon: React.ReactNode;
  gradient: string;
  textColor: string;
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [leads, setLeads] = useState<ILead[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    contacted: 0,
    qualified: 0,
    lost: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch all leads (first page with large limit for stats)
        const result = await leadService.getLeads({
          limit: 100,
          sort: SortOrder.LATEST,
        });

        const allLeads = result.leads;
        setLeads(allLeads.slice(0, 5)); // Show latest 5

        // Calculate stats
        setStats({
          total: result.pagination.totalRecords,
          new: allLeads.filter((l) => l.status === LeadStatus.NEW).length,
          contacted: allLeads.filter((l) => l.status === LeadStatus.CONTACTED).length,
          qualified: allLeads.filter((l) => l.status === LeadStatus.QUALIFIED).length,
          lost: allLeads.filter((l) => l.status === LeadStatus.LOST).length,
        });
      } catch {
        // Error handled silently on dashboard
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  const statCards: StatCard[] = [
    {
      label: 'Total Leads',
      count: stats.total,
      icon: <Users className="w-6 h-6" />,
      gradient: 'from-primary-500 to-primary-700',
      textColor: 'text-primary-600 dark:text-primary-400',
    },
    {
      label: 'New Leads',
      count: stats.new,
      icon: <UserPlus className="w-6 h-6" />,
      gradient: 'from-blue-500 to-blue-700',
      textColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Qualified',
      count: stats.qualified,
      icon: <UserCheck className="w-6 h-6" />,
      gradient: 'from-emerald-500 to-emerald-700',
      textColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: 'Lost',
      count: stats.lost,
      icon: <UserX className="w-6 h-6" />,
      gradient: 'from-red-500 to-red-700',
      textColor: 'text-red-600 dark:text-red-400',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-surface-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
          Welcome back, {user?.name}. Here's your leads overview.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white shadow-md`}
              >
                {stat.icon}
              </div>
              <TrendingUp className={`w-4 h-4 ${stat.textColor}`} />
            </div>
            <p className="text-2xl font-bold text-surface-900 dark:text-white">
              {stat.count}
            </p>
            <p className="text-xs font-medium text-surface-500 dark:text-surface-400 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Leads */}
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-surface-200 dark:border-surface-700">
          <h2 className="text-base font-semibold text-surface-900 dark:text-white">
            Recent Leads
          </h2>
          <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">
            Latest leads added to the system
          </p>
        </div>

        {leads.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm text-surface-500">No leads yet. Start by adding your first lead.</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100 dark:divide-surface-700">
            {leads.map((lead) => (
              <div
                key={lead._id}
                className="flex items-center justify-between px-6 py-3.5 hover:bg-surface-50 dark:hover:bg-surface-700/30 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                    {lead.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">
                      {lead.name}
                    </p>
                    <p className="text-xs text-surface-500 dark:text-surface-400 truncate">
                      {lead.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      lead.status
                    )}`}
                  >
                    {lead.status}
                  </span>
                  <span className="text-xs text-surface-400 hidden sm:block">
                    {formatDate(lead.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
