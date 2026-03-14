import React, { createContext, useContext, useState, useEffect } from 'react';
import client from '../api/client';

const AuthContext = createContext();

const MODULE_ROUTE_MAP = {
  dashboard: '/dashboard',
  cloud: '/cloud',
  iam: '/iam',
  users: '/users',
  security: '/security',
  audit: '/audit',
  patients: '/patients',
  appointments: '/appointments',
  emr: '/emr',
  ai: '/ai',
  lab: '/lab',
  radiology: '/radiology',
  emergency: '/emergency',
  ot: '/ot',
  pharmacy: '/pharmacy',
  inventory: '/inventory',
  billing: '/billing',
  insurance: '/insurance',
  hr: '/hr',
  analytics: '/analytics',
  integration: '/broadcasts',
};

const MODULE_ORDER = Object.keys(MODULE_ROUTE_MAP);

const getFirstAllowedRouteForRole = (moduleAccess, role) => {
  const firstAllowedModule = MODULE_ORDER.find((moduleKey) => (moduleAccess[moduleKey] || []).includes(role));
  return firstAllowedModule ? MODULE_ROUTE_MAP[firstAllowedModule] : '/login';
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState({ module_access: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrapAuth = async () => {
      const token = localStorage.getItem('authToken');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const [meRes, permissionRes] = await Promise.all([
          client.get('/auth/me'),
          client.get('/auth/permissions'),
        ]);

        setUser({
          full_name: meRes.data.full_name,
          email: meRes.data.email,
          role: meRes.data.role,
        });
        setPermissions(permissionRes.data || { module_access: {} });
      } catch {
        localStorage.removeItem('authToken');
        setUser(null);
        setPermissions({ module_access: {} });
      } finally {
        setLoading(false);
      }
    };

    bootstrapAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await client.post('/auth/login', { email, password });
      const { access_token, full_name, role } = res.data;
      localStorage.setItem('authToken', access_token);

      const permissionsRes = await client.get('/auth/permissions');
      const nextPermissions = permissionsRes.data || { module_access: {} };
      setPermissions(nextPermissions);

      setUser({
        full_name: full_name || 'Hospital User',
        email,
        role,
      });

      return {
        success: true,
        redirectTo: getFirstAllowedRouteForRole(nextPermissions.module_access || {}, role),
      };
    } catch (err) {
      return { success: false, message: err.response?.data?.detail || 'Login failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setUser(null);
    setPermissions({ module_access: {} });
  };

  const canAccessModule = (moduleKey) => {
    if (!moduleKey || !user?.role) {
      return false;
    }

    const allowedRoles = permissions?.module_access?.[moduleKey] || [];
    return allowedRoles.includes(user.role);
  };

  const getDefaultRoute = () => {
    const firstAllowedModule = MODULE_ORDER.find((moduleKey) => canAccessModule(moduleKey));
    return firstAllowedModule ? MODULE_ROUTE_MAP[firstAllowedModule] : '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, permissions, canAccessModule, getDefaultRoute }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
