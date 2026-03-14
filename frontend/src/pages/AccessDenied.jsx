import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldX, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AccessDenied = () => {
  const location = useLocation();
  const { getDefaultRoute } = useAuth();

  const deniedPath = location.state?.path || 'Unknown path';
  const deniedModule = location.state?.moduleKey || 'restricted module';
  const homeRoute = getDefaultRoute();

  return (
    <div className="denied-shell">
      <div className="denied-panel">
        <div className="denied-icon">
          <ShieldX size={24} />
        </div>

        <h1>Access Denied</h1>
        <p>
          Your current role does not have permission to access this module.
        </p>

        <div className="denied-meta">
          <div>
            <span>Requested Module</span>
            <strong>{deniedModule.replace(/_/g, ' ')}</strong>
          </div>
          <div>
            <span>Requested Route</span>
            <strong>{deniedPath}</strong>
          </div>
        </div>

        <div className="denied-actions">
          <Link to={homeRoute} className="btn btn-primary">
            Go To Allowed Home
            <ArrowRight size={14} />
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Switch Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;
