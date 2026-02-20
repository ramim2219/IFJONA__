import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable step timeline component
 * Used in Returns and Help Center pages to show process steps
 */
const StepTimeline = ({ steps, variant = 'circle', className = '' }) => {
  if (variant === 'circle') {
    return (
      <div className={`row gy-4 ${className}`}>
        {steps.map((step, index) => (
          <div className="col-lg-3 col-sm-6" key={index}>
            <div className="text-center">
              <div className="step-circle w-64 h-64 flex-center bg-main-600 text-white rounded-circle mx-auto mb-16 text-2xl fw-bold">
                {index + 1}
              </div>
              <h6 className="mb-8">{step.title}</h6>
              <p className="text-neutral-600 text-sm mb-0">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Vertical timeline variant
  return (
    <div className={className}>
      {steps.map((step, index) => (
        <div className="timeline-item mb-32" key={index}>
          <div className="timeline-dot"></div>
          <h5 className="mb-8">
            {index + 1}. {step.title}
          </h5>
          <p className="text-neutral-600 mb-0">{step.description}</p>
        </div>
      ))}
    </div>
  );
};

StepTimeline.propTypes = {
  steps: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired
    })
  ).isRequired,
  variant: PropTypes.oneOf(['circle', 'vertical']),
  className: PropTypes.string
};

export default StepTimeline;
