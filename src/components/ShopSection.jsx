// src/components/ShopSection.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";

/* -------------------------------
   Helpers
--------------------------------- */
const money = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  if (Number.isNaN(n)) return String(value);
  return `$${n.toFixed(2)}`;
};

const calcDiscountPercent = (regular, current) => {
  const r = Number(regular);
  const c = Number(current);
  if (!r || Number.isNaN(r) || Number.isNaN(c) || r <= 0) return null;
  if (c >= r) return null;
  return Math.round(((r - c) / r) * 100);
};

/* -------------------------------
   Pagination Item
--------------------------------- */
const PaginationItem = ({
  page,
  isActive = false,
  isArrow = false,
  icon = null,
  onClick,
}) => {
  return (
    <li className={`page-item ${isActive ? "active" : ""}`}>
      <button
        type="button"
        className="page-link h-64 w-64 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
        onClick={onClick}
        style={{ background: "transparent" }}
      >
        {isArrow ? <i className={`ph-bold ${icon}`} /> : page}
      </button>
    </li>
  );
};

/* -------------------------------
   ✅ Dummy Categories (15)
--------------------------------- */
const DUMMY_CATEGORIES = [
  { id: 1, name: "Beauty & Personal Care" },
  { id: 2, name: "Home & Living" },
  { id: 3, name: "Fashion" },
  { id: 4, name: "Electronics" },
  { id: 5, name: "Groceries & Daily Needs" },
  { id: 6, name: "Health & Wellness" },
  { id: 7, name: "Baby & Kids" },
  { id: 8, name: "Sports & Outdoors" },
  { id: 9, name: "Automotive Accessories" },
  { id: 10, name: "Office & Stationery" },
  { id: 11, name: "Furniture" },
  { id: 12, name: "Kitchen Appliances" },
  { id: 13, name: "Mobile Accessories" },
  { id: 14, name: "Watches & Accessories" },
  { id: 15, name: "Books & Media" },
];

/* category name -> id map */
const CATEGORY_ID_BY_NAME = DUMMY_CATEGORIES.reduce((acc, c) => {
  acc[c.name] = c.id;
  return acc;
}, {});

/* -------------------------------
   ✅ Dummy Products (yours)
   Added category_id from name mapping
--------------------------------- */
const DUMMY_PRODUCTS_RAW = [
  {
    id: 1,
    title: "Apple iPhone 15 Pro Max (256GB) - Natural Titanium",
    category_name: "Electronics",
    image: "/assets/images/products/product-1.webp",
    base_regular_price: 1299,
    base_current_price: 1199,
  },
  {
    id: 2,
    title: 'Samsung 55" 4K Ultra HD Smart LED TV',
    category_name: "Electronics",
    image: "/assets/images/products/product-2.png",
    base_regular_price: 799,
    base_current_price: 699,
  },
  {
    id: 3,
    title: "Nike Air Zoom Pegasus 40 Running Shoes - Men",
    category_name: "Fashion",
    image: "/assets/images/products/product-3.jpg",
    base_regular_price: 150,
    base_current_price: 120,
  },
  {
    id: 4,
    title: "Wooden Modern Study Desk with Drawer",
    category_name: "Home & Living",
    image: "/assets/images/products/product-4.jpg",
    base_regular_price: 299,
    base_current_price: 249,
  },
  {
    id: 5,
    title: "L'Oreal Paris Revitalift Hyaluronic Acid Serum",
    category_name: "Beauty & Personal Care",
    image: "/assets/images/products/product-5.jpg",
    base_regular_price: 30,
    base_current_price: 24,
  },
  {
    id: 6,
    title: "HP Pavilion 15 Ryzen 7 Laptop (16GB/512GB SSD)",
    category_name: "Electronics",
    image: "/assets/images/products/product-6.jpg",
    base_regular_price: 999,
    base_current_price: 899,
  },
  {
    id: 7,
    title: "Adidas Essentials Logo Hoodie - Black",
    category_name: "Fashion",
    image: "/assets/images/products/product-7.jpg",
    base_regular_price: 75,
    base_current_price: 60,
  },
  {
    id: 8,
    title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    category_name: "Kitchen Appliances",
    image: "/assets/images/products/product-8.jpg",
    base_regular_price: 129,
    base_current_price: 99,
  },
  {
    id: 9,
    title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    category_name: "Electronics",
    image: "/assets/images/products/product-9.jpg",
    base_regular_price: 399,
    base_current_price: 349,
  },
  {
    id: 10,
    title: "Fitbit Charge 6 Fitness & Health Tracker",
    category_name: "Health & Wellness",
    image: "/assets/images/products/product-10.jpg",
    base_regular_price: 179,
    base_current_price: 149,
  },
  {
    id: 11,
    title: "Baby Stroller Foldable Lightweight Travel System",
    category_name: "Baby & Kids",
    image: "/assets/images/products/product-11.jpg",
    base_regular_price: 249,
    base_current_price: 199,
  },
  {
    id: 12,
    title: "Gaming Mechanical RGB Keyboard - Blue Switch",
    category_name: "Electronics",
    image: "/assets/images/products/product-12.jpg",
    base_regular_price: 109,
    base_current_price: 89,
  },
  {
    id: 13,
    title: "Men's Stainless Steel Analog Watch - Silver",
    category_name: "Watches & Accessories",
    image: "/assets/images/products/product-13.jpg",
    base_regular_price: 99,
    base_current_price: 79,
  },
  {
    id: 14,
    title: "Organic Basmati Rice 5kg Premium Quality",
    category_name: "Groceries & Daily Needs",
    image: "/assets/images/products/product-14.jpg",
    base_regular_price: 22,
    base_current_price: 18,
  },
  {
    id: 15,
    title: "The Psychology of Money - Hardcover Edition",
    category_name: "Books & Media",
    image: "/assets/images/products/product-15.jpg",
    base_regular_price: 25,
    base_current_price: 20,
  },
];

const ShopSection = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const shopTopRef = useRef(null);

  const scrollToTop = () => {
    const el = shopTopRef.current;
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // UI
  const [grid, setGrid] = useState(false);
  const [activeSidebar, setActiveSidebar] = useState(false);

  // Dummy data (no fetching)
  const [categories] = useState(DUMMY_CATEGORIES);
  const [productsRaw] = useState(DUMMY_PRODUCTS_RAW);

  // Sort
  const [priceSort, setPriceSort] = useState(""); // "" | "low" | "high"

  // Pagination
  const [page, setPage] = useState(1);
  const PER_PAGE = 12;

  // ✅ HeaderOne will send /shop?cat=<id>
  const selectedCategoryId = useMemo(() => {
    const v = searchParams.get("cat");
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : null;
  }, [searchParams]);

  const isMobile = () => window.innerWidth < 992;

  const openSidebar = () => setActiveSidebar(true);
  const closeSidebar = () => setActiveSidebar(false);
  const toggleSidebar = () => setActiveSidebar((s) => !s);

  // ✅ body scroll lock (mobile)
  useEffect(() => {
    if (!isMobile()) return;
    document.body.style.overflow = activeSidebar ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeSidebar]);

  /* -------------------------------
     Build ProductCard-ready data
  --------------------------------- */
  const products = useMemo(() => {
    return (productsRaw || []).map((p) => {
      const regular = p?.base_regular_price;
      const current = p?.base_current_price;
      const discountPercent = calcDiscountPercent(regular, current);

      const categoryName = p?.category_name || "Category";
      const categoryId = CATEGORY_ID_BY_NAME[categoryName] || 0;

      return {
        imageSrc: p?.image, // ✅ local path 그대로
        title: p?.title || "Untitled Product",
        category: categoryName,
        oldPrice: money(regular),
        newPrice: money(current),

        discount: discountPercent ? `${discountPercent}% OFF` : null,
        badgeText: null,
        badgeType: null,

        inStock: true,

        id: p?.id,
        category_id: categoryId,
        price_number: Number(current ?? 0),
      };
    });
  }, [productsRaw]);

  /* -------------------------------
     ✅ Category counts
  --------------------------------- */
  const categoryCounts = useMemo(() => {
    const map = {};
    for (const p of products) {
      const cid = Number(p.category_id || 0);
      if (!cid) continue;
      map[cid] = (map[cid] || 0) + 1;
    }
    return map;
  }, [products]);

  /* -------------------------------
     ✅ Filter + Sorting
  --------------------------------- */
  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      if (!selectedCategoryId) return true;
      return Number(p.category_id) === Number(selectedCategoryId);
    });

    if (priceSort === "low")
      return [...list].sort((a, b) => (a.price_number || 0) - (b.price_number || 0));
    if (priceSort === "high")
      return [...list].sort((a, b) => (b.price_number || 0) - (a.price_number || 0));

    return list;
  }, [products, selectedCategoryId, priceSort]);

  /* -------------------------------
     Pagination
  --------------------------------- */
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PER_PAGE;
    return filteredProducts.slice(start, start + PER_PAGE);
  }, [filteredProducts, currentPage]);

  useEffect(() => {
    setPage(1);
  }, [selectedCategoryId, priceSort]);

  const paginationPages = useMemo(() => {
    const maxButtons = 7;
    const pages = [];

    if (totalPages <= maxButtons) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    const half = Math.floor(maxButtons / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + maxButtons - 1);
    start = Math.max(1, end - maxButtons + 1);

    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [totalPages, currentPage]);

  // ✅ clear/select category
  const clearCategory = () => {
    searchParams.delete("cat");
    setSearchParams(searchParams, { replace: true });
    if (isMobile()) closeSidebar();
  };

  const onCategoryClick = (catId) => {
    setSearchParams({ cat: String(catId) }, { replace: true });
    if (isMobile()) closeSidebar();
  };

  // ✅ Dummy banner
  const bannerSrc = "/assets/images/thumbs/advertise/img-1.png";

  return (
    <section className="shop py-80">
      <div ref={shopTopRef} />

      {/* ✅ Internal CSS (mobile fixes only) */}
      <style>{`
        .shop .side-overlay{ z-index: 9998 !important; }
        .shop .shop-sidebar{ z-index: 9999 !important; }

        .shop .shopFilterBtnFix{
          display: none !important;
          align-items: center !important;
          justify-content: center !important;
          height: 40px !important;
          padding: 0 14px !important;
          white-space: nowrap !important;
          position: relative !important;
          z-index: 10 !important;
          visibility: visible !important;
          opacity: 1 !important;
        }

        @media (max-width: 991.98px){
          .shop .shopFilterBtnFix{ display: inline-flex !important; }
          .shop .flex-between,
          .shop .position-relative{ overflow: visible !important; }
        }

        @media (max-width: 575.98px) {
          .shop { padding-top: 40px !important; padding-bottom: 40px !important; }
          .shop .text-md { font-size: 12px !important; }
          .shop .text-sm { font-size: 12px !important; }

          .shop .shop-sort-select {
            min-width: 150px !important;
            height: 40px !important;
            font-size: 12px !important;
            padding: 6px 10px !important;
          }

          .shop .pagination .page-link {
            width: 44px !important;
            height: 44px !important;
            font-size: 12px !important;
            border-radius: 10px !important;
            white-space: nowrap !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            line-height: 1 !important;
            padding: 0 !important;
          }
        }

        @media (max-width: 400px) {
          .shop .shop-sort-select { min-width: 140px !important; }
          .shop .pagination .page-link { width: 40px !important; height: 40px !important; }
        }
      `}</style>

      {/* overlay */}
      <div className={`side-overlay ${activeSidebar ? "show" : ""}`} onClick={closeSidebar} />

      <div className="container container-lg">
        <div className="row">
          {/* Sidebar */}
          <div className="col-lg-3">
            <div className={`shop-sidebar ${activeSidebar ? "active" : ""}`}>
              <button
                onClick={closeSidebar}
                type="button"
                className="shop-sidebar__close d-lg-none d-flex w-32 h-32 flex-center border border-gray-100 rounded-circle hover-bg-main-600 position-absolute inset-inline-end-0 me-10 mt-8 hover-text-white hover-border-main-600"
              >
                <i className="ph ph-x" />
              </button>

              <div className="shop-sidebar__box border border-gray-100 rounded-8 p-32 mb-32">
                <h6 className="text-xl border-bottom border-gray-100 pb-24 mb-24">
                  Product Category
                </h6>

                <ul className="max-h-540 overflow-y-auto scroll-sm">
                  <li className="mb-24">
                    <Link
                      to="#"
                      onClick={(e) => {
                        e.preventDefault();
                        clearCategory();
                      }}
                      className={`text-gray-900 hover-text-main-600 ${
                        !selectedCategoryId ? "text-main-600 fw-semibold" : ""
                      }`}
                    >
                      All ({products.length})
                    </Link>
                  </li>

                  {categories.map((cat, index) => {
                    const isLast = index === categories.length - 1;
                    const count = categoryCounts[cat.id] || 0;
                    const active = selectedCategoryId === Number(cat.id);

                    return (
                      <li key={cat.id} className={isLast ? "mb-0" : "mb-24"}>
                        <Link
                          to="#"
                          onClick={(e) => {
                            e.preventDefault();
                            onCategoryClick(cat.id);
                          }}
                          className={`text-gray-900 hover-text-main-600 ${
                            active ? "text-main-600 fw-semibold" : ""
                          }`}
                        >
                          {cat.name} ({count})
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* ✅ Dummy Shop Page Banner */}
              <div className="shop-sidebar__box rounded-8">
                <img
                  src={bannerSrc}
                  alt="Shop Banner"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="col-lg-9">
            {/* Top */}
            <div className="flex-between gap-16 flex-wrap mb-40">
              <span className="text-gray-900">
                Showing{" "}
                {filteredProducts.length === 0
                  ? "0"
                  : `${(currentPage - 1) * PER_PAGE + 1}-${Math.min(
                      currentPage * PER_PAGE,
                      filteredProducts.length
                    )}`}{" "}
                of {filteredProducts.length} results
              </span>

              <div className="position-relative flex-align gap-16 flex-wrap">
                <div className="list-grid-btns flex-align gap-16">
                  <button
                    onClick={() => setGrid(true)}
                    type="button"
                    className={`w-44 h-44 flex-center border rounded-6 text-2xl list-btn border-gray-100 ${
                      grid === true ? "border-main-600 text-white bg-main-600" : ""
                    }`}
                  >
                    <i className="ph-bold ph-list-dashes" />
                  </button>

                  <button
                    onClick={() => setGrid(false)}
                    type="button"
                    className={`w-44 h-44 flex-center border rounded-6 text-2xl grid-btn border-gray-100 ${
                      grid === false ? "border-main-600 text-white bg-main-600" : ""
                    }`}
                  >
                    <i className="ph ph-squares-four" />
                  </button>
                </div>

                <div className="flex-align gap-8">
                  <span className="text-gray-900 text-sm fw-medium">Sort by:</span>
                  <select
                    className="form-select h-40 shop-sort-select"
                    value={priceSort}
                    onChange={(e) => setPriceSort(e.target.value)}
                    style={{ minWidth: 200 }}
                  >
                    <option value="">Default</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                  </select>

                  {/* ✅ Filters button (mobile/tablet only via CSS) */}
                  <button
                    type="button"
                    className="btn btn-secondary shopFilterBtnFix"
                    onClick={toggleSidebar}
                  >
                    Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className={`list-grid-wrapper ${grid ? "list-view" : ""}`}>
              <div className="row gy-4 g-12">
                {paginatedProducts.length ? (
                  paginatedProducts.map((product, index) => (
                    <ProductCard key={product.id || index} {...product} />
                  ))
                ) : (
                  <div className="col-12">
                    <div className="border border-gray-100 rounded-8 p-24 text-gray-700">
                      No products found for the selected filters.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Pagination */}
            {filteredProducts.length > 0 && totalPages > 1 && (
              <ul className="pagination flex-center flex-wrap gap-16 mt-40">
                <PaginationItem
                  page="arrow-left"
                  isArrow
                  icon="ph-arrow-left"
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    scrollToTop();
                  }}
                />

                {paginationPages.map((p) => (
                  <PaginationItem
                    key={p}
                    page={String(p).padStart(2, "0")}
                    isActive={p === currentPage}
                    onClick={() => {
                      setPage(p);
                      scrollToTop();
                    }}
                  />
                ))}

                <PaginationItem
                  page="arrow-right"
                  isArrow
                  icon="ph-arrow-right"
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    scrollToTop();
                  }}
                />
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopSection;