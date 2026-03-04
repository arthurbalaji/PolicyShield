import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Filter,
  Search,
  ExternalLink,
  Languages,
  FileText,
  Shield,
  ChevronDown,
  ChevronUp,
  MapPin,
  DollarSign,
  User,
  Calendar,
} from 'lucide-react';
import { CONFLICT_ALERTS } from '../data/mockData';

export default function Conflicts() {
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = CONFLICT_ALERTS.filter((c) => {
    const matchSev = filterSeverity === 'All' || c.severity === filterSeverity;
    const matchStatus = filterStatus === 'All' || c.status === filterStatus;
    const matchSearch = searchQuery === '' || 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSev && matchStatus && matchSearch;
  });

  const openCount = CONFLICT_ALERTS.filter((c) => c.status === 'OPEN').length;
  const resolvedCount = CONFLICT_ALERTS.filter((c) => c.status === 'RESOLVED').length;
  const criticalCount = CONFLICT_ALERTS.filter((c) => c.severity === 'CRITICAL' && c.status === 'OPEN').length;

  const severityConfig = {
    CRITICAL: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-600', dot: 'bg-red-500' },
    HIGH: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', badge: 'bg-orange-500', dot: 'bg-orange-500' },
    MEDIUM: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', badge: 'bg-yellow-500', dot: 'bg-yellow-500' },
    LOW: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', badge: 'bg-blue-500', dot: 'bg-blue-500' },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Conflict Alerts</h1>
        <p className="text-slate-500 text-sm mt-1">
          Cross-lingual policy conflicts detected by the PolicyShield Precedent Engine.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-red-800">{openCount}</p>
            <p className="text-xs text-red-600">Open Conflicts ({criticalCount} critical)</p>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-green-800">{resolvedCount}</p>
            <p className="text-xs text-green-600">Resolved</p>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-800">₹200 Cr+</p>
            <p className="text-xs text-blue-600">Estimated Risk Prevented</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conflicts..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <select
          value={filterSeverity}
          onChange={(e) => setFilterSeverity(e.target.value)}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Severities</option>
          <option value="CRITICAL">Critical</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Status</option>
          <option value="OPEN">Open</option>
          <option value="RESOLVED">Resolved</option>
        </select>
      </div>

      {/* Conflict list */}
      <div className="space-y-4">
        {filtered.map((conflict) => {
          const cfg = severityConfig[conflict.severity];
          const isExpanded = expandedId === conflict.id;
          return (
            <div
              key={conflict.id}
              className={`${cfg.bg} border ${cfg.border} rounded-2xl overflow-hidden shadow-sm conflict-card`}
            >
              <div
                className="p-5 cursor-pointer"
                onClick={() => setExpandedId(isExpanded ? null : conflict.id)}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-3 h-3 rounded-full mt-1.5 ${cfg.dot} flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${cfg.badge}`}>
                        {conflict.severity}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        conflict.status === 'OPEN' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {conflict.status}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{conflict.id}</span>
                      <span className="text-[10px] text-slate-400">{conflict.matchScore}% match</span>
                    </div>
                    <h3 className={`font-semibold text-sm ${cfg.text}`}>{conflict.title}</h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{conflict.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[10px] bg-white/50 px-2 py-0.5 rounded-full text-slate-600 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> {conflict.draftPolicy} → {conflict.conflictingDoc}
                      </span>
                      <span className="text-[10px] bg-white/50 px-2 py-0.5 rounded-full text-slate-600 flex items-center gap-1">
                        <Languages className="w-3 h-3" /> {conflict.conflictingLang}
                      </span>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </div>
              </div>

              {isExpanded && (
                <div className="px-5 pb-5 space-y-4 border-t border-slate-200/40 pt-4 animate-fade-in">
                  {/* Full description */}
                  <p className="text-sm text-slate-700">{conflict.description}</p>

                  {/* Source excerpts */}
                  {conflict.sourceExcerpt && (
                    <div>
                      <p className="text-xs font-semibold text-slate-600 mb-1">
                        Original Source ({conflict.conflictingLang})
                      </p>
                      <div className="bg-white/70 p-3 rounded-xl text-sm font-mono text-slate-700 border border-slate-200">
                        {conflict.sourceExcerpt}
                      </div>
                    </div>
                  )}
                  {conflict.translatedExcerpt && (
                    <div>
                      <p className="text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
                        <Languages className="w-3 h-3" /> Bhashini Translation (English)
                      </p>
                      <div className="bg-white/70 p-3 rounded-xl text-sm text-slate-700 border border-slate-200">
                        {conflict.translatedExcerpt}
                      </div>
                    </div>
                  )}

                  {/* Meta grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {conflict.affectedArea && (
                      <div className="bg-white/70 rounded-xl p-3 border border-slate-200">
                        <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> Affected Area
                        </p>
                        <p className="text-xs font-medium text-slate-800 mt-1">{conflict.affectedArea}</p>
                      </div>
                    )}
                    {conflict.estimatedRisk && (
                      <div className="bg-white/70 rounded-xl p-3 border border-slate-200">
                        <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                          <DollarSign className="w-3 h-3" /> Risk
                        </p>
                        <p className="text-xs font-bold text-red-700 mt-1">{conflict.estimatedRisk}</p>
                      </div>
                    )}
                    <div className="bg-white/70 rounded-xl p-3 border border-slate-200">
                      <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> Flagged
                      </p>
                      <p className="text-xs font-medium text-slate-800 mt-1">
                        {new Date(conflict.flaggedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    {conflict.resolvedBy && (
                      <div className="bg-white/70 rounded-xl p-3 border border-slate-200">
                        <p className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                          <User className="w-3 h-3" /> Resolved By
                        </p>
                        <p className="text-xs font-medium text-green-700 mt-1">{conflict.resolvedBy}</p>
                      </div>
                    )}
                  </div>

                  {/* Resolution */}
                  {conflict.resolution && (
                    <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                      <p className="text-[10px] font-bold text-green-700 uppercase mb-1">✓ Resolution</p>
                      <p className="text-xs text-green-800">{conflict.resolution}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button className="flex-1 py-2.5 bg-white text-sm font-medium text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1">
                      <ExternalLink className="w-4 h-4" /> View Source PDF
                    </button>
                    <button className="flex-1 py-2.5 bg-white text-sm font-medium text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1">
                      <FileText className="w-4 h-4" /> View Draft Policy
                    </button>
                    {conflict.status === 'OPEN' && (
                      <button className="flex-1 py-2.5 bg-primary-600 text-sm font-medium text-white rounded-xl hover:bg-primary-700 flex items-center justify-center gap-1">
                        <Shield className="w-4 h-4" /> Mark Resolved
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
          <CheckCircle2 className="w-12 h-12 text-green-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-600">No conflicts match your filters</h3>
          <p className="text-sm text-slate-400 mt-1">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
