import React from "react";
import { Link } from "react-router-dom";

const offers = [
  {
    thumb: "assets/images/thumbs/Offer/offer-img1.png",
    logo: "assets/images/thumbs/Offer/offer-logo.png",
    title: "$5 off your first order",
    deliveryText: "Delivery by 6:15am",
    expiryText: "expired Aug 5",
    to: "/shop",
    btnText: "Shop Now",
  },
  {
    thumb: "assets/images/thumbs/Offer/offer-img2.png",
    logo: "assets/images/thumbs/Offer/offer-logo.png",
    title: "$5 off your first order",
    deliveryText: "Delivery by 6:15am",
    expiryText: "expired Aug 5",
    to: "/shop",
    btnText: "Shop Now",
  },
];

const OfferCard = ({
  thumb,
  logo,
  title,
  deliveryText,
  expiryText,
  to,
  btnText,
}) => (
  <div className="offer-card position-relative rounded-16 bg-main-600 overflow-hidden p-16 flex-align gap-16 flex-wrap z-1">
    <img
      src="assets/images/shape/offer-shape.png"
      alt=""
      className="position-absolute inset-block-start-0 inset-inline-start-0 z-n1 w-100 h-100 opacity-6"
    />

    <div className="offer-card__thumb d-lg-block d-none">
      <img src={thumb} alt="" />
    </div>

    <div className="py-xl-4">
      <div className="offer-card__logo mb-16 w-80 h-80 flex-center bg-white rounded-circle">
        <img src={logo} alt="" />
      </div>

      <h4 className="text-white mb-8">{title}</h4>

      <div className="flex-align gap-8">
        <span className="text-sm text-white">{deliveryText}</span>
        <span className="text-sm text-main-two-600">{expiryText}</span>
      </div>

      <Link
        to={to}
        className="mt-16 btn bg-white hover-text-white hover-bg-main-800 text-heading fw-medium d-inline-flex align-items-center rounded-pill gap-8"
        tabIndex={0}
      >
        {btnText}
        <span className="icon text-xl d-flex">
          <i className="ph ph-arrow-right" />
        </span>
      </Link>
    </div>
  </div>
);

const OfferOne = () => {
  return (
    <section className="offer pt-80 pb-80">
      <div className="container container-lg">
        <div className="row gy-4">
          {offers.map((offer, idx) => (
            <div className="col-sm-6" key={idx}>
              <OfferCard {...offer} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferOne;
