// Contact.jsx
import React from "react";

const OWNER = {
  brand: "IFJONA",
  company: "Ifjona LLC",
  address: "117-05 197th St, Saint Albans",
  phone: "+1 347-854-7073",
  email: "ifjonallc@gmail.com",
};

const Contact = () => {
  return (
    <section className="contact py-80">
      <div className="container container-lg">
        <div className="row gy-5">
          {/* LEFT: FORM */}
          <div className="col-lg-8">
            <div className="contact-box border border-gray-100 rounded-16 px-24 py-40">
              <form action="#" onSubmit={(e) => e.preventDefault()}>
                <h6 className="mb-8">Make Custom Request</h6>
                <p className="text-gray-600 mb-32">
                  Tell us what you need and we&apos;ll get back to you soon.
                </p>

                <div className="row gy-4">
                  <div className="col-sm-6 col-xs-6">
                    <label
                      htmlFor="name"
                      className="flex-align gap-4 text-sm font-heading-two text-gray-900 fw-semibold mb-4"
                    >
                      Full Name{" "}
                      <span className="text-danger text-xl line-height-1">*</span>
                    </label>
                    <input
                      type="text"
                      className="common-input px-16"
                      id="name"
                      placeholder="Full name"
                      required
                    />
                  </div>

                  <div className="col-sm-6 col-xs-6">
                    <label
                      htmlFor="email"
                      className="flex-align gap-4 text-sm font-heading-two text-gray-900 fw-semibold mb-4"
                    >
                      Email Address{" "}
                      <span className="text-danger text-xl line-height-1">*</span>
                    </label>
                    <input
                      type="email"
                      className="common-input px-16"
                      id="email"
                      placeholder="Email address"
                      required
                    />
                  </div>

                  <div className="col-sm-6 col-xs-6">
                    <label
                      htmlFor="phone"
                      className="flex-align gap-4 text-sm font-heading-two text-gray-900 fw-semibold mb-4"
                    >
                      Phone Number{" "}
                      <span className="text-danger text-xl line-height-1">*</span>
                    </label>
                    <input
                      type="tel"
                      className="common-input px-16"
                      id="phone"
                      placeholder="Phone Number"
                      required
                    />
                  </div>

                  <div className="col-sm-6 col-xs-6">
                    <label
                      htmlFor="subject"
                      className="flex-align gap-4 text-sm font-heading-two text-gray-900 fw-semibold mb-4"
                    >
                      Subject{" "}
                      <span className="text-danger text-xl line-height-1">*</span>
                    </label>
                    <input
                      type="text"
                      className="common-input px-16"
                      id="subject"
                      placeholder="Subject"
                      required
                    />
                  </div>

                  <div className="col-sm-12">
                    <label
                      htmlFor="message"
                      className="flex-align gap-4 text-sm font-heading-two text-gray-900 fw-semibold mb-4"
                    >
                      Message{" "}
                      <span className="text-danger text-xl line-height-1">*</span>
                    </label>
                    <textarea
                      className="common-input px-16"
                      id="message"
                      placeholder="Type your message"
                      required
                      rows={6}
                      defaultValue=""
                    />
                  </div>

                  <div className="col-sm-12 mt-32">
                    <button
                      type="submit"
                      className="btn btn-main py-18 px-32 rounded-8"
                    >
                      Send Request
                    </button>

                    <p className="text-gray-600 text-sm mt-12 mb-0">
                      By submitting, you agree that {OWNER.brand} may contact you
                      via email or phone.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT: OWNER DETAILS */}
          <div className="col-lg-4">
            <div className="contact-box border border-gray-100 rounded-16 px-24 py-40">
              <h6 className="mb-10">Get In Touch</h6>
              <p className="text-gray-600 mb-32">
                Contact {OWNER.company} for support, custom requests, or business
                inquiries.
              </p>

              <div className="flex-align gap-16 mb-16">
                <span className="w-40 h-40 flex-center rounded-circle border border-gray-100 text-main-two-600 text-2xl flex-shrink-0">
                  <i className="ph-fill ph-phone-call" />
                </span>
                <a
                  href={`tel:${OWNER.phone.replace(/\s/g, "")}`}
                  className="text-md text-gray-900 hover-text-main-600"
                >
                  {OWNER.phone}
                </a>
              </div>

              <div className="flex-align gap-16 mb-16">
                <span className="w-40 h-40 flex-center rounded-circle border border-gray-100 text-main-two-600 text-2xl flex-shrink-0">
                  <i className="ph-fill ph-envelope" />
                </span>
                <a
                  href={`mailto:${OWNER.email}`}
                  className="text-md text-gray-900 hover-text-main-600"
                >
                  {OWNER.email}
                </a>
              </div>

              <div className="flex-align gap-16 mb-0">
                <span className="w-40 h-40 flex-center rounded-circle border border-gray-100 text-main-two-600 text-2xl flex-shrink-0">
                  <i className="ph-fill ph-map-pin" />
                </span>
                <span className="text-md text-gray-900">{OWNER.address}</span>
              </div>
            </div>

            <div className="mt-24 flex-align flex-wrap gap-16">
              {/* Call Support */}
              <a
                href={`tel:${OWNER.phone.replace(/\s/g, "")}`}
                className="bg-neutral-600 hover-bg-main-600 rounded-8 p-10 px-16 flex-between flex-wrap gap-8 flex-grow-1"
              >
                <span className="text-white fw-medium">Call Support</span>
                <span className="w-36 h-36 bg-main-600 rounded-8 flex-center text-xl text-white">
                  <i className="ph ph-headset" />
                </span>
              </a>

              {/* Open Google Maps */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  OWNER.address
                )}`}
                target="_blank"
                rel="noreferrer"
                className="bg-neutral-600 hover-bg-main-600 rounded-8 p-10 px-16 flex-between flex-wrap gap-8 flex-grow-1"
              >
                <span className="text-white fw-medium">Get Direction</span>
                <span className="w-36 h-36 bg-main-600 rounded-8 flex-center text-xl text-white">
                  <i className="ph ph-map-pin" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;