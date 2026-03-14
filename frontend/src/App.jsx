import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import AccessDenied from './pages/AccessDenied';

// Core Pages
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Pharmacy from './pages/Pharmacy';
import Lab from './pages/Lab';
import Radiology from './pages/Radiology';
import Billing from './pages/Billing';
import Insurance from './pages/Insurance';
import Inventory from './pages/Inventory';
import OTManagement from './pages/OTManagement';
import Emergency from './pages/Emergency';

// New Pages
import CloudInfrastructure from './pages/CloudInfrastructure';
import IAM from './pages/IAM';
import UserManagement from './pages/UserManagement';
import EMR from './pages/EMR';
import HR from './pages/HR';
import Analytics from './pages/Analytics';
import Audit from './pages/Audit';
import SecurityPage from './pages/SecurityPage';
import Broadcasts from './pages/Broadcasts';

import './index.css';

const ComingSoon = ({ title }) => (
  <div className="card" style={{ padding: '80px', textAlign: 'center' }}>
    <div className="card-title" style={{ fontSize: '24px', marginBottom: '10px' }}>{title} Module</div>
    <div className="text3">This module is currently being migrated to React. Check back soon for the full AI-powered clinical experience.</div>
  </div>
);

const PrivateRoute = ({ children, title, breadcrumb, moduleKey }) => {
  const location = useLocation();
  const { user, loading, canAccessModule, getDefaultRoute } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (moduleKey && !canAccessModule(moduleKey)) {
    return (
      <Navigate
        to="/access-denied"
        replace
        state={{
          moduleKey,
          path: location.pathname,
          fallback: getDefaultRoute(),
        }}
      />
    );
  }
  return <Layout title={title} breadcrumb={breadcrumb}>{children}</Layout>;
};

const RootRedirect = () => {
  const { user, loading, getDefaultRoute } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={getDefaultRoute()} replace />;
};

const LoginRoute = () => {
  const { user, loading, getDefaultRoute } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (user) return <Navigate to={getDefaultRoute()} replace />;
  return <Login />;
};

const AccessDeniedRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <AccessDenied />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/access-denied" element={<AccessDeniedRoute />} />
          <Route path="/" element={<RootRedirect />} />
          <Route path="/dashboard" element={<PrivateRoute moduleKey="dashboard" title="Dashboard"><Dashboard /></PrivateRoute>} />
          
          {/* Infrastructure & Security */}
          <Route path="/cloud" element={<PrivateRoute moduleKey="cloud" title="Cloud Infrastructure" breadcrumb="System · Infrastructure"><CloudInfrastructure /></PrivateRoute>} />
          <Route path="/iam" element={<PrivateRoute moduleKey="iam" title="IAM / Access Control" breadcrumb="Security · IAM"><IAM /></PrivateRoute>} />
          <Route path="/users" element={<PrivateRoute moduleKey="users" title="User Management" breadcrumb="Personnel · Staff"><UserManagement /></PrivateRoute>} />
          <Route path="/security" element={<PrivateRoute moduleKey="security" title="Security Operations" breadcrumb="Infrastructure · Security"><SecurityPage /></PrivateRoute>} />
          <Route path="/audit" element={<PrivateRoute moduleKey="audit" title="Audit & Compliance" breadcrumb="Governance · Compliance"><Audit /></PrivateRoute>} />
          
          {/* Clinical */}
          <Route path="/patients" element={<PrivateRoute moduleKey="patients" title="Patients" breadcrumb="Clinical · Records"><Patients /></PrivateRoute>} />
          <Route path="/emr" element={<PrivateRoute moduleKey="emr" title="EMR / EHR" breadcrumb="Clinical · Medical Records"><EMR /></PrivateRoute>} />
          <Route path="/lab" element={<PrivateRoute moduleKey="lab" title="Laboratory" breadcrumb="Clinical · Diagnostics"><Lab /></PrivateRoute>} />
          <Route path="/radiology" element={<PrivateRoute moduleKey="radiology" title="Radiology" breadcrumb="Clinical · Imaging"><Radiology /></PrivateRoute>} />
          <Route path="/emergency" element={<PrivateRoute moduleKey="emergency" title="Emergency" breadcrumb="Clinical · Critical Care"><Emergency /></PrivateRoute>} />
          <Route path="/ot" element={<PrivateRoute moduleKey="ot" title="OT Management" breadcrumb="Operations · Surgery"><OTManagement /></PrivateRoute>} />
          
          {/* Operations */}
          <Route path="/pharmacy" element={<PrivateRoute moduleKey="pharmacy" title="Pharmacy" breadcrumb="Operations · Medication"><Pharmacy /></PrivateRoute>} />
          <Route path="/inventory" element={<PrivateRoute moduleKey="inventory" title="Inventory" breadcrumb="Operations · Supplies"><Inventory /></PrivateRoute>} />
          <Route path="/billing" element={<PrivateRoute moduleKey="billing" title="Billing" breadcrumb="Finance · Invoices"><Billing /></PrivateRoute>} />
          <Route path="/insurance" element={<PrivateRoute moduleKey="insurance" title="Insurance" breadcrumb="Finance · Claims"><Insurance /></PrivateRoute>} />
          <Route path="/hr" element={<PrivateRoute moduleKey="hr" title="HR & Staff" breadcrumb="Personnel · Human Resources"><HR /></PrivateRoute>} />
          
          {/* Analytics & Communication */}
          <Route path="/analytics" element={<PrivateRoute moduleKey="analytics" title="Analytics" breadcrumb="Business Intelligence · Reports"><Analytics /></PrivateRoute>} />
          <Route path="/broadcasts" element={<PrivateRoute moduleKey="integration" title="Broadcasting Messages" breadcrumb="Communication · Broadcast"><Broadcasts /></PrivateRoute>} />

          {/* Placeholders */}
          <Route path="/appointments" element={<PrivateRoute moduleKey="appointments" title="Appointments" breadcrumb="Clinical · Scheduling"><ComingSoon title="Appointments" /></PrivateRoute>} />
          <Route path="/ai" element={<PrivateRoute moduleKey="ai" title="Clinical AI" breadcrumb="Clinical · AI"><ComingSoon title="Clinical AI" /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
