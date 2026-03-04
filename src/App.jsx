import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import PolicyDraft from './pages/PolicyDraft';
import Documents from './pages/Documents';
import Conflicts from './pages/Conflicts';
import AuditLogs from './pages/AuditLogs';
import ShadowMode from './pages/ShadowMode';
import Settings from './pages/Settings';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();
  
  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
      <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="draft" element={<PolicyDraft />} />
        <Route path="documents" element={<Documents />} />
        <Route path="conflicts" element={<Conflicts />} />
        <Route path="audit" element={<AuditLogs />} />
        <Route path="shadow" element={<ShadowMode />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
