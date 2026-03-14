import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, UserCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const credentialHints = [
  { role: 'super_admin', email: 'admin@medicore.local', password: 'admin123' },
  { role: 'admin', email: 'admin.role@medicore.local', password: 'adminrole123' },
  { role: 'doctor', email: 'rajan@medicore.local', password: 'doctor123' },
  { role: 'nurse', email: 'sunitha@medicore.local', password: 'nurse123' },
  { role: 'receptionist', email: 'reema@medicore.local', password: 'reception123' },
  { role: 'pharmacist', email: 'pharmacist@medicore.local', password: 'pharmacy123' },
  { role: 'lab_technician', email: 'labtech@medicore.local', password: 'labtech123' },
  { role: 'radiology_technician', email: 'radiology@medicore.local', password: 'radiology123' },
  { role: 'billing_staff', email: 'billing@medicore.local', password: 'billing123' },
  { role: 'insurance_coordinator', email: 'insurance@medicore.local', password: 'insurance123' },
  { role: 'inventory_manager', email: 'inventory@medicore.local', password: 'inventory123' },
  { role: 'ot_manager', email: 'otmanager@medicore.local', password: 'otmanager123' },
  { role: 'emergency_staff', email: 'er@medicore.local', password: 'emergency123' },
  { role: 'hr_manager', email: 'hr@medicore.local', password: 'hr123' },
  { role: 'analyst', email: 'analyst@medicore.local', password: 'analyst123' },
  { role: 'auditor', email: 'auditor@medicore.local', password: 'auditor123' },
  { role: 'security_officer', email: 'security@medicore.local', password: 'security123' },
  { role: 'integration_admin', email: 'integration@medicore.local', password: 'integration123' },
  { role: 'patient', email: 'patient@medicore.local', password: 'patient123' },
];

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, getDefaultRoute } = useAuth();
  const navigate = useNavigate();

  const onFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submitLogin = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    const result = await login(form.email, form.password);

    if (!result.success) {
      setError(result.message || 'Unable to login. Please verify your credentials.');
      setSubmitting(false);
      return;
    }

    navigate(result.redirectTo || getDefaultRoute(), { replace: true });
    setSubmitting(false);
  };

  const fillCredentials = (email, password) => {
    setForm({ email, password });
    setError('');
  };

  return (
    <div className="login-shell">
      <div className="login-backdrop"></div>
      <div className="login-wrap">
        <section className="login-panel">
          <div className="login-brand">
            <div className="login-brand-mark">
              <Building2 size={20} />
            </div>
            <div>
              <h1>MediCore ERP</h1>
              <p>Unified role-based sign in for all hospital modules</p>
            </div>
          </div>

          <form onSubmit={submitLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Work Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="username"
                value={form.email}
                onChange={onFieldChange}
                placeholder="name@medicore.local"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={form.password}
                onChange={onFieldChange}
                placeholder="Enter password"
                required
              />
            </div>

            {error ? <div className="login-error">{error}</div> : null}

            <button className="login-submit" type="submit" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </section>

        <aside className="login-hints">
          <h2>Quick Role Access</h2>
          <p>Use any demo credential below for auto-fill and role-based module login.</p>
          <div className="hint-grid">
            {credentialHints.map((hint) => {
              return (
                <button
                  type="button"
                  className="hint-card"
                  key={hint.email}
                  onClick={() => fillCredentials(hint.email, hint.password)}
                >
                  <div className="hint-role">
                    <UserCircle2 size={14} />
                    {hint.role}
                  </div>
                  <div className="hint-meta">{hint.email}</div>
                  <div className="hint-meta">{hint.password}</div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Login;
