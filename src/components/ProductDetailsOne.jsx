import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Slider from "react-slick";
import { getCountdown } from "../helper/Countdown";
import { ProductServices } from "../services/ProductsServices";
import ProductInfoServices from "../services/ProductInfoServices";
import QuantityControl from "../helper/QuantityControl";

import { getCustomerToken } from "../utils/CustomerAuth";
import { CartServices } from "../services/CartServices";
import { WishlistServices } from "../services/WishlistServices";

const API_BASE = "http://127.0.0.1:8000";

/* -------------------------
   ✅ Dummy Products (same as your list)
-------------------------- */
const DUMMY_PRODUCTS = [
  {
    id: 1,
    title: "Apple iPhone 15 Pro Max (256GB) - Natural Titanium",
    category_name: "Electronics",
    image: "/assets/images/products/product-1.webp",
    base_regular_price: 1299,
    base_current_price: 1199,
    base_specification:
      "<ul><li>6.7-inch Super Retina XDR</li><li>A17 Pro chip</li><li>256GB Storage</li></ul>",
    base_waranty: "1 Year Official Warranty",
  },
  {
    id: 2,
    title: 'Samsung 55\" 4K Ultra HD Smart LED TV',
    category_name: "Electronics",
    image: "/assets/images/products/product-2.png",
    base_regular_price: 799,
    base_current_price: 699,
    base_specification:
      "<ul><li>55-inch 4K UHD</li><li>Smart TV</li><li>HDR Support</li></ul>",
    base_waranty: "1 Year Brand Warranty",
  },
  {
    id: 3,
    title: "Nike Air Zoom Pegasus 40 Running Shoes - Men",
    category_name: "Fashion",
    image: "/assets/images/products/product-3.jpg",
    base_regular_price: 150,
    base_current_price: 120,
    base_specification:
      "<ul><li>Breathable upper</li><li>Zoom Air cushioning</li><li>Durable outsole</li></ul>",
    base_waranty: "No Warranty",
  },
  {
    id: 4,
    title: "Wooden Modern Study Desk with Drawer",
    category_name: "Home & Living",
    image: "/assets/images/products/product-4.jpg",
    base_regular_price: 299,
    base_current_price: 249,
    base_specification:
      "<ul><li>Engineered wood</li><li>Built-in drawer</li><li>Modern design</li></ul>",
    base_waranty: "6 Months Service Warranty",
  },
  {
    id: 5,
    title: "L'Oreal Paris Revitalift Hyaluronic Acid Serum",
    category_name: "Beauty & Personal Care",
    image: "/assets/images/products/product-5.jpg",
    base_regular_price: 30,
    base_current_price: 24,
    base_specification:
      "<ul><li>Pure Hyaluronic Acid</li><li>Hydrating serum</li><li>All skin types</li></ul>",
    base_waranty: "No Warranty",
  },
  {
    id: 6,
    title: "HP Pavilion 15 Ryzen 7 Laptop (16GB/512GB SSD)",
    category_name: "Electronics",
    image: "/assets/images/products/product-6.jpg",
    base_regular_price: 999,
    base_current_price: 899,
    base_specification:
      "<ul><li>Ryzen 7 Processor</li><li>16GB RAM</li><li>512GB SSD</li></ul>",
    base_waranty: "1 Year Official Warranty",
  },

  /* ✅ Added 7–15 */

  {
    id: 7,
    title: "Adidas Essentials Logo Hoodie - Black",
    category_name: "Fashion",
    image: "/assets/images/products/product-7.jpg",
    base_regular_price: 75,
    base_current_price: 60,
    base_specification:
      "<ul><li>Cotton blend fabric</li><li>Regular fit</li><li>Machine washable</li></ul>",
    base_waranty: "No Warranty",
  },
  {
    id: 8,
    title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    category_name: "Kitchen Appliances",
    image: "/assets/images/products/product-8.jpg",
    base_regular_price: 129,
    base_current_price: 99,
    base_specification:
      "<ul><li>7-in-1 functionality</li><li>6 Quart capacity</li><li>Stainless steel inner pot</li></ul>",
    base_waranty: "1 Year Manufacturer Warranty",
  },
  {
    id: 9,
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    category_name: "Electronics",
    image: "/assets/images/products/product-9.jpg",
    base_regular_price: 399,
    base_current_price: 349,
    base_specification:
      "<ul><li>Industry-leading noise canceling</li><li>30-hour battery life</li><li>Bluetooth 5.2</li></ul>",
    base_waranty: "1 Year Official Warranty",
  },
  {
    id: 10,
    title: "Fitbit Charge 6 Fitness & Health Tracker",
    category_name: "Health & Wellness",
    image: "/assets/images/products/product-10.jpg",
    base_regular_price: 179,
    base_current_price: 149,
    base_specification:
      "<ul><li>Heart rate monitoring</li><li>Sleep tracking</li><li>Water resistant</li></ul>",
    base_waranty: "1 Year Warranty",
  },
  {
    id: 11,
    title: "Baby Stroller Foldable Lightweight Travel System",
    category_name: "Baby & Kids",
    image: "/assets/images/products/product-11.jpg",
    base_regular_price: 249,
    base_current_price: 199,
    base_specification:
      "<ul><li>Lightweight frame</li><li>Adjustable seat</li><li>Safety harness</li></ul>",
    base_waranty: "6 Months Warranty",
  },
  {
    id: 12,
    title: "Gaming Mechanical RGB Keyboard - Blue Switch",
    category_name: "Electronics",
    image: "/assets/images/products/product-12.jpg",
    base_regular_price: 109,
    base_current_price: 89,
    base_specification:
      "<ul><li>Blue mechanical switches</li><li>RGB backlit</li><li>Anti-ghosting keys</li></ul>",
    base_waranty: "1 Year Warranty",
  },
  {
    id: 13,
    title: "Men's Stainless Steel Analog Watch - Silver",
    category_name: "Watches & Accessories",
    image: "/assets/images/products/product-13.jpg",
    base_regular_price: 99,
    base_current_price: 79,
    base_specification:
      "<ul><li>Quartz movement</li><li>Stainless steel strap</li><li>Water resistant</li></ul>",
    base_waranty: "1 Year Warranty",
  },
  {
    id: 14,
    title: "Organic Basmati Rice 5kg Premium Quality",
    category_name: "Groceries & Daily Needs",
    image: "/assets/images/products/product-14.jpg",
    base_regular_price: 22,
    base_current_price: 18,
    base_specification:
      "<ul><li>Premium long grain</li><li>100% organic</li><li>5kg pack</li></ul>",
    base_waranty: "No Warranty",
  },
  {
    id: 15,
    title: "The Psychology of Money - Hardcover Edition",
    category_name: "Books & Media",
    image: "/assets/images/products/product-15.jpg",
    base_regular_price: 25,
    base_current_price: 20,
    base_specification:
      "<ul><li>Hardcover edition</li><li>256 pages</li><li>Author: Morgan Housel</li></ul>",
    base_waranty: "No Warranty",
  },
];

/* -------------------------
   ✅ Dummy Product Infos / Variants (optional)
   You can extend later, or keep empty.
-------------------------- */
const DUMMY_PRODUCT_INFOS_BY_PRODUCT_ID = {
  1: [
    {
      id: 101,
      product_id: 1,
      varient_value: "256GB",
      image: "/assets/images/products/product-1.webp",
      current_price_override: 1199,
      regular_price_override: 1299,
      specification_override: "",
      waranty_override: "",
      stock_count: 12,
    },
    {
      id: 102,
      product_id: 1,
      varient_value: "512GB",
      image: "/assets/images/products/product-1.webp", // keep same image if you want
      current_price_override: 1299,
      regular_price_override: 1399,
      specification_override: "",
      waranty_override: "",
      stock_count: 6,
    },
  ],
};

/* -------------------------
   ✅ LocalStorage cart/wishlist (dummy mode)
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
const writeLS = (key, items) => localStorage.setItem(key, JSON.stringify(items));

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

  if (idx >= 0) items[idx].quantity = Number(items[idx].quantity ?? 1) + quantity;
  else items.push({ product_id, product_info_id, quantity });

  writeLS(CART_KEY, items);
  window.dispatchEvent(new Event("cart_updated"));
};

/* -------------------------
   Image URL helper (API + local assets)
-------------------------- */
const toImageUrl = (value) => {
  if (!value) return null;
  const s = String(value).trim();

  // ✅ local assets remain as-is
  if (s.startsWith("/assets/")) return s;

  // ✅ full urls
  if (s.startsWith("http://") || s.startsWith("https://")) return s;

  // ✅ laravel storage
  if (s.startsWith("/storage/")) return `${API_BASE}${s}`;
  if (s.startsWith("storage/")) return `${API_BASE}/${s}`;

  const clean = s.replace(/^\/+/, "").replace(/^storage\//, "");
  return `${API_BASE}/storage/${clean}`;
};

// Thumbnail slider arrows
const ThumbArrow = ({ onClick, direction }) => (
  <button
    type="button"
    onClick={onClick}
    className={`pd-thumbArrow pd-thumbArrow--${direction}`}
    aria-label={direction === "left" ? "Previous" : "Next"}
  >
    <i className={`ph ph-caret-${direction === "left" ? "left" : "right"}`} />
  </button>
);

const clampQty = (n, stockCount) => {
  const num = Number(n);
  let q = Number.isFinite(num) && num > 0 ? Math.floor(num) : 1;

  if (stockCount != null) {
    const s = Number(stockCount);
    if (Number.isFinite(s) && s > 0) q = Math.min(q, s);
  }
  return q;
};

/* Sticky (NO SIZE JUMP) */
const useStickyConstrained = ({ containerRef, stickyRef, measureRef, topOffset = 16 }) => {
  useEffect(() => {
    let rafId = null;

    const clear = (sticky) => {
      sticky.style.position = "";
      sticky.style.top = "";
      sticky.style.bottom = "";
      sticky.style.left = "";
      sticky.style.width = "";
    };

    const update = () => {
      const container = containerRef.current;
      const sticky = stickyRef.current;
      const measureEl = measureRef?.current;

      if (!container || !sticky || !measureEl) return;

      if (window.innerWidth < 992) {
        clear(sticky);
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const stickyHeight = sticky.offsetHeight;

      const containerTop = containerRect.top;
      const containerBottom = containerRect.bottom;

      const measureRect = measureEl.getBoundingClientRect();
      const left = measureRect.left;
      const width = measureRect.width;

      if (containerTop > topOffset) {
        sticky.style.position = "relative";
        sticky.style.top = "auto";
        sticky.style.bottom = "auto";
        sticky.style.left = "";
        sticky.style.width = "";
      } else if (containerBottom - topOffset >= stickyHeight) {
        sticky.style.position = "fixed";
        sticky.style.top = `${topOffset}px`;
        sticky.style.bottom = "auto";
        sticky.style.left = `${left}px`;
        sticky.style.width = `${width}px`;
      } else {
        sticky.style.position = "absolute";
        sticky.style.top = "auto";
        sticky.style.bottom = "0";
        sticky.style.left = "";
        sticky.style.width = "";
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [containerRef, stickyRef, measureRef, topOffset]);
};

const ProductDetailsOne = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const productId = id;

  // Sticky refs
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const leftColRef = useRef(null);

  useStickyConstrained({
    containerRef,
    stickyRef,
    measureRef: leftColRef,
    topOffset: 80,
  });

  // COUNTDOWN
  const [timeLeft, setTimeLeft] = useState(getCountdown());
  useEffect(() => {
    const interval = setInterval(() => setTimeLeft(getCountdown()), 1000);
    return () => clearInterval(interval);
  }, []);

  // LOADING / ERROR / DATA
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [product, setProduct] = useState(null);
  const [productInfos, setProductInfos] = useState([]);

  /* ✅ LOAD: API first, fallback to Dummy */
  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!productId) throw new Error("Product ID missing in URL");

        // 1) Try API
        try {
          const p = await ProductServices.getProductById(productId);
          const infos = await ProductInfoServices.getByProductId(productId);

          if (!mounted) return;

          // If API returned something valid
          if (p && p.id) {
            setProduct(p);
            setProductInfos(Array.isArray(infos) ? infos : []);
            return;
          }
        } catch (apiErr) {
          // ignore -> fallback to dummy
        }

        // 2) Dummy fallback
        const dummy = DUMMY_PRODUCTS.find((x) => String(x.id) === String(productId)) || null;
        const dummyInfos = DUMMY_PRODUCT_INFOS_BY_PRODUCT_ID[String(productId)] || [];

        if (!mounted) return;

        if (!dummy) {
          setError("Product not found");
          setProduct(null);
          setProductInfos([]);
        } else {
          setProduct(dummy);
          setProductInfos(Array.isArray(dummyInfos) ? dummyInfos : []);
        }
      } catch (e) {
        if (!mounted) return;
        setError(e?.message || "Failed to load product");
        setProduct(null);
        setProductInfos([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    run();
    return () => {
      mounted = false;
    };
  }, [productId]);

  // VARIANT SELECTION
  const [selectedInfoId, setSelectedInfoId] = useState(null);
  useEffect(() => setSelectedInfoId(null), [productId]);

  const selectedInfo = useMemo(() => {
    if (!selectedInfoId) return null;
    return productInfos.find((x) => String(x?.id) === String(selectedInfoId)) || null;
  }, [productInfos, selectedInfoId]);

  // Build images (Main + variant images)
  const productImages = useMemo(() => {
    const arr = [];
    const main = toImageUrl(product?.image);
    if (main) arr.push({ url: main, infoId: null });

    for (const info of productInfos) {
      const u = toImageUrl(info?.image);
      if (u) arr.push({ url: u, infoId: info?.id ?? null });
    }

    const seen = new Set();
    return arr.filter((x) => x?.url && !seen.has(x.url) && seen.add(x.url));
  }, [product?.image, productInfos]);

  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    const vImg = toImageUrl(selectedInfo?.image);
    if (vImg) {
      setMainImage(vImg);
      return;
    }
    setMainImage(productImages[0]?.url || null);
  }, [productImages, selectedInfo?.image]);

  // Slider settings
  const settingsThumbs = useMemo(
    () => ({
      dots: false,
      infinite: productImages.length > 4,
      speed: 500,
      slidesToShow: Math.min(4, productImages.length || 1),
      slidesToScroll: 1,
      focusOnSelect: true,
      arrows: true,
      prevArrow: <ThumbArrow direction="left" />,
      nextArrow: <ThumbArrow direction="right" />,
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: Math.min(4, productImages.length || 1) } },
        { breakpoint: 768, settings: { slidesToShow: Math.min(3, productImages.length || 1) } },
        { breakpoint: 576, settings: { slidesToShow: Math.min(3, productImages.length || 1) } },
        { breakpoint: 424, settings: { slidesToShow: Math.min(2, productImages.length || 1) } },
      ],
    }),
    [productImages.length]
  );

  // Effective data (base + override)
  const title = product?.title || "Product";
  const category = product?.category_name || "Category";

  const effectiveSpecification = useMemo(() => {
    const override = selectedInfo?.specification_override;
    if (override != null && String(override).trim() !== "") return override;
    return product?.base_specification || "";
  }, [product?.base_specification, selectedInfo?.specification_override]);

  const effectiveWarranty = useMemo(() => {
    const override = selectedInfo?.waranty_override;
    if (override != null && String(override).trim() !== "") return override;
    return product?.base_waranty || "";
  }, [product?.base_waranty, selectedInfo?.waranty_override]);

  const effectiveCurrentPrice = useMemo(() => {
    const ov = selectedInfo?.current_price_override;
    if (ov != null && ov !== "") return Number(ov);
    return product?.base_current_price != null ? Number(product.base_current_price) : 0;
  }, [product?.base_current_price, selectedInfo?.current_price_override]);

  const effectiveRegularPrice = useMemo(() => {
    const ov = selectedInfo?.regular_price_override;
    if (ov != null && ov !== "") return Number(ov);
    return product?.base_regular_price != null ? Number(product.base_regular_price) : null;
  }, [product?.base_regular_price, selectedInfo?.regular_price_override]);

  const stockCount = useMemo(() => {
    const s = selectedInfo?.stock_count;
    if (s == null) return null;
    const n = Number(s);
    return Number.isFinite(n) ? n : null;
  }, [selectedInfo?.stock_count]);

  // QUANTITY
  const [quantity, setQuantity] = useState(1);
  useEffect(() => setQuantity(1), [productId, selectedInfoId]);
  const onQtyChange = (nextQty) => setQuantity(clampQty(nextQty, stockCount));

  // PRICE DISPLAY
  const unitNewPriceText = useMemo(() => `$${Number(effectiveCurrentPrice || 0).toFixed(2)}`, [effectiveCurrentPrice]);

  const totalNewPriceText = useMemo(() => {
    const total = Number(effectiveCurrentPrice || 0) * Number(quantity || 1);
    return `$${total.toFixed(2)}`;
  }, [effectiveCurrentPrice, quantity]);

  const totalOldPriceText = useMemo(() => {
    if (effectiveRegularPrice == null) return null;
    const total = Number(effectiveRegularPrice) * Number(quantity || 1);
    return `$${total.toFixed(2)}`;
  }, [effectiveRegularPrice, quantity]);

  /* -------------------------
     ✅ ADD TO CART (API if logged in, else localStorage)
  -------------------------- */
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!productId) return;

    const token = getCustomerToken();

    // Dummy mode
    if (!token) {
      setAdding(true);
      try {
        lsAddToCart(Number(productId), selectedInfo?.id ?? null, Number(quantity || 1));
      } finally {
        setAdding(false);
      }
      return;
    }

    // API mode
    try {
      setAdding(true);

      await CartServices.add({
        product_id: Number(productId),
        product_info_id: selectedInfo?.id ?? null,
        quantity: Number(quantity || 1),
      });

      window.dispatchEvent(new Event("cart_updated"));
    } catch (err) {
      console.error("Add to cart failed:", err);
      const status = err?.response?.status;
      if (status === 401 || status === 403) {
        navigate("/login", { state: { from: `/product-details/${productId}` } });
      }
    } finally {
      setAdding(false);
    }
  };

  /* -------------------------
     ✅ WISHLIST (API if logged in, else localStorage)
  -------------------------- */
  const [wishActive, setWishActive] = useState(false);
  const [togglingWish, setTogglingWish] = useState(false);

  const loadWishState = async () => {
    if (!productId) return;

    const token = getCustomerToken();

    // Dummy mode
    if (!token) {
      setWishActive(lsHasWish(Number(productId), selectedInfo?.id ?? null));
      return;
    }

    // API mode
    try {
      const items = await WishlistServices.getWishlist();

      const exists = (items || []).some((w) => {
        const sameProduct = String(w?.product_id ?? w?.product?.id ?? "") === String(productId);

        const wInfoId = w?.product_info_id ?? w?.productInfo?.id ?? null;
        const sameVariant =
          (selectedInfo?.id == null && (wInfoId == null || wInfoId === "")) ||
          String(wInfoId ?? "") === String(selectedInfo?.id ?? "");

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
  }, [productId, selectedInfoId]);

  const toggleWishlist = async () => {
    if (!productId) return;

    const token = getCustomerToken();

    // Dummy mode
    if (!token) {
      setTogglingWish(true);
      try {
        const res = lsToggleWish(Number(productId), selectedInfo?.id ?? null);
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
        product_id: Number(productId),
        product_info_id: selectedInfo?.id ?? null,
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
        navigate("/login", { state: { from: `/product-details/${productId}` } });
      }
    } finally {
      setTogglingWish(false);
    }
  };

  const Stars = ({ count = 5 }) => (
    <div className="pd-stars">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="pd-star">
          ★
        </span>
      ))}
    </div>
  );

  // RENDER STATES
  if (loading) {
    return (
      <section className="pd-wrap">
        <div className="pd-container">
          <div className="pd-loading">Loading product...</div>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="pd-wrap">
        <div className="pd-container">
          <div className="pd-error">
            <div className="pd-error-text">{error || "Product not found"}</div>
            <Link to="/shop" className="pd-btn pd-btn-primary">
              Back to Shop
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="pd-container">
      <div className="pd-grid" ref={containerRef} style={{ position: "relative" }}>
        {/* LEFT COLUMN */}
        <div className="pd-main" ref={leftColRef}>
          <div ref={stickyRef} className="pd-imagePanel">
            <div className="pd-imgBox">
              <div className="pd-mainImg">
                <img src={mainImage || "/assets/images/thumbs/product-details-thumb1.png"} alt={title} />
              </div>

              {!!productImages.length && (
                <div className="pd-thumbWrap pd-thumbSlider">
                  <Slider {...settingsThumbs}>
                    {productImages.map((imgObj, index) => (
                      <div key={`${imgObj.url}-${index}`} className="pd-slidePad">
                        <div
                          className={`pd-thumbCard ${mainImage === imgObj.url ? "active" : ""}`}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            setMainImage(imgObj.url);
                            if (imgObj.infoId) setSelectedInfoId(imgObj.infoId);
                            else setSelectedInfoId(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              setMainImage(imgObj.url);
                              if (imgObj.infoId) setSelectedInfoId(imgObj.infoId);
                              else setSelectedInfoId(null);
                            }
                          }}
                        >
                          <img src={imgObj.url} alt={`Thumbnail ${index}`} />
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* MIDDLE COLUMN */}
        <div className="pd-content">
          <h5 className="pd-title">{title}</h5>

          {/* ✅ Short note */}
          <p
            className="pd-note"
            style={{
              marginTop: 6,
              marginBottom: 12,
              fontSize: 13,
              color: "#6B7280",
            }}
          >
            Payments will be available soon.
          </p>

          <div className="pd-metaRow">
            <Stars count={5} />
            <span>4.7 Star Rating</span>
            <span>|</span>
            <span>
              <strong>Category:</strong> {category}
            </span>
          </div>

          <div className="pd-sep" />
          ...
        </div>

        {/* RIGHT COLUMN */}
        <div className="pd-right">{/* keep your sidebar */}</div>
      </div>

      <div style={{ paddingTop: 50 }}>{/* keep your tabs */}</div>
    </div>
  );
};

export default ProductDetailsOne;