import React from "react";
import { Link } from "react-router-dom";

const DeliveryOne = () => {
  const deliveryInfo = {
    title: "We Delivery on Next Day from 10:00 AM to 08:00 PM",
    subtitle: "For Orders starts from $100",
    buttonText: "Shop Now",
    buttonLink: "/shop",
  };

  return (
    <div className="delivery-section">
      <div className="container container-lg">
        <div className="delivery position-relative rounded-16 bg-main-600 p-16 flex-align gap-16 flex-wrap z-1">
          <img
            src="assets/images/bg/delivery-bg.png"
            alt=""
            className="position-absolute inset-block-start-0 inset-inline-start-0 z-n1 w-100 h-100"
          />

          <div className="row align-items-center">
            {/* LEFT IMAGE */}
            <div className="col-md-3 d-md-block d-none">
              <div className="delivery__man text-center">
                <img
                  src="assets/images/thumbs/Delivery/delivery-man.png"
                  alt="Delivery Man"
                />
              </div>
            </div>

            {/* CONTENT */}
            <div className="col-md-5 col-sm-7">
              <div className="text-center">
                <h4 className="text-white mb-8">{deliveryInfo.title}</h4>
                <p className="text-white">{deliveryInfo.subtitle}</p>

                <Link
                  to={deliveryInfo.buttonLink}
                  className="mt-16 btn btn-main-two fw-medium d-inline-flex align-items-center rounded-pill gap-8"
                >
                  {deliveryInfo.buttonText}
                  <span className="icon text-xl d-flex">
                    <i className="ph ph-arrow-right" />
                  </span>
                </Link>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-md-4 col-sm-5 d-sm-block d-none">
              <img
                src="assets/images/thumbs/Delivery/special-snacks-img.png"
                alt="Special Snacks"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryOne;
