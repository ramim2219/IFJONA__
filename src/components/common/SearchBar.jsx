import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable search bar component
 * Used in Help Center and other pages with search functionality
 */
const SearchBar = ({ 
  value, 
  onChange, 
  placeholder = 'Search...', 
  className = '' 
}) => {
  return (
    <div className={`search-input-wrapper ${className}`}>
      <i className="ph ph-magnifying-glass search-icon"></i>
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  className: PropTypes.string
};

export default SearchBar;
