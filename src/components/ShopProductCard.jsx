import React from 'react'
import { Link } from 'react-router-dom'

const ShopProductCard = ({ 
  imageSrc, 
  title, 
  category = "Vegetables",
  oldPrice = "$28.99", 
  newPrice = "$14.99", 
  rating = "4.8", 
  reviews = "(17k)", 
  sold = "18/35",
  discount = "48% OFF",
  badgeText = null,
  badgeType = null,
  inStock = true
}) => (
  <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 col-12">
    <div className="product-card h-100 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 d-flex flex-column overflow-hidden">
      {/* Product Badge */}
      {badgeText && badgeType && (
        <div className={`badge ${badgeType} text-white py-4 px-12 rounded-pill position-absolute inset-block-start-0 inset-inline-start-0 ms-16 mt-16 z-2`}>
          {badgeText}
        </div>
      )}
      
      {/* Discount Badge - Show only if no custom badge */}
      {discount && !badgeText && (
        <div className="product-card__discount badge bg-danger-600 text-white py-4 px-12 rounded-pill position-absolute inset-block-start-0 inset-inline-start-0 ms-16 mt-16 z-2">
          {discount}
        </div>
      )}
      
      {/* Stock Status Badge */}
      {!inStock && (
        <div className="product-card__outofstock badge bg-gray-300 text-gray-700 py-4 px-12 rounded-pill position-absolute inset-block-start-0 inset-inline-end-0 me-16 mt-16 z-2">
          Out of Stock
        </div>
      )}
      
      {/* Product Image - Full width container */}
      <div className="product-card__image-container position-relative" style={{ height: "180px", backgroundColor: "#f9fafb" }}>
        <Link to="/product-details" className="w-100 h-100 d-block">
          <img 
            src={imageSrc} 
            alt={title} 
            className="product-image w-100 h-100 object-fit-contain p-16"
            style={{ objectPosition: 'center' }}
          />
        </Link>
      </div>
      
      {/* Product Content - Flex-grow to fill space */}
      <div className="product-card__content flex-grow-1 d-flex flex-column p-16 pt-12">
        {/* Category Tag */}
        <div className="mb-8">
          <span className="badge bg-gray-100 text-gray-700 text-xs py-4 px-8 rounded-pill">
            {category}
          </span>
        </div>
        
        {/* Title - Fixed height with ellipsis */}
        <h6 className="title text-lg fw-semibold mb-12 flex-grow-1" style={{ minHeight: "48px" }}>
          <Link 
            to="/product-details" 
            className="link hover-text-main-600 d-block h-100"
            style={{ 
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {title}
          </Link>
        </h6>
        
        {/* Rating */}
        <div className="flex-align gap-6 mb-12">
          <span className="text-xs fw-bold text-gray-600">{rating}</span>
          <span className="text-15 fw-bold text-warning-600 d-flex">
            <i className="ph-fill ph-star" />
          </span>
          <span className="text-xs fw-bold text-gray-600">{reviews}</span>
        </div>
        
        {/* Price */}
        <div className="product-card__price mb-16">
          <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
            {oldPrice}
          </span>
          <span className="text-heading text-lg fw-bold ms-8">
            {newPrice} <span className="text-gray-500 fw-normal text-sm">/each</span>
          </span>
        </div>
        
        {/* Stock/Sold Progress */}
        <div className="mb-16">
          <div className="flex-between mb-8">
            <span className="text-gray-700 text-xs fw-medium">Available:</span>
            <span className="text-gray-900 text-xs fw-bold">{sold}</span>
          </div>
          <div
            className="progress w-100 bg-gray-100 rounded-pill h-4"
            role="progressbar"
            aria-label="Stock availability"
          >
            <div
              className="progress-bar bg-main-600 rounded-pill"
              style={{ width: "35%" }}
            />
          </div>
        </div>
        
        {/* Add to Cart Button - Bottom aligned */}
        <div className="mt-auto pt-12 border-top border-gray-100">
          {inStock ? (
            <Link
              to="/cart"
              className="product-card__cart btn bg-main-600 text-white hover-bg-main-700 w-100 py-12 rounded-8 flex-center gap-8 fw-medium transition-2"
            >
              <i className="ph ph-shopping-cart text-lg" />
              <span>Add to Cart</span>
            </Link>
          ) : (
            <button
              disabled
              className="product-card__cart btn bg-gray-100 text-gray-500 w-100 py-12 rounded-8 flex-center gap-8 fw-medium cursor-not-allowed"
            >
              <i className="ph ph-x-circle text-lg" />
              <span>Out of Stock</span>
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default ShopProductCard;