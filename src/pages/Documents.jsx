import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Search,
  Filter,
  FileText,
  Languages,
  Calendar,
  Building2,
  ShieldCheck,
  Eye,
  Download,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Tag,
  Lock,
} from 'lucide-react';
import { DOCUMENTS } from '../data/mockData';

export default function Documents() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLang, setFilterLang] = useState('All');
  const [filterDept, setFilterDept] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [expandedDoc, setExpandedDoc] = useState(null);

  const languages = ['All', 'Tamil', 'English', 'Hindi', 'Telugu', 'Kannada', 'Tamil/English'];
  const departments = ['All', ...new Set(DOCUMENTS.map((d) => d.department))];

  const isRestricted = user?.rbacLevel === 'RESTRICTED';

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchSearch =
      searchQuery === '' ||
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchLang = filterLang === 'All' || doc.language === filterLang;
    const matchDept = filterDept === 'All' || doc.department === filterDept;
    // RBAC: Clerk can only see Revenue department
    const rbacFilter = isRestricted ? doc.department === 'Revenue' || doc.department === 'Land Revenue' : true;
    return matchSearch && matchLang && matchDept && rbacFilter;
  }).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'pages') return b.pages - a.pages;
    return a.title.localeCompare(b.title);
  });

  const langColorMap = {
    Tamil: 'bg-blue-100 text-blue-700',
    English: 'bg-green-100 text-green-700',
    Hindi: 'bg-orange-100 text-orange-700',
    Telugu: 'bg-purple-100 text-purple-700',
    Kannada: 'bg-pink-100 text-pink-700',
    'Tamil/English': 'bg-indigo-100 text-indigo-700',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Document Archive</h1>
        <p className="text-slate-500 text-sm mt-1">
          Browse {DOCUMENTS.length.toLocaleString()}+ indexed documents across 5 languages. PII automatically masked.
        </p>
      </div>

      {/* RBAC notice for clerk */}
      {isRestricted && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex items-center gap-3">
          <Lock className="w-5 h-5 text-yellow-600 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-yellow-800">Restricted Access</p>
            <p className="text-xs text-yellow-600">
              Your RBAC clearance level (RESTRICTED) limits access to Revenue department documents only.
              Contact your supervisor for elevated access.
            </p>
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents by title, reference, or content..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Language filter */}
          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-slate-400" />
            <select
              value={filterLang}
              onChange={(e) => setFilterLang(e.target.value)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {languages.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* Department filter */}
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-400" />
            <select
              value={filterDept}
              onChange={(e) => setFilterDept(e.target.value)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="date">Sort: Newest</option>
            <option value="title">Sort: A-Z</option>
            <option value="pages">Sort: Page Count</option>
          </select>
        </div>

        <p className="text-xs text-slate-400 mt-3">
          Showing {filteredDocs.length} of {DOCUMENTS.length} documents
        </p>
      </div>

      {/* Document list */}
      <div className="space-y-3">
        {filteredDocs.map((doc) => {
          const isExpanded = expandedDoc === doc.id;
          return (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div
                className="p-5 cursor-pointer"
                onClick={() => setExpandedDoc(isExpanded ? null : doc.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 text-sm">{doc.title}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                        {doc.reference}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${langColorMap[doc.language] || 'bg-slate-100 text-slate-600'}`}>
                        {doc.language}
                      </span>
                      <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-500">
                        {doc.type}
                      </span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(doc.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="text-[10px] text-slate-400">{doc.pages} pages</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {doc.piiMasked && (
                      <span className="flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">
                        <ShieldCheck className="w-3 h-3" /> PII Masked
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-[10px] bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-medium">
                      {doc.status}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="px-5 pb-5 space-y-4 border-t border-slate-100 pt-4 animate-fade-in">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Summary</p>
                    <p className="text-sm text-slate-700">{doc.summary}</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Department</p>
                      <p className="text-xs font-medium text-slate-800 mt-1">{doc.department}</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Language</p>
                      <p className="text-xs font-medium text-slate-800 mt-1">{doc.language}</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Pages</p>
                      <p className="text-xs font-medium text-slate-800 mt-1">{doc.pages}</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">PII Status</p>
                      <p className="text-xs font-medium text-green-700 mt-1">Auto-Masked ✓</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 flex items-center justify-center gap-1">
                      <Eye className="w-4 h-4" /> View Document
                    </button>
                    <button className="flex-1 py-2 bg-white text-slate-700 text-sm font-medium rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1">
                      <Download className="w-4 h-4" /> Download
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredDocs.length === 0 && (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-100">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-semibold text-slate-600">No documents found</h3>
          <p className="text-sm text-slate-400 mt-1">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
