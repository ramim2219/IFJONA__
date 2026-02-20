import React from 'react'
import ColorInit from '../helper/ColorInit'
import ScrollToTop from 'react-scroll-to-top'
import Preloader from '../helper/Preloader'
import HeaderOne from '../components/HeaderOne'
import Breadcrumb from '../components/Breadcrumb'
import FooterOne from '../components/FooterOne'
import BottomFooter from '../components/BottomFooter'
import ShippingAndDelivery from '../components/ShippingAndDelivery'

const ShippingAndDeliveryPage = () => {
  return (
    <>
      {/* ColorInit */}
      <ColorInit color={true} />

      {/* ScrollToTop */}
      <ScrollToTop smooth color="#FA6400" />

      {/* Preloader */}
      <Preloader />

      {/* HeaderTwo */}
      <HeaderOne/>

      {/* Breadcrumb */}
      <Breadcrumb title={"Privacy Policy"} />

      {/* Shipping and delivery */}
      <ShippingAndDelivery />

      {/* FooterTwo */}
      <FooterOne/>

      {/* BottomFooter */}
      <BottomFooter />
    </>
  )
}

export default ShippingAndDeliveryPage