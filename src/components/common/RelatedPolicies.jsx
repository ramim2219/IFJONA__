import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable related policies/links component
 * Used to cross-link between different policy pages
 */
const RelatedPolicies = ({ policies, className = '' }) => {
  return (
    <div className={`row gy-4 ${className}`}>
      {policies.map((policy, index) => (
        <div className="col-md-6" key={index}>
          <div className="border border-neutral-100 p-32 rounded-3 h-100">
            <h5 className="mb-16">
              {policy.icon} {policy.title}
            </h5>
            <p className="text-neutral-600 mb-24">{policy.description}</p>
            <a href={policy.href} className="btn btn-outline-main rounded-pill">
              {policy.buttonText || `View ${policy.title}`}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

RelatedPolicies.propTypes = {
  policies: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
      buttonText: PropTypes.string
    })
  ).isRequired,
  className: PropTypes.string
};

export default RelatedPolicies;
