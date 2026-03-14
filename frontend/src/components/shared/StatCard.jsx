import React from 'react';

const StatCard = ({ label, value, delta, deltaUp, icon: Icon, color, onClick }) => {
  return (
    <div className="stat-card" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <div className="stat-glow"></div>
      <div className="stat-icon" style={{ background: `var(--${color}-glow)` }}>
        {Icon && <Icon size={17} color={`var(--${color})`} />}
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-val" style={{ color: color ? `var(--${color})` : 'inherit' }}>{value}</div>
      {delta && (
        <div className="stat-delta">
          <span className={deltaUp ? 'up' : 'dn'}>
            {deltaUp ? '↑' : '↓'} {delta}
          </span>
          {' '}from last week
        </div>
      )}
    </div>
  );
};

export default StatCard;
