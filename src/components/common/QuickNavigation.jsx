import React, { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable quick navigation sidebar component
 * Used in Privacy Policy page
 */
const QuickNavigation = ({ title = 'Quick Navigation', links, className = '' }) => {
  const [activeSection, setActiveSection] = useState(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(`section-${id}`);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <div className={`quick-nav ${className}`}>
      <h4>{title}</h4>
      {links.map((link) => (
        <div
          key={link.id}
          className={`quick-nav-item ${activeSection === link.id ? 'active' : ''}`}
          onClick={() => scrollToSection(link.id)}
        >
          {link.title}
        </div>
      ))}
    </div>
  );
};

QuickNavigation.propTypes = {
  title: PropTypes.string,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired
    })
  ).isRequired,
  className: PropTypes.string
};

export default QuickNavigation;
