import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getCustomerToken } from "../utils/CustomerAuth";
import { CartServices } from "../services/CartServices";
import { WishlistServices } from "../services/WishlistServices";

/* -------------------------
   LOCALSTORAGE (Dummy mode)
-------------------------- */
const CART_KEY = "cart_items";
const WISHLIST_KEY = "wishlist_items";

const readLS = (key) => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};
const writeLS = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items));
};

const lsHasWish = (product_id, product_info_id = null) => {
  const items = readLS(WISHLIST_KEY);
  return items.some(
    (x) =>
      String(x.product_id) === String(product_id) &&
      String(x.product_info_id ?? "") === String(product_info_id ?? "")
  );
};

const lsToggleWish = (product_id, product_info_id = null) => {
  const items = readLS(WISHLIST_KEY);
  const idx = items.findIndex(
    (x) =>
      String(x.product_id) === String(product_id) &&
      String(x.product_info_id ?? "") === String(product_info_id ?? "")
  );

  let is_wishlisted = false;
  if (idx >= 0) {
    items.splice(idx, 1);
    is_wishlisted = false;
  } else {
    items.push({ product_id, product_info_id });
    is_wishlisted = true;
  }

  writeLS(WISHLIST_KEY, items);
  window.dispatchEvent(new Event("wishlist_updated"));
  return { is_wishlisted };
};

const lsAddToCart = (product_id, product_info_id = null, quantity = 1) => {
  const items = readLS(CART_KEY);

  const idx = items.findIndex(
    (x) =>
      String(x.product_id) === String(product_id) &&
      String(x.product_info_id ?? "") === String(product_info_id ?? "")
  );

  if (idx >= 0) {
    const prevQty = Number(items[idx].quantity ?? 1);
    items[idx].quantity = prevQty + quantity;
  } else {
    items.push({ product_id, product_info_id, quantity });
  }

  writeLS(CART_KEY, items);
  window.dispatchEvent(new Event("cart_updated"));
};

/* -------------------------
   PRICE + DISCOUNT HELPERS
-------------------------- */
const parseMoney = (v) => {
  if (v === null || v === undefined) return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;

  const s = String(v).trim();
  const cleaned = s.replace(/[^0-9.]/g, "");
  if (!cleaned) return null;

  const num = Number(cleaned);
  return Number.isFinite(num) ? num : null;
};

const toMoneyText = (v) => {
  if (v === null || v === undefined) return "";
  return typeof v === "string" ? v : `$${Number(v).toFixed(2)}`;
};

const calcDiscountPercent = (regular, current) => {
  const r = parseMoney(regular);
  const c = parseMoney(current);
  if (!r || !c) return null;
  if (r <= 0) return null;
  if (c >= r) return null;

  const pct = Math.round(((r - c) / r) * 100);
  return pct > 0 ? pct : null;
};

const ProductCard = ({
  id,
  imageSrc,
  title,
  category = "Vegetables",

  oldPrice = "$28.99",
  newPrice = "$14.99",

  discount = null,
  badgeText = null,
  badgeType = null,

  inStock = true,
  noGrid = false,
  detailsUrl = id ? `/product-details/${id}` : "/product-details",

  // optional variant
  productInfoId = null,
}) => {
  const navigate = useNavigate();

  const [wishActive, setWishActive] = useState(false);
  const [togglingWish, setTogglingWish] = useState(false);
  const [adding, setAdding] = useState(false);

  // ✅ Auto discount from prices
  const autoDiscountPercent = useMemo(() => {
    return calcDiscountPercent(oldPrice, newPrice);
  }, [oldPrice, newPrice]);

  // ✅ Final discount badge text
  const discountBadgeText = useMemo(() => {
    if (discount !== null && discount !== undefined && String(discount).trim() !== "") {
      let text = String(discount).trim();
      text = text.replace(/\s*OFF\s*$/i, "").trim();

      const numeric = Number(text.replace("%", "").trim());
      if (Number.isFinite(numeric) && numeric > 0) return `${Math.round(numeric)}% OFF`;
      if (text.includes("%")) return `${text} OFF`;
      return text;
    }

    if (autoDiscountPercent) return `${autoDiscountPercent}% OFF`;
    return null;
  }, [discount, autoDiscountPercent]);

  // ✅ Dummy rating
  const rating = 4.8;
  const reviewCount = 124;

  const renderStars = (value) => {
    const full = Math.floor(value);
    const hasHalf = value - full >= 0.5;
    const total = 5;

    const stars = [];
    for (let i = 1; i <= total; i++) {
      if (i <= full) {
        stars.push(<i key={i} className="ph ph-star-fill" style={{ color: "#F59E0B", fontSize: 14, lineHeight: 1 }} />);
      } else if (i === full + 1 && hasHalf) {
        stars.push(<i key={i} className="ph ph-star-half" style={{ color: "#F59E0B", fontSize: 14, lineHeight: 1 }} />);
      } else {
        stars.push(<i key={i} className="ph ph-star" style={{ color: "#D1D5DB", fontSize: 14, lineHeight: 1 }} />);
      }
    }
    return stars;
  };

  // ✅ load wishlist state (API if logged in, else localStorage)
  const loadWishState = async () => {
    if (!id) return;

    const token = getCustomerToken();

    // Dummy mode
    if (!token) {
      setWishActive(lsHasWish(id, productInfoId ?? null));
      return;
    }

    // API mode
    try {
      const items = await WishlistServices.getWishlist();
      const exists = (items || []).some((w) => {
        const sameProduct = String(w?.product_id ?? w?.product?.id ?? "") === String(id);

        const wInfoId = w?.product_info_id ?? w?.productInfo?.id ?? null;
        const sameVariant =
          (productInfoId == null && (wInfoId == null || wInfoId === "")) ||
          String(wInfoId ?? "") === String(productInfoId ?? "");

        return sameProduct && sameVariant;
      });

      setWishActive(exists);
    } catch (e) {
      console.error("Failed to load wishlist state", e);
      setWishActive(false);
    }
  };

  useEffect(() => {
    loadWishState();

    const refresh = () => loadWishState();
    window.addEventListener("wishlist_updated", refresh);

    return () => window.removeEventListener("wishlist_updated", refresh);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, productInfoId]);

  // ✅ toggle wishlist (API if logged in, else localStorage)
  const handleToggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!id) return;

    const token = getCustomerToken();

    // Dummy mode
    if (!token) {
      setTogglingWish(true);
      try {
        const res = lsToggleWish(id, productInfoId ?? null);
        setWishActive(!!res.is_wishlisted);
      } finally {
        setTogglingWish(false);
      }
      return;
    }

    // API mode
    try {
      setTogglingWish(true);

      const res = await WishlistServices.toggle({
        product_id: id,
        product_info_id: productInfoId ?? null,
      });

      if (typeof res?.is_wishlisted === "boolean") {
        setWishActive(res.is_wishlisted);
      } else {
        await loadWishState();
      }

      window.dispatchEvent(new Event("wishlist_updated"));
    } catch (err) {
      console.error("Wishlist toggle failed:", err);
      const status = err?.response?.status;
      if (status === 401 || status === 403) {
        navigate("/login", { state: { from: detailsUrl } });
      }
    } finally {
      setTogglingWish(false);
    }
  };

  // ✅ Add to cart (API if logged in, else localStorage)
  const handleAddToCart = async () => {
    if (!id) return;

    const token = getCustomerToken();

    // Dummy mode
    if (!token) {
      setAdding(true);
      try {
        lsAddToCart(id, productInfoId ?? null, 1);
      } finally {
        setAdding(false);
      }
      return;
    }

    // API mode
    try {
      setAdding(true);

      await CartServices.add({
        product_id: id,
        product_info_id: productInfoId ?? null,
        quantity: 1,
      });

      window.dispatchEvent(new Event("cart_updated"));
    } catch (err) {
      console.error("Add to cart failed:", err);
      const status = err?.response?.status;

      if (status === 401 || status === 403) {
        navigate("/login", { state: { from: detailsUrl } });
      }
    } finally {
      setAdding(false);
    }
  };

  const Card = (
    <div className="product-card h-100 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2 d-flex flex-column overflow-hidden">
      {/* ✅ Wishlist */}
      <button
        type="button"
        aria-label={wishActive ? "Remove from wishlist" : "Add to wishlist"}
        title={wishActive ? "Remove from wishlist" : "Add to wishlist"}
        onClick={handleToggleWishlist}
        disabled={togglingWish}
        className="position-absolute top-0 end-0 me-8 mt-8 bg-white border border-gray-100 rounded-circle flex-center"
        style={{ width: 34, height: 34, zIndex: 3, pointerEvents: "auto", opacity: togglingWish ? 0.8 : 1 }}
      >
        <i className={`ph ph-heart text-lg ${wishActive ? "ph-fill" : ""}`} style={{ color: wishActive ? "#E11D48" : "#111827" }} />
      </button>

      {/* ✅ Discount badge */}
      {discountBadgeText ? (
        <span
          className="position-absolute top-0 start-0 ms-8 mt-8 px-10 py-6 rounded-pill fw-bold"
          style={{
            background: "rgba(225,29,72,0.12)",
            color: "#E11D48",
            zIndex: 3,
            fontSize: "clamp(10px, 2.5vw, 12px)",
            lineHeight: 1,
          }}
        >
          {discountBadgeText}
        </span>
      ) : null}

      {/* Image */}
      <div
        className="product-card__image-container position-relative w-100 overflow-hidden"
        style={{
          height: "160px",
          backgroundColor: "#f9fafb",
          borderTopLeftRadius: "16px",
          borderTopRightRadius: "16px",
        }}
      >
        <Link to={detailsUrl} className="w-100 h-100 d-block overflow-hidden" style={{ borderTopLeftRadius: "16px", borderTopRightRadius: "16px" }}>
          <img
            src={imageSrc}
            alt={title}
            className="product-image w-100 h-100 object-fit-contain p-10"
            style={{ display: "block", borderTopLeftRadius: "16px", borderTopRightRadius: "16px" }}
          />
        </Link>
      </div>

      {/* Content */}
      <div className="product-card__content d-flex flex-column" style={{ flex: "1 0 auto", padding: 10 }}>
        <div className="d-flex align-items-center gap-6 mb-8">
          <div className="d-flex align-items-center gap-2">{renderStars(rating)}</div>
          <span className="text-gray-700 text-xs fw-semibold" style={{ lineHeight: 1 }}>
            {rating.toFixed(1)}
          </span>
          <span className="text-gray-400 text-xs" style={{ lineHeight: 1 }}>
            ({reviewCount})
          </span>
        </div>

        <h6 className="title text-md fw-semibold mb-10" style={{ height: "44px" }}>
          <Link
            to={detailsUrl}
            className="link hover-text-main-600 d-block h-100"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </Link>
        </h6>

        {/* Price */}
        <div className="product-card__price mb-12">
          {parseMoney(oldPrice) && parseMoney(newPrice) && parseMoney(oldPrice) > parseMoney(newPrice) ? (
            <span className="text-gray-400 text-sm fw-semibold text-decoration-line-through">{toMoneyText(oldPrice)}</span>
          ) : null}

          <span className="text-heading text-md fw-bold ms-6">
            {toMoneyText(newPrice)} <span className="text-gray-500 fw-normal text-xs">/each</span>
          </span>
        </div>

        <div className="mt-auto pt-8 border-top border-gray-100">
          {inStock ? (
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={adding}
              className="product-card__cart btn bg-main-600 text-white hover-bg-main-700 w-100 py-10 rounded-8 flex-center gap-6 fw-medium transition-2 text-sm"
              style={{ height: "38px", opacity: adding ? 0.8 : 1 }}
            >
              <i className="ph ph-shopping-cart text-sm" />
              <span>{adding ? "Adding..." : "Add to Cart"}</span>
            </button>
          ) : (
            <button
              disabled
              className="product-card__cart btn bg-gray-100 text-gray-500 w-100 py-10 rounded-8 flex-center gap-6 fw-medium cursor-not-allowed text-sm"
              style={{ height: "38px" }}
            >
              <i className="ph ph-x-circle text-sm" />
              <span>Out of Stock</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (!noGrid) return <div className="col-xxl-2 col-lg-3 col-sm-4 col-6">{Card}</div>;
  return Card;
};

export default ProductCard;