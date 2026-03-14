import React from 'react';

const Button = ({ children, variant = 'primary', size = '', className = '', icon: Icon, ...props }) => {
  const sizeClass = size ? `btn-${size}` : '';
  const variantClass = `btn-${variant}`;
  
  return (
    <button className={`btn ${variantClass} ${sizeClass} ${className}`} {...props}>
      {Icon && <Icon size={13} />}
      {children}
    </button>
  );
};

export default Button;
