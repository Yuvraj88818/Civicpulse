import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import StatCards from '../../components/dashboard/StatCards';
import RecentActivityTable from '../../components/dashboard/RecentActivityTable';
import CategoryChart from '../../components/dashboard/CategoryChart';
import StatusChart from '../../components/dashboard/StatusChart';
import MonthlyTrendChart from '../../components/dashboard/MonthlyTrendChart';
import Spinner from '../../components/common/Spinner';

const AdminDashboard = () => {
  const { addToast } = useToast();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data.data);
      } catch (error) {
        addToast('Failed to load administrative metrics', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [addToast]);

  if (loading) return <Spinner text="Loading municipal analytics..." />;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Municipal Command Center</h2>
        <p className="text-sm text-slate-400 mt-1">City-wide complaint monitoring and infrastructure management.</p>
      </div>

      <StatCards summary={stats.summary} isAdmin={true} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        <CategoryChart data={stats.categoryStats} />
        <StatusChart data={stats.statusStats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        <div className="lg:col-span-2">
           <MonthlyTrendChart data={stats.monthlyTrends} />
        </div>
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 rounded-2xl h-full flex flex-col justify-center bg-indigo-950/20 border-indigo-500/20">
             <h3 className="text-base font-semibold text-slate-100 mb-2">Resolution Efficiency</h3>
             <div className="text-4xl font-extrabold text-emerald-400 mb-2">
               {stats.summary.totalComplaints > 0 
                ? Math.round((stats.summary.resolved / stats.summary.totalComplaints) * 100) 
                : 0}%
             </div>
             <p className="text-sm text-slate-400">of all reported issues have been successfully resolved.</p>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <RecentActivityTable complaints={stats.recentComplaints} isAdmin={true} />
      </div>
    </div>
  );
};

export default AdminDashboard;
