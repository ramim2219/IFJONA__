// src/components/PrivacyPolicy.jsx
import React, { useMemo, useState } from "react";

import PageHeader from "./common/PageHeader";
import PolicyCard from "./common/PolicyCard";
import QuickNavigation from "./common/QuickNavigation";
import AccordionSection from "./common/AccordionSection";
import NoticeBox from "./common/NoticeBox";
import RelatedPolicies from "./common/RelatedPolicies";
import CTASection from "./common/CTASection";
import sharedStyles from "./common/shared-styles";

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);

  // ✅ Reusable page header data
  const header = useMemo(
    () => ({
      badge: "Legal Information",
      title: "Privacy Policy",
      description:
        "Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.",
      lastUpdated: "Last Updated: February 11, 2026",
    }),
    []
  );

  // ✅ Reusable highlight cards
  const highlights = useMemo(
    () => [
      {
        icon: "🔒",
        title: "Data Protection",
        description: "We use industry-standard security to protect your data",
      },
      {
        icon: "✅",
        title: "Your Rights",
        description: "Access, update, or delete your personal information anytime",
      },
      {
        icon: "🚫",
        title: "No Selling Data",
        description: "We never sell your personal information to third parties",
      },
      {
        icon: "📧",
        title: "Control Your Data",
        description: "Opt-out of marketing emails and control cookie preferences",
      },
    ],
    []
  );

  // ✅ Reusable sections (accordion content will be generated from this)
  const sections = useMemo(
    () => [
      {
        id: 1,
        icon: "📊",
        title: "Information We Collect",
        items: [
          {
            subtitle: "Personal Information",
            text: "We collect information that you provide directly to us, including your name, email address, postal address, phone number, and payment information when you create an account, make a purchase, or communicate with us.",
          },
          {
            subtitle: "Automatically Collected Information",
            text: "We automatically collect certain information about your device when you use our website, including your IP address, browser type, operating system, referring URLs, and information about your usage of our website.",
          },
          {
            subtitle: "Cookies and Tracking Technologies",
            text: "We use cookies, web beacons, and similar tracking technologies to collect information about your browsing activities and to personalize your experience on our website.",
          },
        ],
      },
      {
        id: 2,
        icon: "🎯",
        title: "How We Use Your Information",
        items: [
          {
            subtitle: "Order Processing",
            text: "We use your information to process and fulfill your orders, communicate with you about your orders, and provide customer support.",
          },
          {
            subtitle: "Service Improvement",
            text: "We analyze usage patterns and feedback to improve our website, products, and services, and to develop new features and offerings.",
          },
          {
            subtitle: "Marketing Communications",
            text: "With your consent, we may send you promotional emails about new products, special offers, and other information we think you may find interesting. You can opt-out at any time.",
          },
          {
            subtitle: "Legal Compliance",
            text: "We may use your information to comply with applicable laws, regulations, legal processes, or governmental requests.",
          },
        ],
      },
      {
        id: 3,
        icon: "🔐",
        title: "Information Sharing and Disclosure",
        items: [
          {
            subtitle: "Service Providers",
            text: "We may share your information with third-party service providers who perform services on our behalf, such as payment processing, shipping, marketing, and analytics.",
          },
          {
            subtitle: "Business Transfers",
            text: "If we are involved in a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you of any such change in ownership or control.",
          },
          {
            subtitle: "Legal Requirements",
            text: "We may disclose your information if required to do so by law or in response to valid requests by public authorities.",
          },
          {
            subtitle: "With Your Consent",
            text: "We may share your information with third parties when we have your explicit consent to do so.",
          },
        ],
      },
      {
        id: 4,
        icon: "🛡️",
        title: "Data Security",
        items: [
          {
            subtitle: "Security Measures",
            text: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
          },
          {
            subtitle: "Encryption",
            text: "We use SSL/TLS encryption to protect sensitive information transmitted online. All payment information is encrypted during transmission and storage.",
          },
          {
            subtitle: "Access Controls",
            text: "We restrict access to personal information to employees, contractors, and agents who need to know that information to process it for us and who are subject to strict contractual confidentiality obligations.",
          },
          {
            subtitle: "Regular Audits",
            text: "We regularly review and update our security practices to ensure the ongoing protection of your information.",
          },
        ],
      },
      {
        id: 5,
        icon: "⚙️",
        title: "Your Rights and Choices",
        items: [
          {
            subtitle: "Access and Update",
            text: "You have the right to access, update, or correct your personal information at any time by logging into your account or contacting us.",
          },
          {
            subtitle: "Delete Your Account",
            text: "You may request deletion of your account and personal information. Please note that we may retain certain information as required by law or for legitimate business purposes.",
          },
          {
            subtitle: "Opt-Out of Marketing",
            text: "You can opt-out of receiving promotional emails by clicking the unsubscribe link in any email or by updating your communication preferences in your account settings.",
          },
          {
            subtitle: "Cookie Preferences",
            text: "You can control cookies through your browser settings. Please note that disabling cookies may affect the functionality of our website.",
          },
          {
            subtitle: "Do Not Track",
            text: "Some browsers have a 'Do Not Track' feature. At this time, we do not respond to Do Not Track signals.",
          },
        ],
      },
      {
        id: 6,
        icon: "👶",
        title: "Children's Privacy",
        items: [
          {
            subtitle: "Age Restriction",
            text: "Our services are not directed to children under the age of 13. We do not knowingly collect personal information from children under 13.",
          },
          {
            subtitle: "Parental Rights",
            text: "If we learn that we have collected personal information from a child under 13, we will take steps to delete such information as soon as possible. If you believe we have collected information from a child under 13, please contact us immediately.",
          },
        ],
      },
      {
        id: 7,
        icon: "🌍",
        title: "International Data Transfers",
        items: [
          {
            subtitle: "Cross-Border Transfers",
            text: "Your information may be transferred to and processed in countries other than your country of residence. These countries may have data protection laws that are different from the laws of your country.",
          },
          {
            subtitle: "Data Protection",
            text: "We ensure that such transfers are conducted in accordance with applicable data protection laws and that your information receives an adequate level of protection.",
          },
        ],
      },
      {
        id: 8,
        icon: "🔄",
        title: "Changes to This Policy",
        items: [
          {
            subtitle: "Updates",
            text: "We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the 'Last Updated' date.",
          },
          {
            subtitle: "Your Continued Use",
            text: "Your continued use of our services after any changes to this Privacy Policy constitutes your acceptance of such changes.",
          },
        ],
      },
    ],
    []
  );

  // ✅ Quick links generated from sections (so it stays reusable)
  const quickLinks = useMemo(
    () => sections.map((s) => ({ id: s.id, title: s.title })),
    [sections]
  );

  // ✅ Notice + related policies + CTA data
  const notice = useMemo(
    () => ({
      type: "warning",
      icon: "ph-info",
      title: "Your Privacy Matters",
      message:
        "We are committed to protecting your privacy and handling your data with care. If you have any questions or concerns about how we use your information, or if you would like to exercise any of your privacy rights, please contact us.",
    }),
    []
  );

  const relatedPolicies = useMemo(
    () => [
      {
        icon: "📋",
        title: "Terms & Conditions",
        description: "Review our complete terms of service and usage agreement.",
        href: "/terms-conditions",
        buttonText: "View Terms",
      },
      {
        icon: "🔄",
        title: "Refund Policy",
        description: "Learn about our return and refund process and your rights.",
        href: "/refund-policy",
        buttonText: "View Refund Policy",
      },
    ],
    []
  );

  const cta = useMemo(
    () => ({
      title: "Have Questions About Our Privacy Policy?",
      description:
        "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please don't hesitate to contact us. We're here to help!",
      primaryButton: { text: "Contact Us", href: "/contact" },
      secondaryButton: { text: "Continue Shopping", href: "/shop" },
      contactInfo: {
        email: "privacy@yourcompany.com",
        phone: "1-800-XXX-XXXX",
        address: "123 Privacy St, City, Country",
      },
    }),
    []
  );

  return (
    <section className="privacy-policy py-80">
      <style>{sharedStyles}</style>

      <div className="container container-lg">
        {/* ✅ Reusable header */}
        <PageHeader
          badge={header.badge}
          title={header.title}
          description={header.description}
          lastUpdated={header.lastUpdated}
        />

        {/* ✅ Highlights */}
        <div className="row gy-4 mb-80">
          {highlights.map((item, i) => (
            <div className="col-lg-3 col-sm-6" key={i}>
              <PolicyCard {...item} />
            </div>
          ))}
        </div>

        <div className="row gy-4">
          {/* ✅ Sidebar nav */}
          <div className="col-lg-3">
            <QuickNavigation
              title="Quick Navigation"
              links={quickLinks}
              activeId={activeSection}
              onActiveChange={setActiveSection}
              offset={100}
            />
          </div>

          {/* ✅ Main content */}
          <div className="col-lg-9">
            {sections.map((section) => (
              <div key={section.id} id={`section-${section.id}`} className="mb-24">
                <AccordionSection
                  icon={section.icon}
                  title={section.title}
                  defaultOpen={section.id === 1}
                  content={section.items
                    .map((x) => `**${x.subtitle}**\n${x.text}`)
                    .join("\n\n")}
                />
              </div>
            ))}

            <NoticeBox
              type={notice.type}
              icon={notice.icon}
              title={notice.title}
              message={notice.message}
              className="mb-32"
            />

            <RelatedPolicies policies={relatedPolicies} className="mb-32" />

            <CTASection
              title={cta.title}
              description={cta.description}
              primaryButton={cta.primaryButton}
              secondaryButton={cta.secondaryButton}
              contactInfo={cta.contactInfo}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
