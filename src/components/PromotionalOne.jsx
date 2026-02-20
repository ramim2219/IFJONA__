import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PromotionServices } from "../services/PromotionServices";

/* ----------------------------------
   STANDARD BACKGROUND COLORS (MORE SOLID)
----------------------------------- */
const bgColors = [
  "#D6E9FF", // stronger blue
  "#DDF2E1", // stronger green
  "#FFE5CC", // stronger orange
  "#F9D7E3", // stronger pink
  "#EBDCF2", // stronger purple
  "#D2ECEA", // stronger teal
];

/* ----------------------------------
   IMAGE URL HELPER
----------------------------------- */
const API_BASE = "http://127.0.0.1:8000";

const getImageUrl = (category) => {
  if (!category) return null;
  if (category.image_url) return category.image_url;
  if (category.image) {
    if (String(category.image).startsWith("http")) return category.image;
    return `${API_BASE}/storage/${category.image}`;
  }
  return null;
};

/* ----------------------------------
   SINGLE PROMO CARD
----------------------------------- */
const PromotionalBannerItem = ({ imageSrc, title, bgColor }) => (
  <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
    <div
      className="promotional-banner-item rounded-24 overflow-hidden p-28 position-relative h-100 promo-card"
      style={{
        backgroundColor: bgColor,
        minHeight: 240, // 🔥 taller card
        display: "flex",
        alignItems: "center",
        boxShadow: "0 14px 32px rgba(0,0,0,0.10)",
      }}
    >
      {/* 🔥 More solid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.35) 45%, rgba(255,255,255,0.12) 85%)",
          zIndex: 0,
        }}
      />

      {/* 🔥 Bigger product image */}
      {imageSrc && (
        <img
          src={imageSrc}
          alt={title}
          style={{
            position: "absolute",
            right: 16,
            bottom: 12,
            width: 180,     // ⬅️ BIGGER
            height: 180,    // ⬅️ BIGGER
            objectFit: "contain",
            zIndex: 1,
            pointerEvents: "none",
            filter: "drop-shadow(0 16px 26px rgba(0,0,0,0.18))",
          }}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://via.placeholder.com/300x200?text=No+Image";
          }}
        />
      )}

      {/* Content */}
      <div
        className="promotional-banner-item__content promo-content"
        style={{
          position: "relative",
          zIndex: 2,
          width: "calc(100% - 195px)", // ⬅️ space for bigger image
          paddingRight: 12,
        }}
      >
        <h6
          style={{
            fontSize: 24, // 🔥 bigger text
            fontWeight: 800,
            lineHeight: 1.25,
            marginBottom: 16,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </h6>

        <Link
          to="/shop"
          className="btn btn-main rounded-pill d-inline-flex align-items-center gap-8"
          style={{ padding: "10px 18px", fontSize: 15 }}
        >
          Shop Now
          <i className="ph ph-arrow-right" />
        </Link>
      </div>

      {/* Responsive tweaks */}
      <style>{`
        @media (max-width: 767px){
          .promo-card{
            min-height: 220px !important;
            padding: 24px !important;
          }
          .promo-card img{
            width: 150px !important;
            height: 150px !important;
          }
          .promo-content{
            width: calc(100% - 165px) !important;
          }
        }

        @media (max-width: 575px){
          .promo-card{
            min-height: 200px !important;
          }
          .promo-card img{
            width: 130px !important;
            height: 130px !important;
            right: 10px !important;
          }
          .promo-content{
            width: calc(100% - 145px) !important;
          }
        }
      `}</style>
    </div>
  </div>
);

/* ----------------------------------
   MAIN COMPONENT
----------------------------------- */
const PromotionalOne = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const list = await PromotionServices.getPromotions();
        setPromotions(Array.isArray(list) ? list : []);
      } catch (e) {
        console.error("Promotion load error:", e);
        setPromotions([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const bannerItems = useMemo(() => {
    return (promotions || [])
      .map((p, index) => {
        const cat = p?.category;
        return {
          id: p?.id || index,
          title: cat?.name || `Category #${p?.category_id}`,
          imageSrc: getImageUrl(cat),
          bgColor: bgColors[index % bgColors.length],
        };
      })
      .slice(0, 4);
  }, [promotions]);

  return (
    <section className="promotional-banner pt-80">
      <div className="container container-lg">
        {loading ? (
          <div className="text-center py-4">Loading promotions…</div>
        ) : bannerItems.length === 0 ? (
          <div className="text-center py-4 text-muted">No promotions found</div>
        ) : (
          <div className="row gy-4">
            {bannerItems.map((item) => (
              <PromotionalBannerItem key={item.id} {...item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PromotionalOne;
