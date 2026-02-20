import React from "react";
import Preloader from "../helper/Preloader";
import HeaderOne from "../components/HeaderOne";
import BannerOne from "../components/BannerOne";
import FeatureOne from "../components/FeatureOne";
import ProductListOne from "../components/ProductListOne";
import DeliveryOne from "../components/DeliveryOne";
import NewArrivalOne from "../components/NewArrivalOne";
import FooterOne from "../components/FooterOne";
import BottomFooter from "../components/BottomFooter";
import ScrollToTop from "react-scroll-to-top";
import ColorInit from "../helper/ColorInit";

const HomePageOne = () => {
  return (
    <>
      {/* Preloader */}
      <Preloader />

      {/* ScrollToTop */}
      <ScrollToTop smooth color="#299E60" />

      {/* ColorInit */}
      <ColorInit color={false} />

      {/* Header */}
      <HeaderOne />

      {/* Banner */}
      <BannerOne />

      {/* Feature */}
      <FeatureOne />

      {/* Promotional */}
      {/* <PromotionalOne /> */}

      {/* Flash Sales */}
      {/* <FlashSalesOne /> */}

      {/* Product List */}
      <ProductListOne />

      {/* Offer */}
      {/* <OfferOne /> */}

      
      {/* New Arrivals */}
      <NewArrivalOne />

      {/* Delivery */}
      <DeliveryOne />

      {/* Shipping */}
      {/* <ShippingOne /> */}

      {/* Footer */}
      <FooterOne />
      <BottomFooter />
    </>
  );
};

export default HomePageOne;
