import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable policy/feature card component with hover animations
 * Used across About, Privacy, Terms, Refund, Help Center, and Shipping pages
 */
const PolicyCard = ({ icon, title, description, className = '' }) => {
  return (
    <div className={`policy-card text-center p-32 bg-color-one rounded-3 h-100 ${className}`}>
      <div className="policy-icon mb-24">
        <span className="text-4xl d-block">{icon}</span>
      </div>
      <h5 className="mb-12">{title}</h5>
      <p className="text-neutral-600 text-sm mb-0">{description}</p>
    </div>
  );
};

PolicyCard.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  className: PropTypes.string
};

export default PolicyCard;
