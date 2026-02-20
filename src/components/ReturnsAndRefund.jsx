// src/components/ReturnsAndRefund.jsx
import React, { useMemo } from "react";

import PageHeader from "./common/PageHeader";
import PolicyCard from "./common/PolicyCard";
import SectionHeader from "./common/SectionHeader";
import StepTimeline from "./common/StepTimeline";
import NoticeBox from "./common/NoticeBox";
import CTASection from "./common/CTASection";
import sharedStyles from "./common/shared-styles";

const ReturnsAndRefund = () => {
  // ✅ Reusable page header data
  const header = useMemo(
    () => ({
      badge: "Customer Service",
      title: "Returns & Refund Policy",
      description:
        "We want you to be completely satisfied with your purchase. If you're not happy, we're here to help with our straightforward return and refund process.",
    }),
    []
  );

  // ✅ Key points cards
  const keyPoints = useMemo(
    () => [
      {
        icon: "📅",
        title: "30-Day Returns",
        description: "Return items within 30 days of delivery for a full refund",
      },
      {
        icon: "📦",
        title: "Free Return Shipping",
        description: "We provide a prepaid return label for all eligible returns",
      },
      {
        icon: "💳",
        title: "Quick Refunds",
        description: "Refunds processed within 5-7 business days of receiving your return",
      },
    ],
    []
  );

  // ✅ Return eligibility lists
  const returnableItems = useMemo(
    () => [
      "Unused items in original packaging",
      "Items with all tags and labels attached",
      "Products in resellable condition",
      "Returned within 30 days of delivery",
    ],
    []
  );

  const nonReturnableItems = useMemo(
    () => [
      "Personal care and hygiene products",
      "Opened or used intimate apparel",
      "Perishable goods and food items",
      "Gift cards and downloadable products",
    ],
    []
  );

  // ✅ Return process steps for StepTimeline
  const returnSteps = useMemo(
    () => [
      {
        title: "Initiate Your Return",
        description:
          "Log in to your account, go to Order History, and select the item you wish to return. Click 'Request Return' and choose your reason.",
      },
      {
        title: "Print Return Label",
        description:
          "You'll receive a prepaid return shipping label via email. Print it and attach it to your package.",
      },
      {
        title: "Ship Your Return",
        description:
          "Drop off your package at any authorized shipping location. Keep your receipt for tracking.",
      },
      {
        title: "Receive Your Refund",
        description:
          "Once we receive and inspect your return, we'll process your refund to the original payment method within 5-7 business days.",
      },
    ],
    []
  );

  // ✅ Section headers
  const returnProcessSection = useMemo(
    () => ({
      title: "How to Return an Item",
      description: "Follow these simple steps to process your return",
    }),
    []
  );

  const faqSection = useMemo(
    () => ({
      title: "Common Questions",
    }),
    []
  );

  // ✅ FAQ data
  const faqs = useMemo(
    () => [
      {
        question: "When will I receive my refund?",
        answer:
          "Refunds are processed within 5-7 business days after we receive and inspect your return. Please allow an additional 3-5 business days for the credit to appear in your account.",
      },
      {
        question: "What if I lost my receipt?",
        answer:
          "No problem! If you ordered online, we can locate your order using your email address or order number. Returns without proof of purchase may be issued as store credit.",
      },
      {
        question: "Can I return sale items?",
        answer:
          "Yes! Sale and clearance items can be returned within 30 days for a full refund, as long as they meet our return criteria.",
      },
      {
        question: "Do you offer free return shipping?",
        answer:
          "Yes! We provide a prepaid return shipping label for all eligible returns within the US. Simply print the label and drop off your package.",
      },
    ],
    []
  );

  // ✅ Damaged items notice (using custom notice since it has a button)
  const damagedItemsNotice = useMemo(
    () => ({
      title: "Received a Damaged or Defective Item?",
      message:
        "Contact us within 48 hours of delivery at support@example.com with photos of the damage. We'll send a replacement or issue a full refund immediately, including return shipping costs.",
    }),
    []
  );

  // ✅ CTA data
  const cta = useMemo(
    () => ({
      title: "Need Help with a Return?",
      description:
        "Our customer service team is here to assist you Monday through Friday, 9 AM - 6 PM EST.",
      primaryButton: { text: "Contact Us", href: "/contact" },
      secondaryButton: { text: "Email Support", href: "mailto:support@example.com" },
    }),
    []
  );

  return (
    <section className="returns-refund py-80">
      <style>{sharedStyles}</style>

      <div className="container container-lg">
        {/* ✅ Reusable header */}
        <PageHeader
          badge={header.badge}
          title={header.title}
          description={header.description}
        />

        {/* ✅ Key Points Cards using PolicyCard */}
        <div className="row gy-4 mb-80">
          {keyPoints.map((item, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <PolicyCard {...item} />
            </div>
          ))}
        </div>

        {/* Return Eligibility */}
        <div className="row gy-5 mb-80">
          <div className="col-lg-6">
            <div className="bg-color-one p-40 rounded-3 h-100">
              <h3 className="mb-24 text-success-600">✓ Returnable Items</h3>
              <ul className="list-unstyled mb-0">
                {returnableItems.map((item, index) => (
                  <li
                    key={index}
                    className={`d-flex align-items-start ${
                      index !== returnableItems.length - 1 ? "mb-16" : "mb-0"
                    }`}
                  >
                    <span className="text-success-600 me-12 mt-4">✓</span>
                    <span className="text-neutral-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="bg-color-one p-40 rounded-3 h-100">
              <h3 className="mb-24 text-danger-600">✗ Non-Returnable Items</h3>
              <ul className="list-unstyled mb-0">
                {nonReturnableItems.map((item, index) => (
                  <li
                    key={index}
                    className={`d-flex align-items-start ${
                      index !== nonReturnableItems.length - 1 ? "mb-16" : "mb-0"
                    }`}
                  >
                    <span className="text-danger-600 me-12 mt-4">✗</span>
                    <span className="text-neutral-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ✅ Return Process Timeline using StepTimeline */}
        <div className="mb-80">
          <SectionHeader
            title={returnProcessSection.title}
            description={returnProcessSection.description}
            align="center"
            className="mb-48"
          />

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="bg-color-one p-40 rounded-3">
                <StepTimeline steps={returnSteps} variant="vertical" />
              </div>
            </div>
          </div>
        </div>

        {/* Refund Information */}
        <div className="row gy-4 mb-80">
          <div className="col-md-6">
            <div className="border border-neutral-100 p-32 rounded-3 h-100">
              <h4 className="mb-24">Refund Methods</h4>
              <p className="text-neutral-600 mb-16">
                Refunds are issued to your original payment method:
              </p>
              <ul className="text-neutral-600 mb-0">
                <li className="mb-8">Credit/Debit Card: 5-7 business days</li>
                <li className="mb-8">PayPal: 3-5 business days</li>
                <li className="mb-0">Store Credit: Immediate upon approval</li>
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="border border-neutral-100 p-32 rounded-3 h-100">
              <h4 className="mb-24">Exchanges</h4>
              <p className="text-neutral-600 mb-16">Need a different size or color?</p>
              <p className="text-neutral-600 mb-0">
                We recommend returning the original item for a refund and placing a new order
                to ensure faster processing. This way, you'll get your preferred item without
                waiting for the exchange process.
              </p>
            </div>
          </div>
        </div>

        {/* Damaged or Defective Items - Custom Notice with Button */}
        <div className="bg-warning-50 border border-warning-200 p-40 rounded-3 mb-80">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h4 className="mb-16">{damagedItemsNotice.title}</h4>
              <p className="text-neutral-600 mb-0">
                {damagedItemsNotice.message.replace(
                  "support@example.com",
                  ""
                )}
                <a
                  href="mailto:support@example.com"
                  className="text-main-600 fw-semibold"
                >
                  support@example.com
                </a>
                {" with photos of the damage. We'll send a replacement or issue a full refund immediately, including return shipping costs."}
              </p>
            </div>
            <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
              <a href="/contact" className="btn btn-main rounded-pill">
                Contact Support
              </a>
            </div>
          </div>
        </div>

        {/* ✅ FAQ Section */}
        <div className="mb-80">
          <SectionHeader
            title={faqSection.title}
            align="center"
            className="mb-48"
          />

          <div className="row gy-4">
            {faqs.map((faq, index) => (
              <div className="col-lg-6" key={index}>
                <div className="bg-color-one p-32 rounded-3 h-100">
                  <h5 className="mb-16">{faq.question}</h5>
                  <p className="text-neutral-600 mb-0">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ✅ CTA Section using CTASection */}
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

export default ReturnsAndRefund;