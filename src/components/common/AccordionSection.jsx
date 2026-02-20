import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable accordion section component
 * Used in Privacy, Terms, Refund, and Shipping pages
 */
const AccordionSection = ({ 
  icon, 
  title, 
  content, 
  defaultOpen = false,
  className = '' 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggleSection = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`accordion-section mb-24 border border-neutral-100 rounded-3 overflow-hidden ${className}`}>
      <div
        className="accordion-header d-flex align-items-center justify-content-between p-24 bg-color-one"
        onClick={toggleSection}
      >
        <div className="d-flex align-items-center gap-16">
          <span className="text-3xl">{icon}</span>
          <h5 className="mb-0">{title}</h5>
        </div>
        <button
          className="border-0 bg-transparent text-main-600 text-xl accordion-icon"
          aria-label="Toggle section"
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        >
          <i className="ph ph-caret-down" />
        </button>
      </div>

      {isOpen && (
        <div className="accordion-content p-24 bg-white">
          <div style={{ whiteSpace: 'pre-line' }}>
            <p className="text-neutral-600 mb-0">{content}</p>
          </div>
        </div>
      )}
    </div>
  );
};

AccordionSection.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  defaultOpen: PropTypes.bool,
  className: PropTypes.string
};

export default AccordionSection;
