import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import api from '../../services/api';
import StatCards from '../../components/dashboard/StatCards';
import RecentActivityTable from '../../components/dashboard/RecentActivityTable';
import Spinner from '../../components/common/Spinner';

const CitizenDashboard = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data.data);
      } catch (error) {
        addToast('Failed to load dashboard metrics', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [addToast]);

  if (loading) return <Spinner text="Loading your dashboard..." />;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Welcome back, {user?.name}</h2>
        <p className="text-sm text-slate-400 mt-1">Here is the overview of your submitted municipal complaints.</p>
      </div>

      <StatCards summary={stats.summary} isAdmin={false} />

      <div className="pt-4">
        <RecentActivityTable complaints={stats.recentComplaints} isAdmin={false} />
      </div>
    </div>
  );
};

export default CitizenDashboard;
