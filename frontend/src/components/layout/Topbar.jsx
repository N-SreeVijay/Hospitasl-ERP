import React from 'react';
import { Search, Bell, Sparkles } from 'lucide-react';
import Button from '../shared/Button';
import { useAuth } from '../../context/AuthContext';

const Topbar = ({ title, breadcrumb }) => {
  const { logout, user } = useAuth();

  const initials = (user?.full_name || 'User')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <header className="header">
      <div>
        <div className="header-title">{title || 'Dashboard'}</div>
        <div className="header-breadcrumb">{breadcrumb || 'MediCore ERP · Cloud Platform'}</div>
      </div>
      <div className="h-spacer"></div>
      
      <div className="search-bar">
        <Search size={13} />
        Search patients, staff, records...
        <kbd>⌘K</kbd>
      </div>

      <Button variant="ghost" onClick={logout}>Logout</Button>

      <div className="ai-badge">
        <div className="ai-dot"></div>
        MediCore AI
        <Sparkles size={13} />
      </div>

      <div className="hbtn">
        <Bell size={15} />
        <div className="notif-dot"></div>
      </div>

      <div className="hbtn">
        <div className="user-av" style={{ width: '30px', height: '30px', fontSize: '10px' }}>{initials}</div>
      </div>
    </header>
  );
};

export default Topbar;
