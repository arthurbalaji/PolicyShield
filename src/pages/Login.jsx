import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Lock, User, Eye, EyeOff, Building2, Fingerprint } from 'lucide-react';

const roles = [
  {
    key: 'collector',
    title: 'District Collector',
    name: 'Dr. Priya Sharma',
    clearance: 'TOP_SECRET',
    badgeColor: 'bg-red-600',
    description: 'Full access to all documents, policies, and administrative controls.',
  },
  {
    key: 'magistrate',
    title: 'District Magistrate',
    name: 'Raj Kumar Singh',
    clearance: 'SECRET',
    badgeColor: 'bg-orange-500',
    description: 'Access to departmental documents and policy drafting tools.',
  },
  {
    key: 'clerk',
    title: 'Junior Clerk',
    name: 'Anita Devi',
    clearance: 'RESTRICTED',
    badgeColor: 'bg-yellow-500',
    description: 'Limited access to assigned department documents only.',
  },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState('collector');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login(selectedRole);
      navigate('/');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-16 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative">
          {/* Emblem area */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-primary-600/30">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white tracking-tight">PolicyShield</h1>
              <p className="text-blue-300 text-sm font-medium mt-1">Cross-Lingual Precedent Engine</p>
            </div>
          </div>

          <p className="text-xl text-blue-100 leading-relaxed max-w-lg mb-10">
            AI-powered governance assistant that cross-references decades of English and vernacular archives to prevent policy conflicts before they become costly lawsuits.
          </p>

          {/* Key stats */}
          <div className="grid grid-cols-2 gap-4 max-w-md">
            {[
              { label: 'Documents Indexed', value: '34,219+' },
              { label: 'Languages Supported', value: '5 Regional' },
              { label: 'Conflicts Prevented', value: '128' },
              { label: 'Accuracy Rate', value: '96.7%' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-blue-300 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3 text-blue-300/60 text-xs">
            <Building2 className="w-4 h-4" />
            <span>NIC Compliant • MeghRaj Gov-Cloud • Zero Data Leakage</span>
          </div>
        </div>
      </div>

      {/* Right panel - login form */}
      <div className="flex-1 flex items-center justify-center px-6 lg:px-16">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">PolicyShield</h1>
              <p className="text-blue-300 text-xs">Cross-Lingual Precedent Engine</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Secure Login</h2>
              <p className="text-slate-500 text-sm mt-1">Access via NIC e-Office credentials</p>
            </div>

            <form onSubmit={handleLogin}>
              {/* Role Selector */}
              <div className="mb-5">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Select Role (RBAC Demo)
                </label>
                <div className="space-y-2">
                  {roles.map((role) => (
                    <button
                      key={role.key}
                      type="button"
                      onClick={() => setSelectedRole(role.key)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                        selectedRole === role.key
                          ? 'border-primary-500 bg-primary-50 shadow-md'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selectedRole === role.key ? 'bg-primary-600' : 'bg-slate-100'
                        }`}
                      >
                        <User
                          className={`w-5 h-5 ${
                            selectedRole === role.key ? 'text-white' : 'text-slate-400'
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-800">{role.title}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold text-white ${role.badgeColor}`}>
                            {role.clearance}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">{role.name}</p>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedRole === role.key
                            ? 'border-primary-600 bg-primary-600'
                            : 'border-slate-300'
                        }`}
                      >
                        {selectedRole === role.key && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Username */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  NIC User ID
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={roles.find((r) => r.key === selectedRole)?.name || ''}
                    readOnly
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value="••••••••"
                    readOnly
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 rounded-xl transition-all shadow-lg shadow-primary-600/30 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Authenticating via NIC...</span>
                  </>
                ) : (
                  <>
                    <Fingerprint className="w-5 h-5" />
                    <span>Secure Login</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-5 p-3 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-xs text-amber-700 text-center">
                <strong>Prototype Demo:</strong> Select any role above and click Login. No actual credentials required.
              </p>
            </div>
          </div>

          <p className="text-center text-slate-500 text-xs mt-6">
            © 2026 PolicyShield • National Informatics Centre • Government of India
          </p>
        </div>
      </div>
    </div>
  );
}
