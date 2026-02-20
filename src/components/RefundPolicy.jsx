// src/components/RefundPolicy.jsx
import React, { useMemo, useState } from "react";

import PageHeader from "./common/PageHeader";
import PolicyCard from "./common/PolicyCard";
import SectionHeader from "./common/SectionHeader";
import StepTimeline from "./common/StepTimeline";
import AccordionSection from "./common/AccordionSection";
import NoticeBox from "./common/NoticeBox";
import RelatedPolicies from "./common/RelatedPolicies";
import CTASection from "./common/CTASection";
import sharedStyles from "./common/shared-styles";

const RefundPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);

  // ✅ Reusable page header data
  const header = useMemo(
    () => ({
      badge: "Complete Policy Guide",
      title: "Comprehensive Refund Policy",
      description:
        "Our detailed refund policy covers all aspects of returns, exchanges, and refunds. We're committed to ensuring your complete satisfaction with every purchase.",
      lastUpdated: "Last Updated: February 11, 2026",
    }),
    []
  );

  // ✅ Reusable highlight cards (Key Highlights)
  const highlights = useMemo(
    () => [
      {
        icon: "📅",
        title: "30-Day Returns",
        description: "Free returns on most items within 30 days",
      },
      {
        icon: "💰",
        title: "Full Refunds",
        description: "Money back to original payment method",
      },
      {
        icon: "🔄",
        title: "Easy Exchanges",
        description: "Simple exchange process for size/color",
      },
      {
        icon: "🎁",
        title: "Store Credit Bonus",
        description: "Get 10% extra with store credit option",
      },
    ],
    []
  );

  // ✅ Return process steps for StepTimeline
  const returnSteps = useMemo(
    () => [
      {
        title: "Contact Us",
        description: "Email or call within 30 days of delivery",
      },
      {
        title: "Get Authorization",
        description: "Receive your RA number via email",
      },
      {
        title: "Ship It Back",
        description: "Package securely and send with tracking",
      },
      {
        title: "Get Refund",
        description: "Receive your money in 7-10 business days",
      },
    ],
    []
  );

  // ✅ Quick Start Guide section header
  const quickStartSection = useMemo(
    () => ({
      title: "How to Return an Item",
      description: "Follow these simple steps to process your return",
    }),
    []
  );

  // ✅ Detailed Policy section header
  const detailedPolicySection = useMemo(
    () => ({
      title: "Detailed Policy Information",
      description: "Click on any section below to view complete details",
    }),
    []
  );

  // ✅ Comprehensive refund policy sections
  const policyData = useMemo(
    () => [
      {
        title: "1. Return Window",
        icon: "⏰",
        content: `We offer a 30-day return window from the date of delivery.

Items must be:
• Unused and in original condition
• In original packaging with all tags intact
• With original receipt or proof of purchase

Returns after 30 days will not be accepted unless required by law or for defective products under warranty.`,
      },
      {
        title: "2. Non-Returnable Items",
        icon: "🚫",
        content: `Certain items cannot be returned for health, safety, and hygiene reasons:

• Perishable goods (food, flowers, plants)
• Personal care items (cosmetics, underwear, face masks)
• Custom or personalized products
• Digital downloads and gift cards
• Clearance or final sale items
• Opened intimate or sanitary goods

If you receive a non-returnable item that is damaged or defective, contact us immediately for resolution.`,
      },
      {
        title: "3. Return Process",
        icon: "📦",
        content: `Follow these steps to return an item:

1. Contact us at returns@yourcompany.com or 1-800-XXX-XXXX within 30 days
2. Receive Return Authorization (RA) number within 2 business days
3. Package item securely with RA number on the outside
4. Ship using trackable method (you pay return shipping unless our error)
5. Refund processed within 7-10 business days after we receive and inspect

Keep your tracking number until refund is processed. We're not responsible for lost returns.`,
      },
      {
        title: "4. Refund Methods and Timing",
        icon: "💳",
        content: `Refunds are issued to your original payment method:

Credit/Debit Cards: 7-10 business days + 3-5 days bank processing
PayPal: 5-7 business days
Store Credit: Issued immediately

Refund includes full purchase price. Original shipping is non-refundable unless due to our error.

If refund not received after 15 days, check with your bank, then contact us at support@yourcompany.com.`,
      },
      {
        title: "5. Exchanges",
        icon: "🔄",
        content: `We accept exchanges for different sizes or colors within 30 days.

Process:
1. Contact us to initiate exchange
2. Receive Exchange Authorization (EA) number
3. Return original item
4. We'll ship exchange item once received

You pay return shipping. We cover standard shipping for exchange item. Exchanges subject to availability.

For faster service, order the new item and return the original for a refund.`,
      },
      {
        title: "6. Damaged or Defective Items",
        icon: "⚠️",
        content: `Report damaged or defective items promptly:

• Shipping damage: Within 48 hours of delivery
• Product defects: Within 30 days of delivery
• Provide photos and order number

We'll provide a prepaid return label and offer full refund or replacement at your choice. Claims processed within 2 business days.

Note: Damage from misuse or normal wear is not covered.`,
      },
      {
        title: "7. Wrong Item Received",
        icon: "📮",
        content: `If you receive the wrong item due to our error:

1. Contact us within 7 days with photos
2. We'll provide prepaid return label within 24 hours
3. Correct item shipped immediately at no charge

Keep wrong item in original packaging. Do not use or remove tags.`,
      },
      {
        title: "8. Refund for Cancelled Orders",
        icon: "❌",
        content: `Before Shipment: Full refund within 3-5 business days
After Shipment: Cannot be cancelled - use standard return process

We may cancel orders due to payment issues, fraud, or product unavailability. Full refund issued if we cancel.`,
      },
      {
        title: "9. International Returns",
        icon: "🌍",
        content: `Same 30-day policy applies. Additional considerations:

• Customer pays return shipping
• Customs duties and taxes are non-refundable
• Use trackable, insured shipping
• Refund in original currency (exchange rates may affect amount)

Contact us for guidance on high-value international returns.`,
      },
      {
        title: "10. Lost or Stolen Packages",
        icon: "🔍",
        content: `Lost in Transit: Contact us if not delivered within estimated time + 5 days. We'll initiate carrier claim.

Stolen After Delivery: Check with neighbors and building. Contact us within 48 hours. May require police report.

Prevention: Use signature confirmation, secure delivery locations, or package lockers.`,
      },
      {
        title: "11. Restocking Fees",
        icon: "💰",
        content: `Most returns have no restocking fee.

Fees may apply to:
• Large items (furniture, appliances): 20%
• Items without original packaging: 15%
• Custom/special orders: Up to 50%

No fees for defective items or our errors.`,
      },
      {
        title: "12. Store Credit Option",
        icon: "🎁",
        content: `Choose store credit for:
• Instant processing (no 7-10 day wait)
• 10% bonus on refund value
• Never expires
• Use across multiple orders

Example: $100 purchase = $110 store credit`,
      },
      {
        title: "13. Holiday Return Extension",
        icon: "🎄",
        content: `Items purchased November 1 - December 31 can be returned until January 31 of the following year.

Gift recipients can return with gift receipt for store credit. All standard terms apply.`,
      },
      {
        title: "14. Warranty and Extended Protection",
        icon: "🛡️",
        content: `Manufacturer warranties vary by product (90 days - 2 years).

Optional Extended Protection Plans available for electronics, appliances, and high-value items ($200+):
• 1-Year: $19.99 - $49.99
• 2-Year: $39.99 - $99.99
• 3-Year: $59.99 - $149.99`,
      },
      {
        title: "15. Final Sale Items",
        icon: "🏷️",
        content: `Items marked "Final Sale" or "Clearance" cannot be returned except:
• Defective or damaged upon arrival
• Wrong item shipped
• Required by state law

All final sale items clearly marked before purchase.`,
      },
      {
        title: "16. Contact Information",
        icon: "📞",
        content: `Customer Service:
Email: returns@yourcompany.com
Phone: 1-800-XXX-XXXX
Hours: Mon-Fri 9AM-6PM EST, Sat 10AM-4PM EST

Return Address:
[Your Company Name] - Returns Dept
[Street Address]
[City, State, ZIP]

Response Times:
Email: Within 24 hours | Phone: Immediate

Last Updated: February 11, 2026`,
      },
    ],
    []
  );

  // ✅ Notice data
  const notice = useMemo(
    () => ({
      type: "warning",
      icon: "ph-warning",
      title: "Important Notice",
      message:
        "This refund policy is designed to ensure your satisfaction while protecting our business. We reserve the right to refuse returns that don't meet our policy requirements or appear fraudulent. All decisions regarding returns and refunds are at our sole discretion. For any questions, special circumstances, or exceptions, please contact our customer service team.",
    }),
    []
  );

  // ✅ Related policies data
  const relatedPolicies = useMemo(
    () => [
      {
        icon: "📄",
        title: "Privacy Policy",
        description: "Learn how we protect and handle your personal information during the return process.",
        href: "/privacy-policy",
        buttonText: "View Privacy Policy",
      },
      {
        icon: "📋",
        title: "Terms & Conditions",
        description: "Review our complete terms of service and purchase agreement details.",
        href: "/terms-conditions",
        buttonText: "View Terms & Conditions",
      },
    ],
    []
  );

  // ✅ CTA data
  const cta = useMemo(
    () => ({
      title: "Need Help with a Return?",
      description:
        "Our customer service team is ready to assist you with any return or refund questions. We're committed to making your experience as smooth as possible.",
      primaryButton: { text: "Email Returns Team", href: "mailto:returns@yourcompany.com" },
      secondaryButton: { text: "Call 1-800-XXX-XXXX", href: "tel:1-800-XXX-XXXX" },
    }),
    []
  );

  return (
    <section className="refund-policy py-80">
      <style>{sharedStyles}</style>

      <div className="container container-lg">
        {/* ✅ Reusable header */}
        <PageHeader
          badge={header.badge}
          title={header.title}
          description={header.description}
          lastUpdated={header.lastUpdated}
        />

        {/* ✅ Key Highlights using PolicyCard */}
        <div className="row gy-4 mb-80">
          {highlights.map((item, i) => (
            <div className="col-lg-3 col-sm-6" key={i}>
              <PolicyCard {...item} />
            </div>
          ))}
        </div>

        {/* ✅ Quick Start Guide with StepTimeline */}
        <div className="mb-80">
          <SectionHeader
            title={quickStartSection.title}
            description={quickStartSection.description}
            align="center"
            className="mb-48"
          />

          <div className="bg-color-one p-40 rounded-3">
            <StepTimeline steps={returnSteps} variant="circle" />
          </div>
        </div>

        {/* ✅ Detailed Policy Sections using AccordionSection */}
        <div className="mb-80">
          <SectionHeader
            title={detailedPolicySection.title}
            description={detailedPolicySection.description}
            align="center"
            className="mb-48"
          />

          <div className="row">
            <div className="col-lg-10 mx-auto">
              {policyData.map((section, index) => (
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

        {/* ✅ Related Policies using RelatedPolicies */}
        <RelatedPolicies policies={relatedPolicies} className="mb-80" />

        {/* ✅ Contact CTA using CTASection */}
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

export default RefundPolicy;