import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable category filter component
 * Used in Help Center for filtering FAQs by category
 */
const CategoryFilter = ({ 
  categories, 
  activeCategory, 
  onCategoryChange,
  className = '' 
}) => {
  return (
    <div className={`d-flex flex-wrap gap-12 justify-content-center ${className}`}>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`category-btn btn rounded-pill px-24 py-12 ${
            activeCategory === category.id ? 'btn-main' : 'btn-outline-main'
          }`}
        >
          {category.icon && <span className="me-8">{category.icon}</span>}
          {category.name}
        </button>
      ))}
    </div>
  );
};

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      icon: PropTypes.string
    })
  ).isRequired,
  activeCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  className: PropTypes.string
};

export default CategoryFilter;
