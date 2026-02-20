// src/components/ShippingAndDelivery.jsx
import React, { useMemo, useState } from "react";

import PageHeader from "./common/PageHeader";
import PolicyCard from "./common/PolicyCard";
import SectionHeader from "./common/SectionHeader";
import AccordionSection from "./common/AccordionSection";
import NoticeBox from "./common/NoticeBox";
import RelatedPolicies from "./common/RelatedPolicies";
import CTASection from "./common/CTASection";
import sharedStyles from "./common/shared-styles";

const ShippingAndDelivery = () => {
  const [activeSection, setActiveSection] = useState(null);

  // ✅ Reusable page header data
  const header = useMemo(
    () => ({
      badge: "Fast & Reliable",
      title: "Shipping & Delivery Information",
      description: "We offer multiple shipping options to get your order to you quickly and safely",
    }),
    []
  );

  // ✅ Shipping options
  const shippingOptions = useMemo(
    () => [
      {
        icon: '🚚',
        name: 'Standard Shipping',
        time: '5-7 Business Days',
        cost: '$5.99',
        description: 'Free on orders over $50'
      },
      {
        icon: '⚡',
        name: 'Express Shipping',
        time: '2-3 Business Days',
        cost: '$12.99',
        description: 'Fast delivery option'
      },
      {
        icon: '🚀',
        name: 'Overnight Shipping',
        time: '1 Business Day',
        cost: '$24.99',
        description: 'Next day delivery'
      },
      {
        icon: '🌍',
        name: 'International',
        time: '7-21 Business Days',
        cost: 'Varies',
        description: 'Select countries only'
      }
    ],
    []
  );

  // ✅ Delivery zones section header
  const deliveryZonesSection = useMemo(
    () => ({
      title: "Estimated Delivery Times by Zone",
      description: "Standard shipping delivery estimates for different regions",
    }),
    []
  );

  // ✅ Delivery zones map
  const deliveryZones = useMemo(
    () => [
      { zone: 'Zone 1', states: 'Northeast (NY, NJ, PA, etc.)', time: '3-5 days' },
      { zone: 'Zone 2', states: 'Southeast (FL, GA, NC, etc.)', time: '4-6 days' },
      { zone: 'Zone 3', states: 'Midwest (IL, OH, MI, etc.)', time: '4-6 days' },
      { zone: 'Zone 4', states: 'Southwest (TX, AZ, NM, etc.)', time: '5-7 days' },
      { zone: 'Zone 5', states: 'West Coast (CA, OR, WA, etc.)', time: '5-7 days' },
      { zone: 'Zone 6', states: 'Alaska & Hawaii', time: '7-10 days' }
    ],
    []
  );

  // ✅ Detailed shipping section header
  const detailedShippingSection = useMemo(
    () => ({
      title: "Detailed Shipping Information",
      description: "Click on any section below to expand and read the full details",
    }),
    []
  );

  // ✅ Shipping information sections
  const shippingInfo = useMemo(
    () => [
      {
        title: 'Domestic Shipping (USA)',
        icon: '🇺🇸',
        content: `We ship to all 50 states including Alaska and Hawaii.

Standard Shipping: $5.99 (5-7 business days)
Express Shipping: $12.99 (2-3 business days)
Overnight Shipping: $24.99 (Next business day)

Free standard shipping on all orders over $50!

Orders are processed Monday-Friday (excluding holidays). Orders placed after 2 PM EST ship the next business day.`
      },
      {
        title: 'International Shipping',
        icon: '✈️',
        content: `We ship to select countries worldwide.

Delivery Time: 7-21 business days
Shipping Cost: Calculated at checkout based on destination
Tracking: Available for all international orders

Note: You are responsible for customs duties, taxes, and fees imposed by your country. These charges are not included in our shipping costs.`
      },
      {
        title: 'Order Processing Time',
        icon: '⏱️',
        content: `Standard Processing: 1-2 business days
Custom/Personalized Items: 3-5 business days

Orders placed before 2 PM EST ship same day (Monday-Friday). Weekend orders process on Monday.

You'll receive a shipping confirmation email with tracking information once your order ships.`
      },
      {
        title: 'Tracking Your Order',
        icon: '📍',
        content: `Track your package in real-time:

1. Check your email for the shipping confirmation
2. Click the tracking link or copy the tracking number
3. Visit our Track Order page or carrier website
4. Updates appear within 24 hours of shipment

Tracking available for all domestic and international orders.`
      },
      {
        title: 'Delivery Options',
        icon: '📦',
        content: `Standard Delivery: Left at your door or mailbox
Signature Required: Available at checkout for high-value items
Hold for Pickup: Choose carrier facility pickup
PO Boxes: Available for standard shipping only (no express)

Apartment/Business: Include unit number and company name for accurate delivery.`
      },
      {
        title: 'Shipping Restrictions',
        icon: '⚠️',
        content: `We cannot ship to:
• PO Boxes (express/overnight shipping)
• APO/FPO addresses (limited options)
• Certain restricted international locations

Some items may have shipping restrictions due to size, weight, or regulations. Restrictions are noted on product pages.`
      },
      {
        title: 'Holidays & Delays',
        icon: '📅',
        content: `No shipping on federal holidays:
New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving, Christmas

Possible delays during:
• Peak holiday seasons (Nov-Dec)
• Severe weather conditions
• Carrier disruptions

We're not responsible for carrier delays beyond our control.`
      },
      {
        title: 'Lost or Damaged Packages',
        icon: '🔍',
        content: `Package Not Delivered:
Contact us if not received within estimated time + 5 business days. We'll initiate a carrier investigation.

Damaged Package:
Report damage within 48 hours with photos. We'll arrange return and replacement at no cost.

Signature confirmation recommended for high-value orders to prevent loss.`
      },
      {
        title: 'Multiple Items & Split Shipments',
        icon: '📦',
        content: `Orders with multiple items may ship separately from different warehouses.

You'll receive separate tracking numbers for each shipment. All items ship at no additional cost.

Partial shipments do not affect free shipping eligibility.`
      },
      {
        title: 'Address Changes',
        icon: '🏠',
        content: `Before Shipment: Contact us immediately to update your address

After Shipment: Address changes may not be possible. Contact the carrier directly with your tracking number.

We're not responsible for packages shipped to incorrect addresses provided at checkout. Double-check your address before ordering.`
      }
    ],
    []
  );

  // ✅ Shipping tips data
  const shippingTips = useMemo(
    () => [
      {
        title: "Double-Check Your Address",
        description: "Verify your shipping address before checkout to avoid delays"
      },
      {
        title: "Order Before 2 PM EST",
        description: "Orders placed before 2 PM ship same day (Monday-Friday)"
      },
      {
        title: "Use Tracking",
        description: "Monitor your package in real-time with tracking updates"
      },
      {
        title: "Add Signature for High Value",
        description: "Protect expensive items with signature confirmation"
      }
    ],
    []
  );

  // ✅ Notice data
  const notice = useMemo(
    () => ({
      type: "info",
      icon: "ph-info",
      title: "Shipping Notice",
      message:
        "Delivery times are estimates and not guarantees. We are not responsible for delays caused by carriers, customs, weather conditions, or other circumstances beyond our control. During peak holiday seasons (November-December), please allow additional time for delivery. For urgent orders, we recommend selecting Express or Overnight shipping options.",
    }),
    []
  );

  // ✅ Related policies data
  const relatedPolicies = useMemo(
    () => [
      {
        icon: "🔄",
        title: "Returns & Refunds",
        description: "Learn about our return policy and how to send items back.",
        href: "/refund-policy",
        buttonText: "View Return Policy",
      },
      {
        icon: "📍",
        title: "Track Your Order",
        description: "Enter your tracking number to see where your package is.",
        href: "/track-order",
        buttonText: "Track Package",
      },
    ],
    []
  );

  // ✅ CTA data
  const cta = useMemo(
    () => ({
      title: "Questions About Shipping?",
      description: "Our customer service team is here to help with any shipping questions or concerns",
      primaryButton: { text: "Contact Support", href: "/contact" },
      secondaryButton: { text: "Visit Help Center", href: "/help-center" },
    }),
    []
  );

  return (
    <section className="shipping-delivery py-80">
      <style>
        {`
          ${sharedStyles}

          .shipping-option-card {
            border: 1px solid #e5e7eb;
            transition: all 0.3s ease;
          }

          .shipping-option-card:hover {
            border-color: var(--main-600, #2c3e50);
            transform: translateY(-4px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          }

          .delivery-table {
            border-collapse: separate;
            border-spacing: 0;
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
          }

          .delivery-table thead {
            background: var(--color-one, #f8f9fa);
          }

          .delivery-table th,
          .delivery-table td {
            padding: 16px;
            border-bottom: 1px solid #e5e7eb;
          }

          .delivery-table tbody tr:last-child td {
            border-bottom: none;
          }

          .delivery-table tbody tr {
            transition: background-color 0.2s ease;
          }

          .delivery-table tbody tr:hover {
            background-color: #f8f9fa;
          }

          .tip-item {
            transition: all 0.2s ease;
            padding: 12px;
            border-radius: 8px;
          }

          .tip-item:hover {
            background-color: white;
          }
        `}
      </style>

      <div className="container container-lg">
        {/* ✅ Reusable header */}
        <PageHeader
          badge={header.badge}
          title={header.title}
          description={header.description}
        />

        {/* ✅ Shipping Options Cards - Custom cards (not PolicyCard due to different structure) */}
        <div className="row gy-4 mb-80">
          {shippingOptions.map((option, index) => (
            <div className="col-lg-3 col-sm-6" key={index}>
              <div className="shipping-option-card text-center p-32 bg-color-one rounded-3 h-100">
                <div className="policy-icon mb-24">
                  <span className="text-5xl d-block">{option.icon}</span>
                </div>
                <h5 className="mb-12">{option.name}</h5>
                <p className="text-main-600 fw-bold text-xl mb-8">{option.cost}</p>
                <p className="text-neutral-600 fw-medium mb-8">{option.time}</p>
                <p className="text-neutral-500 text-sm mb-0">{option.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Free Shipping Banner */}
        <div className="mb-80">
          <div className="bg-main-600 p-40 rounded-3 text-center">
            <h3 className="text-white mb-12">
              🎉 Free Standard Shipping on Orders Over $50!
            </h3>
            <p className="text-white mb-0">
              Automatically applied at checkout. No code needed.
            </p>
          </div>
        </div>

        {/* ✅ Delivery Time Estimator */}
        <div className="mb-80">
          <SectionHeader
            title={deliveryZonesSection.title}
            description={deliveryZonesSection.description}
            align="center"
            className="mb-48"
          />

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="table-responsive">
                <table className="delivery-table w-100">
                  <thead>
                    <tr>
                      <th className="fw-semibold">Zone</th>
                      <th className="fw-semibold">States/Regions</th>
                      <th className="fw-semibold">Standard Delivery</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deliveryZones.map((zone, index) => (
                      <tr key={index}>
                        <td className="fw-semibold">{zone.zone}</td>
                        <td className="text-neutral-600">{zone.states}</td>
                        <td className="text-main-600 fw-medium">{zone.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-neutral-600 text-sm text-center mt-24 mb-0">
                * Times are estimates and may vary based on carrier and location. Express and overnight options are faster.
              </p>
            </div>
          </div>
        </div>

        {/* ✅ Detailed Shipping Information using AccordionSection */}
        <div className="mb-80">
          <SectionHeader
            title={detailedShippingSection.title}
            description={detailedShippingSection.description}
            align="center"
            className="mb-48"
          />

          <div className="row">
            <div className="col-lg-10 mx-auto">
              {shippingInfo.map((section, index) => (
                <div key={index} className="mb-24">
                  <AccordionSection
                    icon={section.icon}
                    title={section.title}
                    content={section.content}
                    defaultOpen={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Shipping Tips */}
        <div className="row mb-80">
          <div className="col-lg-10 mx-auto">
            <div className="bg-color-one p-40 rounded-3">
              <h3 className="mb-32 text-center">📝 Shipping Tips</h3>
              <div className="row gy-3">
                {shippingTips.map((tip, index) => (
                  <div className="col-md-6" key={index}>
                    <div className="tip-item d-flex gap-12">
                      <i className="ph ph-check-circle text-main-600 text-2xl flex-shrink-0 mt-4" />
                      <div>
                        <h6 className="mb-8">{tip.title}</h6>
                        <p className="text-neutral-600 text-sm mb-0">
                          {tip.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ✅ Important Notice using NoticeBox */}
        <div className="row mb-80">
          <div className="col-lg-10 mx-auto">
            <NoticeBox
              type={notice.type}
              icon={notice.icon}
              title={notice.title}
              message={notice.message}
            />
          </div>
        </div>

        {/* ✅ Related Links using RelatedPolicies */}
        <RelatedPolicies policies={relatedPolicies} className="mb-80" />

        {/* ✅ Contact Section using CTASection */}
        <CTASection
          title={cta.title}
          description={cta.description}
          primaryButton={cta.primaryButton}
          secondaryButton={cta.secondaryButton}
        />
      </div>
    </section>
  );
};

export default ShippingAndDelivery;