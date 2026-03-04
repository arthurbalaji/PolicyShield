import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Clock,
  User,
  FileText,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Eye,
  Edit3,
  Trash2,
  Upload,
  LogIn,
  LogOut,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { AUDIT_LOGS } from '../data/mockData';

const ACTION_ICONS = {
  'Login': LogIn,
  'Policy Upload': Upload,
  'Conflict Detection': AlertTriangle,
  'Document Access': Eye,
  'Policy Approved': CheckCircle2,
  'Conflict Resolved': Shield,
  'Setting Change': Settings,
  'Policy Draft': Edit3,
  'Logout': LogOut,
  'Document Delete': Trash2,
  'Bulk Export': Download,
  'Access Denied': Shield,
  'PII Masking Applied': Shield,
  'Translation Request': FileText,
};

const SEVERITY_STYLES = {
  LOW: 'bg-blue-100 text-blue-700',
  MEDIUM: 'bg-yellow-100 text-yellow-700',
  HIGH: 'bg-orange-100 text-orange-700',
  CRITICAL: 'bg-red-100 text-red-700',
  INFO: 'bg-slate-100 text-slate-600',
};

export default function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAction, setFilterAction] = useState('All');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 8;

  const uniqueActions = [...new Set(AUDIT_LOGS.map((l) => l.action))];

  const filtered = AUDIT_LOGS.filter((log) => {
    const matchQ =
      searchQuery === '' ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchAction = filterAction === 'All' || log.action === filterAction;
    const matchSev = filterSeverity === 'All' || log.severity === filterSeverity;
    return matchQ && matchAction && matchSev;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Audit Trail</h1>
          <p className="text-slate-500 text-sm mt-1">
            Immutable, timestamped log of all system actions – compliant with CIC & RTI requirements.
          </p>
        </div>
        <button className="px-4 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 flex items-center gap-2">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-slate-800">{AUDIT_LOGS.length}</p>
          <p className="text-xs text-slate-500">Total Events</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-orange-600">
            {AUDIT_LOGS.filter((l) => l.severity === 'HIGH' || l.severity === 'CRITICAL').length}
          </p>
          <p className="text-xs text-slate-500">High Severity</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-green-600">
            {AUDIT_LOGS.filter((l) => l.action.includes('Approved') || l.action.includes('Resolved')).length}
          </p>
          <p className="text-xs text-slate-500">Resolutions</p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <p className="text-2xl font-bold text-slate-800">
            {[...new Set(AUDIT_LOGS.map((l) => l.user))].length}
          </p>
          <p className="text-xs text-slate-500">Active Users</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
            placeholder="Search by action, user, or details..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <select
          value={filterAction}
          onChange={(e) => { setFilterAction(e.target.value); setPage(1); }}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Actions</option>
          {uniqueActions.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
        <select
          value={filterSeverity}
          onChange={(e) => { setFilterSeverity(e.target.value); setPage(1); }}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Severities</option>
          <option value="INFO">Info</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="CRITICAL">Critical</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase">Timestamp</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase">Action</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase">User</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase">Details</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase">IP Address</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase">Severity</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((log) => {
                const Icon = ACTION_ICONS[log.action] || FileText;
                return (
                  <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1 text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-xs whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleString('en-IN', {
                            day: 'numeric', month: 'short',
                            hour: '2-digit', minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-3.5 h-3.5 text-primary-600" />
                        </div>
                        <span className="font-medium text-slate-700 text-xs">
                          {log.action}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center">
                          <User className="w-3 h-3 text-slate-600" />
                        </div>
                        <span className="text-xs text-slate-600">{log.user}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 max-w-xs">
                      <p className="text-xs text-slate-600 truncate">{log.details}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs text-slate-400 font-mono">{log.ipAddress}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${SEVERITY_STYLES[log.severity] || 'bg-slate-100 text-slate-600'}`}>
                        {log.severity}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length} events
          </p>
          <div className="flex items-center gap-1">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`w-8 h-8 text-xs rounded-lg font-medium ${
                  page === i + 1
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="p-1.5 rounded-lg hover:bg-slate-100 disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Compliance note */}
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-start gap-3">
        <Shield className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-semibold text-slate-600">Immutable Audit Compliance</p>
          <p className="text-xs text-slate-500 mt-0.5">
            All log entries are cryptographically hashed and stored on MeghRaj Gov-Cloud. Audit records satisfy Section 4(1)(a) of RTI Act 2005 and CIC transparency guidelines. Logs cannot be altered or deleted.
          </p>
        </div>
      </div>
    </div>
  );
}
