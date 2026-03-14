import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, Cloud, ShieldCheck, Users, 
  UserRound, Calendar, FileText, Sparkles, 
  Beaker, Radius, Tablet, DollarSign, 
  ShieldQuestion, Package, Activity, Zap,
  Briefcase, BarChart3, ClipboardCheck, Lock, Radio
} from 'lucide-react';

const NavItem = ({ to, icon: Icon, label, badge, badgeColor }) => (
  <NavLink 
    to={to} 
    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
  >
    <Icon size={15} />
    {label}
    {badge && <span className={`nav-badge ${badgeColor}`}>{badge}</span>}
  </NavLink>
);

const Sidebar = () => {
  const { user, canAccessModule } = useAuth();

  const sections = [
    {
      label: 'Overview',
      items: [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', moduleKey: 'dashboard' },
        { to: '/cloud', icon: Cloud, label: 'Cloud Infrastructure', moduleKey: 'cloud', badge: 'Live', badgeColor: 'green' },
      ],
    },
    {
      label: 'Security & Access',
      items: [
        { to: '/iam', icon: ShieldCheck, label: 'IAM / Access Control', moduleKey: 'iam' },
        { to: '/users', icon: Users, label: 'User Management', moduleKey: 'users' },
      ],
    },
    {
      label: 'Clinical',
      items: [
        { to: '/patients', icon: UserRound, label: 'Patients', moduleKey: 'patients', badge: '12', badgeColor: 'red' },
        { to: '/appointments', icon: Calendar, label: 'Appointments', moduleKey: 'appointments' },
        { to: '/emr', icon: FileText, label: 'EMR / EHR', moduleKey: 'emr' },
        { to: '/ai', icon: Sparkles, label: 'Clinical AI', moduleKey: 'ai', badge: 'AI', badgeColor: 'cyan' },
        { to: '/lab', icon: Beaker, label: 'Laboratory', moduleKey: 'lab' },
        { to: '/radiology', icon: Radius, label: 'Radiology', moduleKey: 'radiology' },
      ],
    },
    {
      label: 'Operations',
      items: [
        { to: '/pharmacy', icon: Tablet, label: 'Pharmacy', moduleKey: 'pharmacy' },
        { to: '/billing', icon: DollarSign, label: 'Billing', moduleKey: 'billing', badge: '3', badgeColor: 'amber' },
        { to: '/insurance', icon: ShieldQuestion, label: 'Insurance', moduleKey: 'insurance' },
        { to: '/inventory', icon: Package, label: 'Inventory', moduleKey: 'inventory' },
        { to: '/ot', icon: Activity, label: 'OT Management', moduleKey: 'ot' },
        { to: '/emergency', icon: Zap, label: 'Emergency', moduleKey: 'emergency', badge: '2', badgeColor: 'red' },
      ],
    },
    {
      label: 'Admin',
      items: [
        { to: '/hr', icon: Briefcase, label: 'HR & Staff', moduleKey: 'hr' },
        { to: '/analytics', icon: BarChart3, label: 'Analytics', moduleKey: 'analytics' },
        { to: '/audit', icon: ClipboardCheck, label: 'Audit & Compliance', moduleKey: 'audit' },
        { to: '/security', icon: Lock, label: 'Security', moduleKey: 'security' },
        { to: '/broadcasts', icon: Radio, label: 'Broadcasting Msgs', moduleKey: 'integration' },
      ],
    },
  ];

  const visibleSections = sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => canAccessModule(item.moduleKey)),
    }))
    .filter((section) => section.items.length > 0);

  const initials = (user?.full_name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const roleText = (user?.role || 'staff').replace(/_/g, ' ');

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">
          <Zap size={18} fill="currentColor" />
          <div className="pulse-ring"></div>
        </div>
        <div className="brand-text">
          <div className="name">MediCore ERP</div>
          <div className="sub">Cloud Hospital OS</div>
        </div>
      </div>

      {visibleSections.map((section) => (
        <div className="nav-section" key={section.label}>
          <div className="nav-label">{section.label}</div>
          {section.items.map((item) => (
            <NavItem
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              badge={item.badge}
              badgeColor={item.badgeColor}
            />
          ))}
        </div>
      ))}

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-av">{initials}</div>
          <div>
            <div className="user-name">{user?.full_name || 'Hospital User'}</div>
            <div className="user-role">{roleText}</div>
          </div>
          <div className="cloud-status">
            <div className="cloud-dot"></div>
            Live
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
