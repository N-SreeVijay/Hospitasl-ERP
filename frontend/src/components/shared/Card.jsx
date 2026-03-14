import React from 'react';

const Card = ({ title, subtitle, extra, children, className = '' }) => {
  return (
    <div className={`card ${className}`}>
      {(title || subtitle || extra) && (
        <div className="card-hd mb16">
          <div>
            {title && <div className="card-title">{title}</div>}
            {subtitle && <div className="card-sub">{subtitle}</div>}
          </div>
          {extra && <div className="flex-r">{extra}</div>}
        </div>
      )}
      <div className="card-bd">
        {children}
      </div>
    </div>
  );
};

export default Card;
