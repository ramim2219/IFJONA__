import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable page header component
 * Used across all policy and informational pages
 */
const PageHeader = ({ 
  badge, 
  title, 
  description, 
  lastUpdated = null,
  className = '' 
}) => {
  return (
    <div className={`text-center mb-64 ${className}`}>
      {lastUpdated && (
        <div className="d-inline-flex align-items-center gap-8 bg-main-600 text-white px-16 py-6 rounded-pill mb-16">
          <i className="ph ph-clock"></i>
          <span className="text-sm">{lastUpdated}</span>
        </div>
      )}
      <span className="text-main-600 text-uppercase fw-semibold mb-16 d-block">
        {badge}
      </span>
      <h1 className="mb-16">{title}</h1>
      <p className="text-neutral-600 max-w-700 mx-auto">{description}</p>
    </div>
  );
};

PageHeader.propTypes = {
  badge: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  lastUpdated: PropTypes.string,
  className: PropTypes.string
};

export default PageHeader;
