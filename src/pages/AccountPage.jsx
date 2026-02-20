import React from "react";
import { useLocation } from "react-router-dom";
import Preloader from "../helper/Preloader";
import Breadcrumb from "../components/Breadcrumb";
import BottomFooter from "../components/BottomFooter";
import ShippingOne from "../components/ShippingOne";
import Account from "../components/Account";
import ScrollToTop from "react-scroll-to-top";
import ColorInit from "../helper/ColorInit";
import HeaderOne from "../components/HeaderOne";
import FooterOne from "../components/FooterOne";
import { isCustomerLoggedIn } from "../utils/CustomerAuth";

const AccountPage = () => {
  const location = useLocation();
  const isLoggedIn = isCustomerLoggedIn();

  // Determine breadcrumb title
  const getTitle = () => {
    if (isLoggedIn) return "My Account";
    if (location.pathname === "/signup" || location.pathname === "/register") {
      return "Register";
    }
    return "Login";
  };

  return (
    <>
      <ColorInit color={true} />
      <ScrollToTop smooth color="#FA6400" />
      <Preloader />
      <HeaderOne />
      <Breadcrumb title={getTitle()} />
      <Account />
      {/* <ShippingOne /> */}
      <FooterOne />
      <BottomFooter />
    </>
  );
};

export default AccountPage;