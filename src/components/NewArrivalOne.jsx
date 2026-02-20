import React, { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import ProductCard from "./ProductCard";

/* -------------------------
   DUMMY PRODUCTS (from you)
-------------------------- */
const products = [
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

/* -------------------------
   Reusable Arrows
-------------------------- */
const SampleNextArrow = memo(({ className, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
    aria-label="Next"
  >
    <i className="ph ph-caret-right" />
  </button>
));

const SamplePrevArrow = memo(({ className, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`${className} slick-prev slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
    aria-label="Previous"
  >
    <i className="ph ph-caret-left" />
  </button>
));

/* -------------------------
   Discount helpers
-------------------------- */
const getDiscountPercent = (regular, current) => {
  const reg = Number(regular);
  const cur = Number(current);
  if (!isFinite(reg) || !isFinite(cur) || reg <= 0 || cur <= 0 || cur >= reg) return null;
  const percent = Math.round(((reg - cur) / reg) * 100);
  return percent > 0 ? percent : null;
};
const discountLabel = (percent) => (percent ? `${percent}% OFF` : null);

const NewArrivalOne = () => {
  const settings = useMemo(
    () => ({
      dots: false,
      arrows: true,
      infinite: true,
      speed: 800,
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      nextArrow: <SampleNextArrow />,
      prevArrow: <SamplePrevArrow />,
      responsive: [
        { breakpoint: 1599, settings: { slidesToShow: 6 } },
        { breakpoint: 1399, settings: { slidesToShow: 4 } },
        { breakpoint: 992, settings: { slidesToShow: 3 } },
        { breakpoint: 575, settings: { slidesToShow: 2 } },
        { breakpoint: 424, settings: { slidesToShow: 1 } },
      ],
    }),
    []
  );

  // ✅ Use "some data" from your list: first 12 items
  const shuffleArray = (array) => {
  const arr = [...array]; // clone (do not mutate original)
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const sliderCards = useMemo(() => {
  // ✅ Shuffle full list
  const shuffled = shuffleArray(products);

  // ✅ Take first 12 after shuffle
  const selected = shuffled.slice(0, 12);

  return selected.map((p) => {
    const percent = getDiscountPercent(
      p.base_regular_price,
      p.base_current_price
    );

    return {
      id: p.id,
      imageSrc: p.image, // 🔥 SAME IMAGE URL (unchanged)
      title: p.title,
      category: p.category_name || "Uncategorized",
      oldPrice: p.base_regular_price
        ? `$${Number(p.base_regular_price).toFixed(2)}`
        : "$0.00",
      newPrice: p.base_current_price
        ? `$${Number(p.base_current_price).toFixed(2)}`
        : "$0.00",
      discount: discountLabel(percent),
      inStock: true,
    };
  });
}, []);

  return (
    <section className="new-arrival pb-80 pt-80">
      <div className="container container-lg">
        <div className="section-heading">
          <div className="flex-between flex-wrap gap-8">
            <h5 className="mb-0">New Arrivals</h5>
            <div className="flex-align mr-point gap-16">
              <Link
                to="/shop"
                className="text-sm fw-medium text-gray-700 hover-text-main-600 hover-text-decoration-underline"
              >
                View All Deals
              </Link>
            </div>
          </div>
        </div>

        {sliderCards.length === 0 ? (
          <div className="text-center py-5">
            <p className="text-muted mb-0">No products found</p>
          </div>
        ) : (
          <div className="new-arrival__slider arrow-style-two">
            <Slider {...settings}>
              {sliderCards.map((card) => (
                <div key={card.id} className="px-8">
                  {/* ✅ noGrid=true so it doesn't apply bootstrap columns */}
                  <ProductCard {...card} noGrid />
                </div>
              ))}
            </Slider>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewArrivalOne;