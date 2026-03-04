import { useState } from 'react';
import {
  Shield,
  Eye,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BarChart3,
  Clock,
  Activity,
  TrendingUp,
  FileText,
  Zap,
  Play,
  Pause,
  RotateCcw,
  Calendar,
} from 'lucide-react';
import { SHADOW_MODE_STATS } from '../data/mockData';

export default function ShadowMode() {
  const [isRunning, setIsRunning] = useState(true);
  const stats = SHADOW_MODE_STATS;

  const progressPercent = Math.round((stats.currentDay / stats.totalDays) * 100);

  const dailyResults = [
    { day: 1, conflicts: 2, accuracy: 78 },
    { day: 3, conflicts: 1, accuracy: 80 },
    { day: 5, conflicts: 3, accuracy: 82 },
    { day: 7, conflicts: 1, accuracy: 85 },
    { day: 10, conflicts: 4, accuracy: 87 },
    { day: 12, conflicts: 2, accuracy: 89 },
    { day: 14, conflicts: 3, accuracy: 90 },
    { day: 16, conflicts: 1, accuracy: 91 },
    { day: 18, conflicts: 5, accuracy: 92 },
    { day: 20, conflicts: 2, accuracy: 93 },
    { day: 22, conflicts: 3, accuracy: 94 },
    { day: 24, conflicts: 2, accuracy: 94.2 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Shadow Mode</h1>
          <p className="text-slate-500 text-sm mt-1">
            Zero-risk passive audit — PolicyShield observes and logs conflicts without blocking any workflow.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-4 py-2.5 text-sm font-medium rounded-xl flex items-center gap-2 ${
              isRunning
                ? 'bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isRunning ? 'Pause Audit' : 'Resume Audit'}
          </button>
          <button className="px-4 py-2.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 flex items-center gap-2">
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      {/* Progress banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-400 animate-pulse' : 'bg-orange-400'}`} />
            <span className="text-sm font-medium opacity-90">
              {isRunning ? 'Shadow Audit Active' : 'Shadow Audit Paused'}
            </span>
          </div>
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-4xl font-bold">Day {stats.currentDay}</h2>
            <p className="text-white/70 text-sm mb-1">of {stats.totalDays}-day evaluation period</p>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 mb-2">
            <div
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-white/70">
            <span>{progressPercent}% complete</span>
            <span>{stats.totalDays - stats.currentDay} days remaining</span>
          </div>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Overall Accuracy</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats.accuracy}%</p>
          <p className="text-xs text-slate-400 mt-1">Target: ≥ 90%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Policies Scanned</span>
          </div>
          <p className="text-3xl font-bold text-slate-800">{stats.policiesScanned}</p>
          <p className="text-xs text-slate-400 mt-1">~{Math.round(stats.policiesScanned / stats.currentDay)}/day avg</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Conflicts Found</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">{stats.conflictsDetected}</p>
          <p className="text-xs text-slate-400 mt-1">{stats.truePositives} true positives</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-xs text-slate-500 font-medium">Avg Response Time</span>
          </div>
          <p className="text-3xl font-bold text-purple-600">{stats.avgResponseTime}</p>
          <p className="text-xs text-slate-400 mt-1">Per cross-lingual scan</p>
        </div>
      </div>

      {/* Detection accuracy breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Confusion matrix style */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary-500" />
            Detection Performance
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-green-700">{stats.truePositives}</p>
              <p className="text-[10px] text-green-600 font-medium uppercase">True Positives</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4 text-center border border-red-200">
              <XCircle className="w-6 h-6 text-red-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-red-600">{stats.falsePositives}</p>
              <p className="text-[10px] text-red-500 font-medium uppercase">False Positives</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center border border-orange-200">
              <AlertTriangle className="w-6 h-6 text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-orange-600">{stats.missedConflicts}</p>
              <p className="text-[10px] text-orange-500 font-medium uppercase">Missed Conflicts</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <Shield className="w-6 h-6 text-blue-600 mx-auto mb-1" />
              <p className="text-2xl font-bold text-blue-700">
                {Math.round((stats.truePositives / (stats.truePositives + stats.falsePositives)) * 100)}%
              </p>
              <p className="text-[10px] text-blue-600 font-medium uppercase">Precision</p>
            </div>
          </div>
        </div>

        {/* Daily timeline */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary-500" />
            Daily Audit Timeline
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar">
            {dailyResults.map((d) => (
              <div key={d.day} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-slate-600">D{d.day}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-600">{d.conflicts} conflicts detected</span>
                    <span className="text-xs font-bold text-green-600">{d.accuracy}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div
                      className="bg-gradient-to-r from-primary-400 to-green-400 rounded-full h-1.5"
                      style={{ width: `${d.accuracy}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Language coverage */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4 text-primary-500" />
          Cross-Lingual Coverage During Shadow Audit
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { lang: 'Tamil', docs: 142, accuracy: 95 },
            { lang: 'Hindi', docs: 198, accuracy: 96 },
            { lang: 'Kannada', docs: 87, accuracy: 93 },
            { lang: 'Telugu', docs: 64, accuracy: 91 },
            { lang: 'Malayalam', docs: 52, accuracy: 90 },
            { lang: 'English', docs: 310, accuracy: 98 },
          ].map((l) => (
            <div key={l.lang} className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
              <p className="text-xs font-medium text-slate-600">{l.lang}</p>
              <p className="text-lg font-bold text-slate-800 mt-1">{l.docs}</p>
              <p className="text-[10px] text-slate-400">docs scanned</p>
              <div className="mt-2 bg-slate-200 rounded-full h-1.5">
                <div
                  className="bg-primary-500 rounded-full h-1.5"
                  style={{ width: `${l.accuracy}%` }}
                />
              </div>
              <p className="text-[10px] text-green-600 font-medium mt-1">{l.accuracy}% acc</p>
            </div>
          ))}
        </div>
      </div>

      {/* Go-live recommendation */}
      <div className={`rounded-2xl p-6 border ${
        stats.accuracy >= 90
          ? 'bg-green-50 border-green-200'
          : 'bg-orange-50 border-orange-200'
      }`}>
        <div className="flex items-start gap-4">
          {stats.accuracy >= 90 ? (
            <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" />
          ) : (
            <AlertTriangle className="w-8 h-8 text-orange-600 flex-shrink-0" />
          )}
          <div>
            <h3 className={`font-semibold ${stats.accuracy >= 90 ? 'text-green-800' : 'text-orange-800'}`}>
              {stats.accuracy >= 90
                ? '✅ System Ready for Active Deployment'
                : '⏳ More evaluation needed'}
            </h3>
            <p className={`text-sm mt-1 ${stats.accuracy >= 90 ? 'text-green-700' : 'text-orange-700'}`}>
              {stats.accuracy >= 90
                ? `With ${stats.accuracy}% accuracy and ${stats.truePositives} true positives over ${stats.currentDay} days, PolicyShield exceeds the 90% threshold for go-live. Recommend transitioning to Active Mode with human-in-the-loop confirmation.`
                : `Current accuracy (${stats.accuracy}%) has not reached the 90% threshold. Continue shadow audit for the remaining ${stats.totalDays - stats.currentDay} days.`}
            </p>
            {stats.accuracy >= 90 && (
              <button className="mt-3 px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700">
                Request Go-Live Approval
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
