import React, { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";

const FeatureOne = () => {
  const sliderRef = useRef(null);

  // ✅ Dummy categories
  const categories = [
    { id: 1, name: "Beauty & Personal Care", image: "/assets/images/categories/cat-1.png" },
    { id: 2, name: "Home & Living", image: "/assets/images/categories/cat-2.png" },
    { id: 3, name: "Fashion", image: "/assets/images/categories/cat-3.png" },
    { id: 4, name: "Electronics", image: "/assets/images/categories/cat-4.png" },
    { id: 5, name: "Gym Equipements", image: "/assets/images/categories/cat-5.png" },
    { id: 6, name: "Groceries", image: "/assets/images/categories/cat-6.png" },
    { id: 7, name: "Automotive", image: "/assets/images/categories/cat-7.png" },
    { id: 8, name: "Baby Toys", image: "/assets/images/categories/cat-8.png" },
    { id: 9, name: "Sports Outdoors", image: "/assets/images/categories/cat-9.png" },
  ];

  // Slider settings
  const settings = useMemo(
    () => ({
      dots: false,
      arrows: false,
      infinite: true,
      speed: 1000,
      slidesToShow: 10,
      slidesToScroll: 1,
      initialSlide: 0,
      responsive: [
        { breakpoint: 1699, settings: { slidesToShow: 9 } },
        { breakpoint: 1599, settings: { slidesToShow: 8 } },
        { breakpoint: 1399, settings: { slidesToShow: 6 } },
        { breakpoint: 992, settings: { slidesToShow: 5 } },
        { breakpoint: 768, settings: { slidesToShow: 4 } },
        { breakpoint: 575, settings: { slidesToShow: 3 } },
        { breakpoint: 424, settings: { slidesToShow: 2 } },
        { breakpoint: 359, settings: { slidesToShow: 1 } },
      ],
    }),
    []
  );

  // ✅ fallback if image missing
  const onImgError = (e) => {
    e.currentTarget.src = "/assets/images/categories/cat-1.png";
  };

  return (
    <div className="feature" id="featureSection">
      <div className="container container-lg">
        <div className="position-relative arrow-center">
          {/* External Arrows */}
          <div className="flex-align">
            <button
              type="button"
              onClick={() => sliderRef.current?.slickPrev()}
              className="slick-prev slick-arrow flex-center rounded-circle bg-white text-xl hover-bg-main-600 hover-text-white transition-1"
              aria-label="Previous"
            >
              <i className="ph ph-caret-left" />
            </button>

            <button
              type="button"
              onClick={() => sliderRef.current?.slickNext()}
              className="slick-next slick-arrow flex-center rounded-circle bg-white text-xl hover-bg-main-600 hover-text-white transition-1"
              aria-label="Next"
            >
              <i className="ph ph-caret-right" />
            </button>
          </div>

          <div className="feature-item-wrapper">
            <Slider ref={sliderRef} {...settings}>
              {categories.map((item) => (
                <div key={item.id}>
                  <div className="feature-item text-center">
                    <div className="feature-item__thumb rounded-circle">
                      {/* ✅ Go to shop with category id */}
                      <Link to={`/shop?cat=${item.id}`} className="w-100 h-100 flex-center">
                        <img src={item.image} alt={item.name} onError={onImgError} />
                      </Link>
                    </div>

                    <div className="feature-item__content mt-16">
                      <h6 className="text-lg mb-8">
                        <Link to={`/shop?cat=${item.id}`} className="text-inherit">
                          {item.name}
                        </Link>
                      </h6>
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

export default FeatureOne;