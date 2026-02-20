import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb = ({ title }) => {
  return (
    <div
      className="breadcrumb mb-0 bg-main-two-50"
      style={{
        /* ✅ responsive vertical padding */
        paddingTop: "clamp(10px, 4vw, 26px)",
        paddingBottom: "clamp(10px, 4vw, 26px)",
      }}
    >
      <div className="container container-lg">
        <div className="breadcrumb-wrapper flex-between flex-wrap gap-16">
          
          {/* Title */}
          <h6
            className="mb-0"
            style={{
              /* ✅ responsive font size */
              fontSize: "clamp(14px, 4vw, 18px)",
              lineHeight: 1.2,
            }}
          >
            {title}
          </h6>

          {/* Breadcrumb links */}
          <ul className="flex-align gap-8 flex-wrap">
            <li
              className="text-sm"
              style={{
                fontSize: "clamp(12px, 3.5vw, 14px)",
              }}
            >
              <Link
                to="/"
                className="text-gray-900 flex-align gap-8 hover-text-main-600"
              >
                <i className="ph ph-house" />
                Home
              </Link>
            </li>

            <li className="flex-align">
              <i className="ph ph-caret-right" />
            </li>

            <li
              className="text-sm text-main-600"
              style={{
                fontSize: "clamp(12px, 3.5vw, 14px)",
              }}
            >
              {title}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;
