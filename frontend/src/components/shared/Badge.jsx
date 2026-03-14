import React from 'react';

const Badge = ({ children, variant = 'blue', className = '' }) => {
  const variantClass = `b-${variant}`;
  return (
    <span className={`badge ${variantClass} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
