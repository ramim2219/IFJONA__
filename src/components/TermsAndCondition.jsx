// src/components/TermsAndCondition.jsx
import React, { useMemo, useState } from "react";

import PageHeader from "./common/PageHeader";
import PolicyCard from "./common/PolicyCard";
import AccordionSection from "./common/AccordionSection";
import NoticeBox from "./common/NoticeBox";
import RelatedPolicies from "./common/RelatedPolicies";
import CTASection from "./common/CTASection";
import SectionHeader from "./common/SectionHeader";
import sharedStyles from "./common/shared-styles";

const TermsAndCondition = () => {
  const [activeSection, setActiveSection] = useState(null);

  // ✅ Reusable page header data
  const header = useMemo(
    () => ({
      badge: "Legal Information",
      title: "Terms & Conditions",
      description:
        "Please read these terms and conditions carefully before using our service. By accessing or using our website, you agree to be bound by these terms.",
      lastUpdated: "Last Updated: February 11, 2026",
    }),
    []
  );

  // ✅ Reusable highlight cards (Key Points Cards)
  const highlights = useMemo(
    () => [
      {
        icon: "📋",
        title: "Binding Agreement",
        description: "These terms form a legal contract between you and us",
      },
      {
        icon: "🔒",
        title: "Privacy Protected",
        description: "Your data is secure and handled responsibly",
      },
      {
        icon: "⚖️",
        title: "Fair Usage",
        description: "Clear rules for appropriate use of our services",
      },
      {
        icon: "📞",
        title: "Support Available",
        description: "Questions? Our team is here to help",
      },
    ],
    []
  );

  // ✅ Terms sections data
  const termsData = useMemo(
    () => [
      {
        title: "1. Acceptance of Terms",
        icon: "✅",
        content: `By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.

These Terms and Conditions govern your use of our website and services. By creating an account or making a purchase, you acknowledge that you have read, understood, and agree to be bound by these terms.

We reserve the right to modify these terms at any time. Any changes will be effective immediately upon posting on this page. Your continued use of our services after such modifications constitutes your acceptance of the updated terms.`,
      },
      {
        title: "2. Use License",
        icon: "📜",
        content: `Permission is granted to temporarily download one copy of the materials (information or software) on our website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:

• Modify or copy the materials
• Use the materials for any commercial purpose or for any public display (commercial or non-commercial)
• Attempt to decompile or reverse engineer any software contained on our website
• Remove any copyright or other proprietary notations from the materials
• Transfer the materials to another person or "mirror" the materials on any other server

This license shall automatically terminate if you violate any of these restrictions and may be terminated by us at any time. Upon terminating your viewing of these materials or upon the termination of this license, you must destroy any downloaded materials in your possession whether in electronic or printed format.`,
      },
      {
        title: "3. Product Information and Pricing",
        icon: "💲",
        content: `We strive to provide accurate product descriptions, images, and pricing information. However, we do not warrant that product descriptions, pricing, or other content on this website is accurate, complete, reliable, current, or error-free.

Prices for our products are subject to change without notice. We reserve the right to modify or discontinue any product without prior notice. In the event of a pricing error, we reserve the right to cancel any orders placed at the incorrect price.

All prices are listed in United States Dollars (USD) and are subject to applicable sales tax. Shipping costs are calculated at checkout and vary based on your location and chosen shipping method.

Product availability is subject to change. We make every effort to ensure products shown as "in stock" are available, but we cannot guarantee availability in all cases.`,
      },
      {
        title: "4. Account Registration",
        icon: "👤",
        content: `To make a purchase or access certain features, you may need to create an account. You are responsible for:

• Providing accurate, current, and complete information during registration
• Maintaining the security of your account password
• All activities that occur under your account
• Notifying us immediately of any unauthorized use of your account

You must be at least 18 years old or the age of majority in your jurisdiction to create an account. By creating an account, you represent that you meet these age requirements.

We reserve the right to suspend or terminate accounts that violate these terms or engage in fraudulent activity.`,
      },
      {
        title: "5. Orders and Payment",
        icon: "💳",
        content: `When you place an order, you are making an offer to purchase products at the listed price. We reserve the right to accept or decline your order for any reason, including but not limited to product availability, errors in pricing or product information, or suspected fraudulent activity.

Payment is required at the time of purchase. We accept major credit cards, debit cards, and other payment methods as indicated at checkout. All payments are processed securely through encrypted payment gateways.

By providing payment information, you represent and warrant that:
• You are legally authorized to use the payment method
• The information you provide is true and accurate
• Charges incurred will be honored by your payment provider

In the event of payment failure or dispute, we may cancel your order and reserve the right to pursue collection of outstanding amounts.`,
      },
      {
        title: "6. Shipping and Delivery",
        icon: "🚚",
        content: `We ship to addresses within the United States and select international locations. Shipping costs and estimated delivery times are provided at checkout and may vary based on destination and shipping method selected.

Delivery timeframes are estimates and not guaranteed. We are not responsible for delays caused by carriers, customs, weather conditions, or other circumstances beyond our control.

Risk of loss and title for products pass to you upon delivery to the shipping carrier. You are responsible for providing accurate shipping information. We are not liable for orders shipped to incorrect addresses provided by you.

International orders may be subject to customs duties, taxes, and fees imposed by the destination country. You are responsible for these additional charges.`,
      },
      {
        title: "7. Returns and Refunds",
        icon: "🔄",
        content: `We want you to be satisfied with your purchase. If you are not completely satisfied, you may return most items within 30 days of delivery for a refund or exchange, subject to the following conditions:

• Items must be unused, in original condition, and in original packaging
• Certain items are non-returnable (clearance items, perishables, personalized items, intimate goods)
• Return shipping costs are the responsibility of the customer unless the return is due to our error
• Refunds are processed to the original payment method within 7-10 business days of receiving the returned item

To initiate a return, please contact our customer service team. Items returned without authorization may not be accepted.

Damaged or defective items should be reported within 48 hours of delivery. We will provide a prepaid return label and full refund or replacement for verified damaged or defective products.`,
      },
      {
        title: "8. Intellectual Property Rights",
        icon: "©️",
        content: `All content on this website, including but not limited to text, graphics, logos, images, audio clips, digital downloads, data compilations, and software, is the property of our company or our content suppliers and is protected by United States and international copyright laws.

The compilation of all content on this site is our exclusive property and is protected by U.S. and international copyright laws. You may not reproduce, distribute, modify, transmit, or use any content from this website for commercial purposes without our express written permission.

Our trademarks, service marks, and logos used on this website are our registered and unregistered trademarks. Nothing on this website grants you any license or right to use any trademark without our prior written permission.`,
      },
      {
        title: "9. Privacy and Data Protection",
        icon: "🔒",
        content: `Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your personal information. By using our website, you consent to our collection and use of personal information as outlined in our Privacy Policy.

We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.

We comply with applicable data protection laws, including the California Consumer Privacy Act (CCPA) and other state privacy laws. You have rights regarding your personal data, including the right to access, correct, or delete your information.

We do not sell your personal information to third parties. We may share information with service providers who assist us in operating our website and conducting business, under strict confidentiality agreements.`,
      },
      {
        title: "10. Limitation of Liability",
        icon: "⚖️",
        content: `To the maximum extent permitted by law, our company and its officers, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from:

• Your use or inability to use our services
• Any unauthorized access to or use of our servers and/or any personal information stored therein
• Any interruption or cessation of transmission to or from our website
• Any bugs, viruses, trojan horses, or the like that may be transmitted through our website by any third party
• Any errors or omissions in any content or for any loss or damage incurred as a result of the use of any content posted, emailed, transmitted, or otherwise made available through the service

Some states do not allow the exclusion or limitation of liability for consequential or incidental damages, so the above limitation may not apply to you. In such states, our liability is limited to the greatest extent permitted by law.

Our total liability to you for all claims arising from or related to our services shall not exceed the amount you paid to us in the twelve (12) months preceding the claim.`,
      },
      {
        title: "11. Prohibited Activities",
        icon: "🚫",
        content: `You agree not to use our website or services for any unlawful purpose or in any way that violates these Terms and Conditions. Prohibited activities include, but are not limited to:

• Violating any applicable local, state, national, or international law
• Attempting to gain unauthorized access to our systems or networks
• Uploading viruses or other malicious code
• Engaging in any form of automated data collection (scraping, bots, etc.) without our express written permission
• Harassing, abusing, or harming other users
• Impersonating any person or entity or falsely stating affiliation with any person or entity
• Using our services for any commercial purpose without our authorization
• Interfering with the proper functioning of our website
• Attempting to circumvent any security features

We reserve the right to terminate your access to our services immediately, without prior notice, if you engage in any prohibited activities.`,
      },
      {
        title: "12. Dispute Resolution and Governing Law",
        icon: "⚖️",
        content: `These Terms and Conditions and any dispute arising out of or related to your use of our website shall be governed by the laws of the United States and the state in which our company is incorporated, without regard to conflict of law provisions.

Any disputes arising from these terms or your use of our services shall be resolved through binding arbitration in accordance with the American Arbitration Association's Commercial Arbitration Rules. The arbitration shall take place in our company's principal place of business.

You agree to waive your right to a jury trial and to participate in class action lawsuits. All claims must be brought in the parties' individual capacity, and not as a plaintiff or class member in any purported class or representative proceeding.

If any provision of these terms is found to be unenforceable, the remaining provisions will continue in full force and effect.

Notwithstanding the foregoing, we may seek injunctive or other equitable relief in any court of competent jurisdiction to prevent the actual or threatened infringement, misappropriation, or violation of our intellectual property rights.`,
      },
      {
        title: "13. Indemnification",
        icon: "🛡️",
        content: `You agree to defend, indemnify, and hold harmless our company, its affiliates, licensors, and service providers, and its and their respective officers, directors, employees, contractors, agents, licensors, suppliers, successors, and assigns from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to:

• Your violation of these Terms and Conditions
• Your use of our website or services
• Your violation of any rights of a third party, including intellectual property rights
• Your violation of any applicable law or regulation
• Any content you post or submit to our website

This indemnification obligation will survive the termination of these Terms and Conditions and your use of our services.`,
      },
      {
        title: "14. Third-Party Links and Services",
        icon: "🔗",
        content: `Our website may contain links to third-party websites, advertisers, or services that are not owned or controlled by us. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites or services.

You acknowledge and agree that we shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such third-party websites or services.

We strongly advise you to read the terms and conditions and privacy policies of any third-party websites or services that you visit. Your dealings with third parties found on or through our services are solely between you and such third party.`,
      },
      {
        title: "15. Termination",
        icon: "❌",
        content: `We may terminate or suspend your access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms and Conditions.

Upon termination, your right to use our services will immediately cease. If you wish to terminate your account, you may simply discontinue using our services or contact us to request account deletion.

All provisions of these Terms and Conditions which by their nature should survive termination shall survive, including but not limited to ownership provisions, warranty disclaimers, indemnity, and limitations of liability.

Termination of your account does not relieve you of any obligations incurred prior to termination, including payment obligations for orders placed before termination.`,
      },
      {
        title: "16. Contact Information",
        icon: "📞",
        content: `If you have any questions about these Terms and Conditions, please contact us:

By Email: support@yourcompany.com
By Phone: 1-800-XXX-XXXX
By Mail: [Your Company Name]
         [Street Address]
         [City, State, ZIP Code]
         United States

Our customer service team is available Monday through Friday, 9:00 AM to 6:00 PM EST (excluding federal holidays).

For legal inquiries or notices, please send correspondence to our legal department at the address above or email legal@yourcompany.com.

Last Updated: February 11, 2026`,
      },
    ],
    []
  );

  // ✅ Quick Navigation section header data
  const quickNavSection = useMemo(
    () => ({
      title: "Quick Navigation",
      description: "Jump to any section to review specific terms",
    }),
    []
  );

  // ✅ Complete Terms section header data
  const completeTermsSection = useMemo(
    () => ({
      title: "Complete Terms & Conditions",
      description: "Click on any section below to expand and read the full details",
    }),
    []
  );

  // ✅ Notice data
  const notice = useMemo(
    () => ({
      type: "warning",
      icon: "ph-warning",
      title: "Legal Disclaimer",
      message:
        "These terms and conditions constitute a legally binding agreement between you and our company. If you do not agree with any part of these terms, you must not use our website or services. We recommend printing or saving a copy of these terms for your records. By continuing to use our services, you acknowledge that you have read and understood these terms in their entirety.",
    }),
    []
  );

  // ✅ Related policies data
  const relatedPolicies = useMemo(
    () => [
      {
        icon: "🔒",
        title: "Privacy Policy",
        description: "Learn how we collect, use, and protect your personal information and data privacy.",
        href: "/privacy-policy",
        buttonText: "View Privacy Policy",
      },
      {
        icon: "🔄",
        title: "Refund Policy",
        description: "Review our complete refund and return policy for detailed information.",
        href: "/refund-policy",
        buttonText: "View Refund Policy",
      },
    ],
    []
  );

  // ✅ CTA data
  const cta = useMemo(
    () => ({
      title: "Have Questions About Our Terms?",
      description:
        "Our customer support team is here to help. If you have any questions or need clarification about our terms and conditions, please don't hesitate to reach out.",
      primaryButton: { text: "Contact Support", href: "/contact" },
      secondaryButton: { text: "Email Us", href: "mailto:support@yourcompany.com" },
    }),
    []
  );

  return (
    <section className="terms-conditions py-80">
      <style>{sharedStyles}</style>

      <div className="container container-lg">
        {/* ✅ Reusable header */}
        <PageHeader
          badge={header.badge}
          title={header.title}
          description={header.description}
          lastUpdated={header.lastUpdated}
        />

        {/* ✅ Key Points Cards using PolicyCard */}
        <div className="row gy-4 mb-80">
          {highlights.map((item, i) => (
            <div className="col-lg-3 col-sm-6" key={i}>
              <PolicyCard {...item} />
            </div>
          ))}
        </div>

        {/* ✅ Quick Navigation Section */}
        <div className="mb-80">
          <SectionHeader
            title={quickNavSection.title}
            description={quickNavSection.description}
            align="center"
            className="mb-48"
          />

          <div className="bg-color-one p-40 rounded-3">
            <div className="row gy-3">
              {termsData.map((section, index) => (
                <div className="col-lg-4 col-md-6" key={index}>
                  <a
                    href={`#section-${index}`}
                    className="quick-nav-link text-neutral-600 hover-text-main-600 text-sm d-block transition-1"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.getElementById(`section-${index}`);
                      element?.scrollIntoView({ behavior: "smooth" });
                      setActiveSection(index);
                    }}
                  >
                    <span className="me-8">{section.icon}</span>
                    {section.title}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ✅ Detailed Terms Sections using AccordionSection */}
        <div className="mb-80">
          <SectionHeader
            title={completeTermsSection.title}
            description={completeTermsSection.description}
            align="center"
            className="mb-48"
          />

          <div className="row">
            <div className="col-lg-10 mx-auto">
              {termsData.map((section, index) => (
                <div key={index} id={`section-${index}`} className="mb-24">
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

export default TermsAndCondition;