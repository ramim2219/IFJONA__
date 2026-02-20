// FooterOne.jsx
import React from "react";
import { Link } from "react-router-dom";

const footerData = {
  brand: "IFJONA",
  licenseCompany: "Ifjona LLC",

  logo: "/assets/images/logo/logo.png",
  bg: "/assets/images/bg/body-bottom-bg.png",

  about:
    "IFJONA is an online marketplace offering a wide range of products—from daily essentials and groceries to electronics, fashion, home & living, and more.",
  address: "117-05 197th St, Saint Albans",
  phones: ["+1 347-854-7073"],
  email: "ifjonallc@gmail.com",

  columns: [
    {
      title: "Information",
      links: [
        { label: "About IFJONA", to: "/about" },
        { label: "Privacy Policy", to: "/privacy-policy" },
        { label: "Terms & Conditions", to: "/terms-conditions" },
        { label: "Refund Policy", to: "/refund-policy" },
      ],
    },
    {
      title: "Customer Support",
      links: [
        { label: "Help Center", to: "/help-center" },
        { label: "Contact Us", to: "/contact" },
        { label: "Shipping & Delivery", to: "/shipping" },
        { label: "Returns & Refunds", to: "/returns" },
      ],
    },
    {
      title: "My Account",
      links: [
        { label: "My Account", to: "/account" },
        { label: "Order History", to: "/orders" },
        { label: "Shopping Cart", to: "/cart" },
        { label: "Wishlist", to: "/wishlist" },
      ],
    },
    {
      title: "Shop Categories",
      links: [
        { label: "Electronics", to: "/shop?category=electronics" },
        { label: "Fashion", to: "/shop?category=fashion" },
        { label: "Home & Living", to: "/shop?category=home-living" },
        { label: "Beauty & Personal Care", to: "/shop?category=beauty" },
        { label: "Health & Fitness", to: "/shop?category=health-fitness" },
        { label: "Groceries", to: "/shop?category=groceries" },
      ],
    },
  ],
};

const FooterLinks = ({ title, links }) => (
  <div className="footer-item footer-col">
    <h6 className="footer-item__title">{title}</h6>
    <ul className="footer-menu">
      {links.map((l, i) => (
        <li key={l.to} className={i < links.length - 1 ? "mb-16" : ""}>
          <Link to={l.to} className="text-gray-600 hover-text-main-600">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const FooterOne = () => {
  const {
    brand,
    licenseCompany,
    logo,
    bg,
    about,
    address,
    phones,
    email,
    columns,
  } = footerData;

  return (
    <footer className="footer py-120">
      <style>{`
        @media (min-width: 992px) {
          .footer .footer-item-wrapper {
            flex-wrap: nowrap !important;
            gap: 24px !important;
            align-items: flex-start !important;
          }
          .footer .footer-item.footer-brand {
            flex: 0 0 30% !important;
            max-width: 30% !important;
          }
          .footer .footer-item.footer-col {
            flex: 0 0 17% !important;
            max-width: 17% !important;
          }
        }
      `}</style>

      <img src={bg} alt="BG" className="body-bottom-bg" />

      <div className="container container-lg">
        <div className="footer-item-wrapper d-flex align-items-start flex-wrap">
          
          {/* Brand / Contact */}
          <div className="footer-item footer-brand">
            <div className="footer-item__logo">
              <Link to="/" aria-label={brand}>
                <img src={logo} alt={brand} />
              </Link>
            </div>

            <p className="mb-12">{about}</p>

            <p className="mb-24 text-gray-600">
              <strong className="text-gray-900">Licensed Company:</strong>{" "}
              {licenseCompany}
            </p>

            <div className="flex-align gap-16 mb-16">
              <span className="w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0">
                <i className="ph-fill ph-map-pin" />
              </span>
              <span className="text-md text-gray-900">{address}</span>
            </div>

            <div className="flex-align gap-16 mb-16">
              <span className="w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0">
                <i className="ph-fill ph-phone-call" />
              </span>

              <div className="flex-align gap-16 flex-wrap">
                {phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s/g, "")}`}
                    className="text-md text-gray-900 hover-text-main-600"
                  >
                    {p}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex-align gap-16 mb-16">
              <span className="w-32 h-32 flex-center rounded-circle bg-main-600 text-white text-md flex-shrink-0">
                <i className="ph-fill ph-envelope" />
              </span>
              <a
                href={`mailto:${email}`}
                className="text-md text-gray-900 hover-text-main-600"
              >
                {email}
              </a>
            </div>
          </div>

          {/* Columns */}
          {columns.map((c) => (
            <FooterLinks key={c.title} title={c.title} links={c.links} />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default FooterOne;