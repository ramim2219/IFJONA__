// ProductListOne.jsx
import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const ProductListOne = () => {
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

  const getDiscountPercent = (regular, current) => {
    const reg = Number(regular);
    const cur = Number(current);
    if (!isFinite(reg) || !isFinite(cur) || reg <= 0 || cur <= 0 || cur >= reg) return null;
    const percent = Math.round(((reg - cur) / reg) * 100);
    return percent > 0 ? percent : null;
  };

  const discountLabel = (percent) => (percent ? `${percent}% OFF` : null);

  // ✅ Top 6 highest discounted products (from whole list)
  const cards = useMemo(() => {
    const enriched = products
      .map((p) => {
        const percent = getDiscountPercent(p.base_regular_price, p.base_current_price) ?? 0;
        return { p, percent };
      })
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 6)
      .map(({ p, percent }) => ({
        id: p.id,
        imageSrc: p.image,
        title: p.title,
        category: p.category_name || "Uncategorized",
        oldPrice: p.base_regular_price ? `$${Number(p.base_regular_price).toFixed(2)}` : "$0.00",
        newPrice: p.base_current_price ? `$${Number(p.base_current_price).toFixed(2)}` : "$0.00",
        discount: discountLabel(percent),
        inStock: true,
      }));

    return enriched;
  }, []);

  return (
    <section className="product-list pt-80">
      <div className="container container-lg">
        <div className="section-heading mb-40">
          <div className="flex-between flex-wrap gap-8">
            <div>
              <h3 className="text-heading mb-8">Featured Products</h3>
              <p className="text-gray-600">Highest discounted picks from our store</p>
            </div>

            <Link
              to="/shop"
              className="btn btn-outline-main d-inline-flex align-items-center rounded-pill gap-8"
            >
              View All Products
              <span className="icon text-xl d-flex">
                <i className="ph ph-arrow-right" />
              </span>
            </Link>
          </div>
        </div>

        <div className="row gy-4 g-12">
          {cards.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="text-center mt-40 d-md-none">
          <Link to="/shop" className="btn btn-main d-inline-flex align-items-center rounded-pill gap-8 px-32">
            Load More Products
            <span className="icon text-xl d-flex">
              <i className="ph ph-arrow-down" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductListOne;