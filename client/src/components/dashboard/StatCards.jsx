import React from 'react';
import { FileText, Clock, Loader2, CheckCircle2, XCircle, Users } from 'lucide-react';

const StatCards = ({ summary = {}, isAdmin = false }) => {
  const cards = [
    {
      title: 'Total Complaints',
      value: summary.totalComplaints || 0,
      icon: FileText,
      color: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10',
      borderColor: 'border-indigo-500/20'
    },
    {
      title: 'Pending Action',
      value: summary.pending || 0,
      icon: Clock,
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20'
    },
    {
      title: 'In Progress',
      value: summary.inProgress || 0,
      icon: Loader2,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    {
      title: 'Resolved',
      value: summary.resolved || 0,
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20'
    },
    {
      title: 'Rejected',
      value: summary.rejected || 0,
      icon: XCircle,
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/20'
    }
  ];

  if (isAdmin) {
    cards.push({
      title: 'Registered Users',
      value: summary.totalUsers || 0,
      icon: Users,
      color: 'text-violet-400',
      bgColor: 'bg-violet-500/10',
      borderColor: 'border-violet-500/20'
    });
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            className="glass-panel rounded-2xl p-4 transition-all duration-200 hover:border-slate-700 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`p-2 rounded-xl ${card.bgColor} ${card.color} ${card.borderColor} border`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold text-slate-100">{card.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;
