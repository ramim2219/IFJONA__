import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

const BannerOne = () => {
  // =========================
  // Dummy Slides Data
  // =========================
  const slides = [
    {
      id: 1,
      title: "Fresh Fruits",
      subtitle: "Get healthy and fresh organic fruits delivered to your home.",
      image: "/assets/images/hero/hero1.png",
    },
    {
      id: 2,
      title: "Electronics",
      subtitle: "Discover the latest gadgets and electronics at best prices.",
      image: "/assets/images/hero/hero2.png",
    },
  ];

  // =========================
  // Arrow component
  // =========================
  const Arrow = ({ className, onClick, icon }) => (
    <button
      type="button"
      onClick={onClick}
      className={`${className} slick-arrow flex-center rounded-circle bg-white text-xl hover-bg-main-600 hover-text-white transition-1`}
      aria-label="slider arrow"
    >
      <i className={`ph ${icon}`} />
    </button>
  );

  // =========================
  // Slider settings
  // =========================
  const settings = useMemo(
    () => ({
      dots: false,
      arrows: true,
      infinite: true,
      speed: 1200,
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 4000,
      nextArrow: <Arrow icon="ph-caret-right" />,
      prevArrow: <Arrow icon="ph-caret-left" />,
    }),
    []
  );

  return (
    <div className="banner">
      <div className="container container-lg">
        <div className="banner-item rounded-24 overflow-hidden position-relative arrow-center">
          
          {/* Scroll Down */}
          <a
            href="#featureSection"
            className="scroll-down w-84 h-84 text-center flex-center bg-main-600 rounded-circle border border-5 text-white border-white position-absolute start-50 translate-middle-x bottom-0 hover-bg-main-800"
          >
            <i className="ph ph-caret-double-down" />
          </a>

          {/* Background */}
          <img
            src="/assets/images/bg/banner-bg.png"
            alt=""
            className="banner-img position-absolute inset-0 w-100 h-100 z-n1 object-fit-cover rounded-24"
          />

          {/* Slider */}
          <div className="banner-slider">
            <Slider {...settings}>
              {slides.map((slide) => (
                <div className="banner-slider__item" key={slide.id}>
                  <div className="banner-slider__inner flex-between position-relative">
                    
                    {/* Content */}
                    <div className="banner-item__content">
                      <h1 className="banner-item__title bounce">
                        {slide.title}
                      </h1>

                      <p className="banner-item__subtitle mt-12 mb-24 text-white-75">
                        {slide.subtitle}
                      </p>

                      <Link
                        to="/shop"
                        className="btn btn-main d-inline-flex align-items-center rounded-pill gap-8"
                      >
                        Explore Shop
                        <i className="ph ph-shopping-cart-simple text-xl" />
                      </Link>
                    </div>

                    {/* Image */}
                    <div className="banner-item__thumb">
                      <img src={slide.image} alt={slide.title} />
                    </div>

                  </div>
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BannerOne;