import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Languages,
  Zap,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Activity,
  Database,
  Eye,
} from 'lucide-react';
import { DASHBOARD_STATS, CONFLICT_ALERTS, AUDIT_LOGS } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const activityData = [
  { day: 'Mon', documents: 45, conflicts: 2 },
  { day: 'Tue', documents: 62, conflicts: 1 },
  { day: 'Wed', documents: 38, conflicts: 4 },
  { day: 'Thu', documents: 71, conflicts: 2 },
  { day: 'Fri', documents: 55, conflicts: 3 },
  { day: 'Sat', documents: 28, conflicts: 0 },
  { day: 'Sun', documents: 43, conflicts: 0 },
];

const languageData = [
  { name: 'Tamil', value: 38, color: '#2563eb' },
  { name: 'English', value: 30, color: '#059669' },
  { name: 'Hindi', value: 18, color: '#d97706' },
  { name: 'Telugu', value: 9, color: '#7c3aed' },
  { name: 'Kannada', value: 5, color: '#e11d48' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const openConflicts = CONFLICT_ALERTS.filter((c) => c.status === 'OPEN');
  const criticalConflicts = openConflicts.filter((c) => c.severity === 'CRITICAL');
  const recentLogs = AUDIT_LOGS.slice(0, 5);

  const stats = [
    {
      label: 'Total Documents Indexed',
      value: DASHBOARD_STATS.indexedArchives.toLocaleString(),
      icon: Database,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      change: '+342 this week',
    },
    {
      label: 'Active Conflicts',
      value: openConflicts.length,
      icon: AlertTriangle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      change: `${criticalConflicts.length} critical`,
      urgent: true,
    },
    {
      label: 'Conflicts Resolved',
      value: DASHBOARD_STATS.conflictsResolved,
      icon: CheckCircle2,
      color: 'text-green-600',
      bg: 'bg-green-50',
      change: '82% resolution rate',
    },
    {
      label: 'AI Accuracy Rate',
      value: `${DASHBOARD_STATS.accuracyRate}%`,
      icon: Zap,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      change: `Avg ${DASHBOARD_STATS.avgProcessingTime} response`,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-slate-500 text-sm mt-1">
            Here's your governance intelligence overview for today.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/draft"
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20"
          >
            <FileText className="w-4 h-4" /> Draft New Policy
          </Link>
          <Link
            to="/conflicts"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
          >
            <AlertTriangle className="w-4 h-4" /> View Conflicts
          </Link>
        </div>
      </div>

      {/* Critical alert banner */}
      {criticalConflicts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-4 animate-pulse-glow">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-red-800 text-sm">Critical Conflict Detected</h3>
            <p className="text-red-600 text-xs mt-0.5">{criticalConflicts[0].title}</p>
          </div>
          <Link
            to="/conflicts"
            className="flex items-center gap-1 px-4 py-2 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700 transition-colors flex-shrink-0"
          >
            Review Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`bg-white rounded-2xl p-5 border ${
              stat.urgent ? 'border-red-200' : 'border-slate-100'
            } shadow-sm hover:shadow-md transition-shadow`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              {stat.urgent && (
                <span className="px-2 py-0.5 bg-red-100 text-red-700 text-[10px] font-bold rounded-full uppercase">
                  Urgent
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
            <p className={`text-xs mt-2 font-medium ${stat.urgent ? 'text-red-600' : 'text-green-600'}`}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary-600" /> Weekly Activity
            </h3>
            <span className="text-xs text-slate-400 font-medium">Last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={activityData}>
              <defs>
                <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="conflictGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                }}
              />
              <Area type="monotone" dataKey="documents" stroke="#3b82f6" fill="url(#docGrad)" strokeWidth={2} name="Documents" />
              <Area type="monotone" dataKey="conflicts" stroke="#ef4444" fill="url(#conflictGrad)" strokeWidth={2} name="Conflicts" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Language distribution */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="font-semibold text-slate-800 flex items-center gap-2 mb-4">
            <Languages className="w-4 h-4 text-primary-600" /> Archive Languages
          </h3>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={languageData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {languageData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {languageData.map((lang) => (
              <div key={lang.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span className="text-slate-600">{lang.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{lang.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: Recent conflicts + Audit log */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Open conflicts */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-500" /> Open Conflicts
            </h3>
            <Link to="/conflicts" className="text-xs text-primary-600 font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {openConflicts.slice(0, 3).map((conflict) => (
              <div key={conflict.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                <div
                  className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                    conflict.severity === 'CRITICAL'
                      ? 'bg-red-500'
                      : conflict.severity === 'HIGH'
                      ? 'bg-orange-500'
                      : 'bg-yellow-500'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{conflict.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-bold text-slate-500">{conflict.id}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        conflict.severity === 'CRITICAL'
                          ? 'bg-red-100 text-red-700'
                          : conflict.severity === 'HIGH'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {conflict.severity}
                    </span>
                    <span className="text-[10px] text-slate-400">{conflict.matchScore}% match</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent audit logs */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-600" /> Audit Trail
            </h3>
            <Link to="/audit" className="text-xs text-primary-600 font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    log.severity === 'CRITICAL'
                      ? 'bg-red-100'
                      : log.severity === 'HIGH'
                      ? 'bg-orange-100'
                      : 'bg-blue-100'
                  }`}
                >
                  <Activity
                    className={`w-4 h-4 ${
                      log.severity === 'CRITICAL'
                        ? 'text-red-600'
                        : log.severity === 'HIGH'
                        ? 'text-orange-600'
                        : 'text-blue-600'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-700 truncate">{log.details}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-400">{log.user}</span>
                    <span className="text-[10px] text-slate-300">•</span>
                    <span className="text-[10px] text-slate-400">
                      {new Date(log.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Shadow mode banner */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
            <Eye className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h3 className="font-bold text-white">Shadow Mode Active</h3>
            <p className="text-slate-400 text-sm">Day 24 of 30 • Running passively alongside human workflows</p>
          </div>
        </div>
        <Link
          to="/shadow"
          className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          View Report <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
