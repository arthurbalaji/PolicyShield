import { useState } from 'react';
import {
  User,
  Shield,
  Bell,
  Globe,
  Database,
  Lock,
  Eye,
  Server,
  Save,
  ChevronRight,
  Languages,
  Palette,
  Wifi,
  Key,
  Info,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile & RBAC', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'language', label: 'Language & NLP', icon: Languages },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'system', label: 'System', icon: Server },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 text-sm mt-1">
          Configure system preferences, RBAC levels, NLP pipelines, and MeghRaj integration.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar tabs */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm transition-colors border-b border-slate-50 last:border-0 ${
                  activeTab === tab.id
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="flex-1 text-left">{tab.label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-40" />
              </button>
            ))}
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4">User Profile</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{user?.name}</p>
                    <p className="text-sm text-slate-500">{user?.role}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        user?.clearance === 'TOP_SECRET' ? 'bg-red-100 text-red-700' :
                        user?.clearance === 'SECRET' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {user?.clearance}
                      </span>
                      <span className="text-[10px] text-slate-400">RBAC Level</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Designation</label>
                    <input
                      type="text"
                      defaultValue={user?.role}
                      disabled
                      className="w-full px-3 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">District</label>
                    <input
                      type="text"
                      defaultValue="Coimbatore"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">State</label>
                    <input
                      type="text"
                      defaultValue="Tamil Nadu"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>

              {/* RBAC permissions */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-primary-500" />
                  Zero-Trust RBAC Permissions
                </h3>
                <div className="space-y-3">
                  {[
                    { perm: 'View Dashboard & Stats', granted: true, level: 'RESTRICTED' },
                    { perm: 'Browse Document Archive', granted: true, level: 'RESTRICTED' },
                    { perm: 'Draft New Policies', granted: user?.clearance !== 'RESTRICTED', level: 'SECRET' },
                    { perm: 'View Full Conflict Details', granted: user?.clearance !== 'RESTRICTED', level: 'SECRET' },
                    { perm: 'Resolve Conflicts', granted: user?.clearance === 'TOP_SECRET', level: 'TOP_SECRET' },
                    { perm: 'Approve Policies', granted: user?.clearance === 'TOP_SECRET', level: 'TOP_SECRET' },
                    { perm: 'View Unmasked PII', granted: user?.clearance === 'TOP_SECRET', level: 'TOP_SECRET' },
                    { perm: 'System Settings', granted: user?.clearance === 'TOP_SECRET', level: 'TOP_SECRET' },
                  ].map((p) => (
                    <div key={p.perm} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div className="flex items-center gap-3">
                        {p.granted ? (
                          <div className="w-6 h-6 bg-green-100 rounded-lg flex items-center justify-center">
                            <Eye className="w-3.5 h-3.5 text-green-600" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center">
                            <Lock className="w-3.5 h-3.5 text-red-500" />
                          </div>
                        )}
                        <span className="text-sm text-slate-700">{p.perm}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        p.level === 'TOP_SECRET' ? 'bg-red-50 text-red-600' :
                        p.level === 'SECRET' ? 'bg-orange-50 text-orange-600' :
                        'bg-blue-50 text-blue-600'
                      }`}>
                        {p.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-5">
              <h3 className="text-sm font-semibold text-slate-700 mb-2">Notification Preferences</h3>
              {[
                { label: 'Critical conflict alerts', desc: 'Immediate notification when CRITICAL conflicts are detected', default: true },
                { label: 'Policy approval updates', desc: 'Notify when a policy you drafted is approved or returned', default: true },
                { label: 'Shadow Mode reports', desc: 'Daily summary of shadow audit findings', default: true },
                { label: 'New document ingestion', desc: 'When new documents are indexed from e-Office', default: false },
                { label: 'RBAC access attempts', desc: 'Alert on unauthorized access attempts to restricted documents', default: true },
                { label: 'System maintenance', desc: 'MeghRaj Gov-Cloud scheduled maintenance windows', default: false },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{n.label}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{n.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={n.default} className="sr-only peer" />
                    <div className="w-10 h-5 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'language' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary-500" />
                  Bhashini NLP Configuration
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Primary Language</label>
                    <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>English</option>
                      <option>Hindi</option>
                      <option>Tamil</option>
                      <option>Kannada</option>
                      <option>Telugu</option>
                      <option>Malayalam</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-2 block">Enabled Translation Pairs</label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Tamil ↔ English', 'Hindi ↔ English', 'Kannada ↔ English', 'Telugu ↔ English', 'Malayalam ↔ English', 'Hindi ↔ Tamil'].map((pair) => (
                        <label key={pair} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-100">
                          <input type="checkbox" defaultChecked className="accent-primary-600" />
                          <span className="text-xs text-slate-700">{pair}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">OCR Engine</label>
                    <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>Bhashini Regional OCR (Default)</option>
                      <option>Tesseract + Indic Models</option>
                      <option>Google Cloud Vision (External)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Database className="w-4 h-4 text-primary-500" />
                  AI Model Configuration
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">LLM Backend</label>
                    <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>Llama-3 8B (Local - Air-Gapped)</option>
                      <option>Llama-3 70B (Local - Air-Gapped)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-500 mb-1 block">Vector Database</label>
                    <select className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>ChromaDB (Sovereign - MeghRaj)</option>
                      <option>FAISS (Local)</option>
                    </select>
                  </div>
                  <div className="bg-blue-50 p-3 rounded-xl border border-blue-200 flex items-start gap-2">
                    <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-700">
                      <strong>Strict RAG Mode:</strong> AI only retrieves and surfaces existing precedents — it never generates or modifies legal text. All outputs include clickable source PDF links for human verification.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Key className="w-4 h-4 text-primary-500" />
                  Authentication & Security
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Two-Factor Authentication', desc: 'Require OTP via Aadhaar-linked mobile', enabled: true },
                    { label: 'Session Timeout', desc: 'Auto-logout after 30 minutes of inactivity', enabled: true },
                    { label: 'IP Whitelisting', desc: 'Only allow access from NIC network ranges', enabled: true },
                    { label: 'Biometric Auth', desc: 'Aadhaar eKYC verification for TOP_SECRET operations', enabled: false },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{s.label}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{s.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={s.enabled} className="sr-only peer" />
                        <div className="w-10 h-5 bg-slate-200 peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-primary-500" />
                  PII Masking Configuration
                </h3>
                <div className="space-y-3">
                  {['Aadhaar Numbers', 'Phone Numbers', 'Email Addresses', 'Bank Account Details', 'Land Survey Numbers', 'Personal Names in Legal Docs'].map((field) => (
                    <label key={field} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-sm text-slate-700">{field}</span>
                      <input type="checkbox" defaultChecked className="accent-primary-600 w-4 h-4" />
                    </label>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mt-3 flex items-center gap-1">
                  <Shield className="w-3 h-3" /> PII is masked before Vector DB indexing as per IT Act 2000, Section 43A
                </p>
              </div>
            </div>
          )}

          {activeTab === 'system' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Server className="w-4 h-4 text-primary-500" />
                  MeghRaj Gov-Cloud Status
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Cloud Region', value: 'NIC Delhi (Primary)', status: 'active' },
                    { label: 'DR Site', value: 'NIC Hyderabad', status: 'standby' },
                    { label: 'Storage Used', value: '47.3 GB / 500 GB', status: 'active' },
                    { label: 'Vector DB Size', value: '12,847 embeddings', status: 'active' },
                    { label: 'API Gateway', value: 'NIC eGov Gateway', status: 'active' },
                    { label: 'SSL Certificate', value: 'gov.in Wildcard (Valid)', status: 'active' },
                  ].map((item) => (
                    <div key={item.label} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] text-slate-500 uppercase font-bold">{item.label}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className={`w-2 h-2 rounded-full ${item.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                        <p className="text-xs font-medium text-slate-700">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-primary-500" />
                  Integration Endpoints
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'e-Office API', url: 'https://eoffice.gov.in/api/v2', status: 'Connected' },
                    { name: 'Bhashini Translation', url: 'https://bhashini.gov.in/ulca/v1', status: 'Connected' },
                    { name: 'DigiLocker', url: 'https://api.digilocker.gov.in/v3', status: 'Optional' },
                    { name: 'NIC LDAP', url: 'ldaps://ldap.nic.in:636', status: 'Connected' },
                  ].map((ep) => (
                    <div key={ep.name} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{ep.name}</p>
                        <p className="text-xs text-slate-400 font-mono">{ep.url}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        ep.status === 'Connected' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {ep.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <p className="text-xs text-slate-500">
                  <strong>PolicyShield v1.0.0</strong> — Cross-Lingual Precedent Engine<br />
                  Built for NIC compliance • IT Act 2000 § 43A • RTI Act 2005 § 4(1)(a)<br />
                  © 2025 PolicyShield — India Innovates Initiative
                </p>
              </div>
            </div>
          )}

          {/* Save button */}
          <div className="mt-6 flex items-center gap-3">
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
            {saved && (
              <span className="text-sm text-green-600 font-medium animate-fade-in">
                ✓ Settings saved successfully
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
