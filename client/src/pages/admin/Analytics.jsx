import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useToast } from '../../context/ToastContext';
import CategoryChart from '../../components/dashboard/CategoryChart';
import StatusChart from '../../components/dashboard/StatusChart';
import MonthlyTrendChart from '../../components/dashboard/MonthlyTrendChart';
import Spinner from '../../components/common/Spinner';
import { BarChart3 } from 'lucide-react';

const Analytics = () => {
  const { addToast } = useToast();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data.data);
      } catch (error) {
        addToast('Failed to load analytics', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [addToast]);

  if (loading) return <Spinner text="Compiling analytics..." />;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-indigo-400" />
          Analytics & Insights
        </h2>
        <p className="text-sm text-slate-400 mt-1">Deep dive into municipal resolution efficiency and infrastructure metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div className="w-full">
           <MonthlyTrendChart data={stats.monthlyTrends} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CategoryChart data={stats.categoryStats} />
          <StatusChart data={stats.statusStats} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
