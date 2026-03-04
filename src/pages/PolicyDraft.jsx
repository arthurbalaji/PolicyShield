import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Send,
  Sparkles,
  FileSearch,
  ChevronRight,
  ExternalLink,
  Languages,
  Shield,
  Loader2,
  X,
} from 'lucide-react';
import { POLICY_TEMPLATES } from '../data/mockData';

const MOCK_CONFLICTS = [
  {
    id: 1,
    severity: 'CRITICAL',
    title: 'Contradicts Tamil Nadu Wetlands Conservation Rules (2019)',
    reference: 'RO-2019/WL/889',
    language: 'Tamil',
    matchScore: 94.2,
    excerpt: '...அனைத்து ஈரநில பகுதிகள் பாதுகாக்கப்பட்ட நிலமாக அறிவிக்கப்படுகின்றன...',
    translation: 'All wetland areas are hereby declared as protected land under the Tamil Nadu Wetlands Conservation Rules.',
    risk: '₹47 Crore litigation exposure',
    recommendation: 'Remove wetland parcels from acquisition scope. Consider alternative non-protected land parcels in adjacent survey numbers.',
  },
  {
    id: 2,
    severity: 'HIGH',
    title: 'Overlaps with Forest Conservation Act Directive',
    reference: 'FC-2021/TN/234',
    language: 'Hindi',
    matchScore: 87.5,
    excerpt: '...मैंग्रोव क्षेत्र के 500 मीटर के भीतर किसी भी निर्माण गतिविधि की अनुमति नहीं है...',
    translation: 'No construction activity is permitted within 500 meters of designated mangrove zones as per MoEFCC guidelines.',
    risk: '₹23 Crore project delay',
    recommendation: 'Adjust project boundary to maintain 500m buffer from mangrove zones. Apply for MoEFCC exemption if buffer reduction is necessary.',
  },
  {
    id: 3,
    severity: 'MEDIUM',
    title: 'Potential inconsistency with compensation guidelines',
    reference: 'LA-2022/REV/112',
    language: 'English',
    matchScore: 68.4,
    excerpt: 'Standard compensation for wetland-classified parcels shall be calculated at 2x the prevailing market rate...',
    translation: null,
    risk: '₹12 Crore budget overrun risk',
    recommendation: 'Verify compensation calculations align with 2x multiplier for wetland parcels as mandated in Revenue guidelines.',
  },
];

export default function PolicyDraft() {
  const { user } = useAuth();
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [policyTitle, setPolicyTitle] = useState('');
  const [policyContent, setPolicyContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [conflicts, setConflicts] = useState([]);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [expandedConflict, setExpandedConflict] = useState(null);
  const [showTranslation, setShowTranslation] = useState({});

  const handleAnalyze = () => {
    if (!policyContent.trim()) return;
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setConflicts([]);
    setAnalysisProgress(0);

    // Simulate analysis with progress
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);

    setTimeout(() => {
      clearInterval(interval);
      setAnalysisProgress(100);
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisComplete(true);
        setConflicts(MOCK_CONFLICTS);
      }, 500);
    }, 3500);
  };

  const handleLoadSample = () => {
    setPolicyTitle('GO-2026/LA/0047 - Land Acquisition for Tambaram Bypass Road');
    setPolicyContent(
      `GOVERNMENT OF TAMIL NADU
REVENUE & DISASTER MANAGEMENT DEPARTMENT

Government Order No. GO-2026/LA/0047

Subject: Acquisition of land parcels in Tambaram Taluk for the proposed 4-lane Outer Ring Road Bypass project.

1. The Government hereby orders the acquisition of 247 acres of land in the following survey numbers of Tambaram Taluk, Kanchipuram District:
   - Survey Nos. 445/1, 445/2, 446/3, 447/1 (Pallikaranai area - 89 acres)
   - Survey Nos. 512/1, 512/4, 513/2 (Perungudi area - 78 acres)
   - Survey Nos. 601/2, 602/1, 602/3 (Sholinganallur area - 80 acres)

2. The District Collector, Kanchipuram is directed to initiate proceedings under the Right to Fair Compensation and Transparency in Land Acquisition Act, 2013.

3. Compensation shall be calculated as per prevailing market rates with applicable multipliers for agricultural and residential zones.

4. The National Highways Authority of India (NHAI) shall be the requisitioning body.

5. All existing structures, water bodies, and environmental features within the acquisition zone shall be documented and assessed.

6. This order shall take effect immediately upon publication in the Tamil Nadu Government Gazette.

(By order of the Governor)
Secretary to Government`
    );
    setSelectedTemplate('TPL-001');
  };

  const severityConfig = {
    CRITICAL: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'bg-red-600', icon: '🔴' },
    HIGH: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', badge: 'bg-orange-500', icon: '🟠' },
    MEDIUM: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', badge: 'bg-yellow-500', icon: '🟡' },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Policy Drafting</h1>
          <p className="text-slate-500 text-sm mt-1">
            Draft policies and run cross-lingual conflict analysis powered by PolicyShield AI.
          </p>
        </div>
        <button
          onClick={handleLoadSample}
          className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors"
        >
          Load Sample Draft
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Editor */}
        <div className="space-y-4">
          {/* Template Select */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Policy Template</label>
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select template...</option>
              {POLICY_TEMPLATES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.category})
                </option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Policy Title / Reference</label>
            <input
              type="text"
              value={policyTitle}
              onChange={(e) => setPolicyTitle(e.target.value)}
              placeholder="e.g., GO-2026/LA/0047 - Land Acquisition Order"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-semibold text-slate-700">Policy Content</label>
              <span className="text-xs text-slate-400">{policyContent.length} characters</span>
            </div>
            <textarea
              value={policyContent}
              onChange={(e) => setPolicyContent(e.target.value)}
              placeholder="Paste or type your draft policy content here...&#10;&#10;PolicyShield AI will cross-reference it against 34,000+ documents across 5 languages to detect conflicts."
              rows={16}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !policyContent.trim()}
            className="w-full py-3.5 bg-primary-600 text-white rounded-2xl text-sm font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing across 34,219 documents...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Run Cross-Lingual Conflict Analysis
              </>
            )}
          </button>
        </div>

        {/* Right: Results */}
        <div className="space-y-4">
          {/* Analysis status */}
          {isAnalyzing && (
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center">
                  <FileSearch className="w-5 h-5 text-primary-600 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">PolicyShield AI Analysis</h3>
                  <p className="text-xs text-slate-500">Cross-referencing archives via Strict RAG</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Parsing policy content...', done: analysisProgress > 15 },
                  { label: 'Querying English archives (12,867 docs)...', done: analysisProgress > 35 },
                  { label: 'Querying Tamil archives via Bhashini (13,023 docs)...', done: analysisProgress > 55 },
                  { label: 'Querying Hindi archives (6,148 docs)...', done: analysisProgress > 70 },
                  { label: 'Querying Telugu & Kannada archives (2,181 docs)...', done: analysisProgress > 85 },
                  { label: 'Generating conflict report...', done: analysisProgress >= 100 },
                ].map((step) => (
                  <div key={step.label} className="flex items-center gap-3">
                    {step.done ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    ) : analysisProgress > 0 ? (
                      <Loader2 className="w-4 h-4 text-primary-500 animate-spin flex-shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-slate-200 flex-shrink-0" />
                    )}
                    <span className={`text-xs ${step.done ? 'text-green-700 font-medium' : 'text-slate-500'}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className="h-full bg-primary-600 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(analysisProgress, 100)}%` }}
                />
              </div>
            </div>
          )}

          {/* Results */}
          {analysisComplete && (
            <>
              {/* Summary */}
              <div className={`rounded-2xl p-5 border shadow-sm ${
                conflicts.length > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'
              }`}>
                <div className="flex items-center gap-3">
                  {conflicts.length > 0 ? (
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                  <div>
                    <h3 className={`font-bold text-sm ${conflicts.length > 0 ? 'text-red-800' : 'text-green-800'}`}>
                      {conflicts.length} Conflict{conflicts.length !== 1 ? 's' : ''} Detected
                    </h3>
                    <p className={`text-xs ${conflicts.length > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      Scanned 34,219 documents across 5 languages in 2.3 seconds
                    </p>
                  </div>
                </div>
              </div>

              {/* Conflict cards */}
              {conflicts.map((conflict, idx) => {
                const cfg = severityConfig[conflict.severity];
                const isExpanded = expandedConflict === conflict.id;
                return (
                  <div
                    key={conflict.id}
                    className={`conflict-card ${cfg.bg} border ${cfg.border} rounded-2xl overflow-hidden shadow-sm`}
                    style={{ animationDelay: `${idx * 150}ms` }}
                  >
                    <div
                      className="p-5 cursor-pointer"
                      onClick={() => setExpandedConflict(isExpanded ? null : conflict.id)}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-lg">{cfg.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${cfg.badge}`}>
                              {conflict.severity}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">{conflict.matchScore}% match</span>
                          </div>
                          <h4 className={`font-semibold text-sm ${cfg.text}`}>{conflict.title}</h4>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="flex items-center gap-1 text-[10px] bg-white/60 px-2 py-0.5 rounded-full text-slate-600">
                              <FileText className="w-3 h-3" /> {conflict.reference}
                            </span>
                            <span className="flex items-center gap-1 text-[10px] bg-white/60 px-2 py-0.5 rounded-full text-slate-600">
                              <Languages className="w-3 h-3" /> {conflict.language}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 pb-5 space-y-4 border-t border-slate-200/50 pt-4 animate-fade-in">
                        {/* Source excerpt */}
                        <div>
                          <p className="text-xs font-semibold text-slate-600 mb-1">
                            Original Source ({conflict.language})
                          </p>
                          <div className="bg-white/80 p-3 rounded-xl text-sm text-slate-700 font-mono border border-slate-200">
                            {conflict.excerpt}
                          </div>
                        </div>

                        {/* Translation */}
                        {conflict.translation && (
                          <div>
                            <p className="text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
                              <Languages className="w-3 h-3" /> Bhashini Translation (English)
                            </p>
                            <div className="bg-white/80 p-3 rounded-xl text-sm text-slate-700 border border-slate-200">
                              {conflict.translation}
                            </div>
                          </div>
                        )}

                        {/* Risk */}
                        <div className="flex items-center gap-2 bg-white/80 p-3 rounded-xl border border-slate-200">
                          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] font-bold text-slate-500 uppercase">Estimated Risk</p>
                            <p className="text-sm font-bold text-red-700">{conflict.risk}</p>
                          </div>
                        </div>

                        {/* Recommendation */}
                        <div className="bg-blue-50 p-3 rounded-xl border border-blue-200">
                          <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">AI Recommendation</p>
                          <p className="text-xs text-blue-800">{conflict.recommendation}</p>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <button className="flex-1 py-2 bg-white text-sm font-medium text-slate-700 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center gap-1">
                            <ExternalLink className="w-3.5 h-3.5" /> View Source PDF
                          </button>
                          <button className="flex-1 py-2 bg-primary-600 text-sm font-medium text-white rounded-xl hover:bg-primary-700 flex items-center justify-center gap-1">
                            <Shield className="w-3.5 h-3.5" /> Mark Reviewed
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Overall recommendation */}
              {conflicts.length > 0 && (
                <div className="bg-slate-800 rounded-2xl p-5 text-white">
                  <h4 className="font-bold text-sm mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-blue-400" /> PolicyShield Recommendation
                  </h4>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    This draft policy has <strong>{conflicts.length} conflicts</strong> with existing precedents across multiple languages. 
                    The most critical conflict involves protected wetland designations in Tamil records from 2019.
                    <strong> Do not proceed with signing until all critical and high-severity conflicts are resolved.</strong> 
                    Estimated combined litigation risk: <strong className="text-red-400">₹82 Crore</strong>.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Empty state */}
          {!isAnalyzing && !analysisComplete && (
            <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="font-semibold text-slate-700 mb-2">Ready to Analyze</h3>
              <p className="text-sm text-slate-500 max-w-xs">
                Paste your draft policy on the left and click "Run Cross-Lingual Conflict Analysis" to detect potential conflicts.
              </p>
              <div className="mt-6 text-xs text-slate-400 space-y-1">
                <p>✓ Strict RAG — AI only finds, never writes law</p>
                <p>✓ Direct links to original scanned source PDFs</p>
                <p>✓ Cross-lingual: English, Tamil, Hindi, Telugu, Kannada</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
