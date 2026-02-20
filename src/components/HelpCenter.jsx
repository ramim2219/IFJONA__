// src/components/HelpCenter.jsx
import React, { useMemo, useState } from "react";

import PageHeader from "./common/PageHeader";
import PolicyCard from "./common/PolicyCard";
import SearchBar from "./common/SearchBar";
import CategoryFilter from "./common/CategoryFilter";
import SectionHeader from "./common/SectionHeader";
import AccordionSection from "./common/AccordionSection";
import CTASection from "./common/CTASection";
import sharedStyles from "./common/shared-styles";

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // ✅ Reusable page header data
  const header = useMemo(
    () => ({
      badge: "Support Center",
      title: "How Can We Help You?",
      description: "Find answers to common questions or contact our support team",
    }),
    []
  );

  // ✅ Help categories
  const categories = useMemo(
    () => [
      { id: 'all', name: 'All Topics', icon: '📚' },
      { id: 'orders', name: 'Orders', icon: '📦' },
      { id: 'shipping', name: 'Shipping', icon: '🚚' },
      { id: 'returns', name: 'Returns', icon: '🔄' },
      { id: 'payment', name: 'Payment', icon: '💳' },
      { id: 'account', name: 'Account', icon: '👤' }
    ],
    []
  );

  // ✅ Quick help cards using PolicyCard
  const quickHelp = useMemo(
    () => [
      {
        icon: '📍',
        title: 'Track Your Order',
        description: 'Find your package in real-time',
        link: '/track-order'
      },
      {
        icon: '🔄',
        title: 'Start a Return',
        description: 'Easy 30-day return process',
        link: '/returns'
      },
      {
        icon: '💬',
        title: 'Contact Support',
        description: 'Get help from our team',
        link: '/contact'
      },
      {
        icon: '📋',
        title: 'Order History',
        description: 'View past purchases',
        link: '/account/orders'
      }
    ],
    []
  );

  // ✅ FAQ data
  const faqs = useMemo(
    () => [
      {
        category: 'orders',
        icon: '📦',
        question: 'How do I track my order?',
        answer: 'You can track your order using the tracking number sent to your email. Click the tracking link or enter the number on our Track Order page. Updates appear within 24 hours of shipment.'
      },
      {
        category: 'orders',
        icon: '📦',
        question: 'Can I cancel or modify my order?',
        answer: 'Orders can be cancelled within 2 hours of placement if not yet shipped. Contact us immediately at support@yourcompany.com with your order number. After shipment, use our return process instead.'
      },
      {
        category: 'orders',
        icon: '📦',
        question: 'I didn\'t receive an order confirmation',
        answer: 'Check your spam/junk folder first. If not found, log into your account to verify the order or contact us at support@yourcompany.com with your email address.'
      },
      {
        category: 'shipping',
        icon: '🚚',
        question: 'What are the shipping costs?',
        answer: 'Standard shipping: $5.99 (5-7 business days). Express: $12.99 (2-3 business days). Free standard shipping on orders over $50. Rates calculated at checkout.'
      },
      {
        category: 'shipping',
        icon: '🚚',
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship to select countries. International shipping costs vary by destination. Delivery takes 7-21 business days. Customs fees may apply and are your responsibility.'
      },
      {
        category: 'shipping',
        icon: '🚚',
        question: 'My package shows delivered but I didn\'t receive it',
        answer: 'Check with neighbors, building management, and all delivery locations. Contact us within 48 hours at support@yourcompany.com. We\'ll investigate with the carrier.'
      },
      {
        category: 'returns',
        icon: '🔄',
        question: 'What is your return policy?',
        answer: '30-day returns on most items. Items must be unused, in original packaging with tags. Contact us for a Return Authorization number. You pay return shipping unless it\'s our error.'
      },
      {
        category: 'returns',
        icon: '🔄',
        question: 'How do I return an item?',
        answer: 'Email returns@yourcompany.com with your order number. We\'ll send a Return Authorization number within 2 business days. Ship the item with tracking. Refund processed in 7-10 days after receipt.'
      },
      {
        category: 'returns',
        icon: '🔄',
        question: 'When will I receive my refund?',
        answer: 'Refunds take 7-10 business days to process after we receive your return. Allow 3-5 additional days for your bank to post the credit. Total time: up to 15 business days.'
      },
      {
        category: 'payment',
        icon: '💳',
        question: 'What payment methods do you accept?',
        answer: 'We accept Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay. All payments are processed securely through encrypted gateways.'
      },
      {
        category: 'payment',
        icon: '💳',
        question: 'Is it safe to use my credit card?',
        answer: 'Yes. We use industry-standard SSL encryption and never store your full credit card details. All transactions are PCI-DSS compliant for maximum security.'
      },
      {
        category: 'payment',
        icon: '💳',
        question: 'My payment was declined',
        answer: 'Contact your bank to verify the card is active and has sufficient funds. Ensure billing address matches your bank records. Try a different payment method or contact us for assistance.'
      },
      {
        category: 'account',
        icon: '👤',
        question: 'How do I create an account?',
        answer: 'Click "Sign Up" in the top menu. Enter your email and create a password. You can also create an account during checkout. Account benefits include order tracking and faster checkout.'
      },
      {
        category: 'account',
        icon: '👤',
        question: 'I forgot my password',
        answer: 'Click "Forgot Password" on the login page. Enter your email and we\'ll send a reset link. Check spam folder if not received within 5 minutes. Link expires in 1 hour.'
      },
      {
        category: 'account',
        icon: '👤',
        question: 'How do I update my account information?',
        answer: 'Log into your account and go to Account Settings. You can update email, password, shipping addresses, and payment methods. Changes are saved automatically.'
      }
    ],
    []
  );

  // ✅ Section headers
  const browseCategorySection = useMemo(
    () => ({
      title: "Browse by Category",
      description: "Select a topic to find relevant answers",
    }),
    []
  );

  const faqSection = useMemo(
    () => ({
      title: "Frequently Asked Questions",
      description: activeCategory === 'all' 
        ? 'Showing all questions' 
        : `Showing ${categories.find(c => c.id === activeCategory)?.name} questions`,
    }),
    [activeCategory, categories]
  );

  // ✅ CTA data with contact info
  const cta = useMemo(
    () => ({
      title: "Still Need Help?",
      description: "Can't find what you're looking for? Our customer support team is here to help you.",
      primaryButton: { text: "Contact Support", href: "/contact" },
      secondaryButton: { text: "Live Chat", href: "/live-chat", icon: "ph ph-chat-circle" },
      contactInfo: {
        email: "support@yourcompany.com",
        phone: "1-800-XXX-XXXX",
        address: "Mon-Fri: 9AM-6PM EST"
      }
    }),
    []
  );

  // Filter FAQs based on active category and search
  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => {
      const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
      const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [faqs, activeCategory, searchQuery]);

  return (
    <section className="help-center py-80">
      <style>{sharedStyles}</style>

      <div className="container container-lg">
        {/* ✅ Reusable header with search */}
        <PageHeader
          badge={header.badge}
          title={header.title}
          description={header.description}
        />

        {/* ✅ Search Bar */}
        <div className="row justify-content-center mb-64">
          <div className="col-lg-6">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for help..."
            />
          </div>
        </div>

        {/* ✅ Quick Help Cards using PolicyCard */}
        <div className="row gy-4 mb-80">
          {quickHelp.map((item, index) => (
            <div className="col-lg-3 col-sm-6" key={index}>
              <a href={item.link} className="text-decoration-none d-block h-100">
                <PolicyCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              </a>
            </div>
          ))}
        </div>

        {/* ✅ Category Filter Section */}
        <div className="mb-48">
          <SectionHeader
            title={browseCategorySection.title}
            description={browseCategorySection.description}
            align="center"
            className="mb-32"
          />

          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* ✅ FAQ Section using AccordionSection */}
        <div className="mb-80">
          <SectionHeader
            title={faqSection.title}
            description={faqSection.description}
            align="center"
            className="mb-48"
          />

          <div className="row">
            <div className="col-lg-10 mx-auto">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-64">
                  <span className="text-6xl mb-24 d-block">🔍</span>
                  <h4 className="mb-16">No results found</h4>
                  <p className="text-neutral-600 mb-32">
                    Try different keywords or browse all topics
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="btn btn-main rounded-pill"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="faq-content">
                  {filteredFaqs.map((faq, index) => (
                    <div key={index} className="mb-24">
                      <AccordionSection
                        icon={faq.icon}
                        title={faq.question}
                        content={faq.answer}
                        defaultOpen={false}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ✅ Contact Support Section using CTASection */}
        <div className="row mb-48">
          <div className="col-lg-10 mx-auto">
            <CTASection
              title={cta.title}
              description={cta.description}
              primaryButton={cta.primaryButton}
              secondaryButton={cta.secondaryButton}
              contactInfo={cta.contactInfo}
            />
          </div>
        </div>

        {/* Additional Resources */}
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="bg-color-one p-40 rounded-3">
              <h5 className="mb-24 text-center">Additional Resources</h5>
              <div className="d-flex flex-wrap gap-16 justify-content-center align-items-center">
                <a href="/terms-conditions" className="text-neutral-600 hover-text-main-600 text-sm transition-1">
                  Terms & Conditions
                </a>
                <span className="text-neutral-300">|</span>
                <a href="/privacy-policy" className="text-neutral-600 hover-text-main-600 text-sm transition-1">
                  Privacy Policy
                </a>
                <span className="text-neutral-300">|</span>
                <a href="/refund-policy" className="text-neutral-600 hover-text-main-600 text-sm transition-1">
                  Refund Policy
                </a>
                <span className="text-neutral-300">|</span>
                <a href="/shipping-info" className="text-neutral-600 hover-text-main-600 text-sm transition-1">
                  Shipping Information
                </a>
                <span className="text-neutral-300">|</span>
                <a href="/size-guide" className="text-neutral-600 hover-text-main-600 text-sm transition-1">
                  Size Guide
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpCenter;