import React, { useEffect, useMemo, useRef, useState } from "react";
import query from "jquery";
import { Link, NavLink, useNavigate } from "react-router-dom";

import CustomerAuthService from "../services/CustomerAuthServices";
import { getCustomerToken } from "../utils/CustomerAuth";

// ✅ Cart + Wishlist from API (keep these if you want real counts)
import { CartServices } from "../services/CartServices";
import { WishlistServices } from "../services/WishlistServices";

const HeaderOne = ({ showCategories = true, showSearchBar = true }) => {
  const navigate = useNavigate();

  const [scroll, setScroll] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState("Eng");
  const [selectedCurrency, setSelectedCurrency] = useState("USD");

  // ✅ Location state (dummy)
  const [selectedLocation, setSelectedLocation] = useState("United States");

  const [menuActive, setMenuActive] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  // overlay search
  const [activeSearch, setActiveSearch] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const [activeCategory, setActiveCategory] = useState(false);
  const [activeIndexCat, setActiveIndexCat] = useState(null);

  // ✅ mobile slide-down search
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileSearchTop, setMobileSearchTop] = useState(0);

  // ✅ account dropdown state
  const [activeAccountDropdown, setActiveAccountDropdown] = useState(false);

  // ✅ reactive auth state
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!getCustomerToken());

  // ✅ refs
  const bottomHeaderRef = useRef(null);
  const mobileSearchInputRef = useRef(null);

  // ✅ Dummy categories (no API)
  const dbCategories = useMemo(
    () => [
      { id: 1, name: "Beauty & Personal Care", image: "/assets/images/categories/cat-1.png", children: [] },
      { id: 2, name: "Home & Living", image: "/assets/images/categories/cat-2.png", children: [] },
      { id: 3, name: "Fashion", image: "/assets/images/categories/cat-3.png", children: [] },
      { id: 4, name: "Electronics", image: "/assets/images/categories/cat-4.png", children: [] },
    ],
    []
  );

  // ✅ dynamic badge counts
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // ----------------------------
  // Helpers
  // ----------------------------
  const isDesktop = () => window.innerWidth >= 992;

  const loadCartCount = async () => {
    const token = getCustomerToken();
    if (!token) {
      setCartCount(0);
      return;
    }

    try {
      const items = await CartServices.getCart();
      const totalQty = (items || []).reduce((sum, it) => {
        const q = Number(it?.quantity ?? 1);
        return sum + (Number.isFinite(q) ? q : 1);
      }, 0);
      setCartCount(totalQty);
    } catch (err) {
      console.error("Failed to load cart count:", err);
      setCartCount(0);
    }
  };

  const loadWishlistCount = async () => {
    const token = getCustomerToken();
    if (!token) {
      setWishlistCount(0);
      return;
    }

    try {
      const items = await WishlistServices.getWishlist();
      setWishlistCount(Array.isArray(items) ? items.length : 0);
    } catch (err) {
      console.error("Failed to load wishlist count:", err);
      setWishlistCount(0);
    }
  };

  // ----------------------------
  // Config (dummy locations + dummy categories)
  // ----------------------------
  const config = {
    menuData: [
      { id: 0, name: "Home", to: "/" },
      { id: 1, name: "Shop", to: "/shop" },
    ],
    contactMenuItem: { to: "/contact", label: "Contact Us" },

    languages: [{ code: "English", flag: "/assets/images/thumbs/flag1.png" }],
    currencies: [{ code: "USD", flag: "/assets/images/thumbs/flag1.png" }],

    locations: [
      { name: "United States", flag: "/assets/images/thumbs/flag1.png" },
      { name: "Bangladesh", flag: "/assets/images/thumbs/flag6.png" },
    ],

    headerTopLinks: [
      { to: "#", label: "About us" },
      { to: "#", label: "Free Delivery" },
      { to: "#", label: "Returns Policy" },
    ],

    headerActions: {
      wishlist: {
        to: "/wishlist",
        icon: "ph ph-heart",
        label: "Wishlist",
        badgeCount: wishlistCount,
      },
      cart: {
        to: "/cart",
        icon: "ph ph-shopping-cart-simple",
        label: "Cart",
        badgeCount: cartCount,
      },
      account: {
        to: "/account",
        icon: "ph ph-user-circle",
        label: "Account",
        badgeCount: null,
      },
    },

    searchForms: {
      middleHeader: {
        inputClass: "search-form__input common-input py-13 ps-20 pe-56 rounded-pill",
        buttonClass: "w-32 h-32",
        buttonTextSize: "text-xl",
      },
    },

    helpCenterOptions: [
      { icon: "ph ph-headset", label: "Call Center", to: "#" },
      { icon: "ph ph-chat-circle-dots", label: "Live Chat", to: "#" },
    ],
  };

  // ----------------------------
  // Effects
  // ----------------------------
  useEffect(() => {
    window.onscroll = () => {
      setScroll(window.pageYOffset > 150);
      return () => (window.onscroll = null);
    };
  }, []);

  // ✅ reactive wishlist + cart counts (FROM API)
  useEffect(() => {
    const refreshWishlist = () => loadWishlistCount();
    const refreshCart = () => loadCartCount();

    // initial
    refreshWishlist();
    refreshCart();

    // events
    window.addEventListener("wishlist_updated", refreshWishlist);
    window.addEventListener("cart_updated", refreshCart);

    // login/logout events -> reload counts
    const onAuthChange = () => {
      setIsLoggedIn(!!getCustomerToken());
      refreshCart();
      refreshWishlist();
    };

    window.addEventListener("customer_logged_in", onAuthChange);
    window.addEventListener("customer_logged_out", onAuthChange);
    window.addEventListener("customer_auth_changed", onAuthChange);

    return () => {
      window.removeEventListener("wishlist_updated", refreshWishlist);
      window.removeEventListener("cart_updated", refreshCart);

      window.removeEventListener("customer_logged_in", onAuthChange);
      window.removeEventListener("customer_logged_out", onAuthChange);
      window.removeEventListener("customer_auth_changed", onAuthChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ✅ Location select2 (still works with dummy list)
  useEffect(() => {
    const $locationSelect = query(".js-location-select");
    if ($locationSelect.length === 0) return;

    if ($locationSelect.data("select2")) {
      $locationSelect.select2("destroy");
    }

    $locationSelect.select2({
      minimumResultsForSearch: Infinity,
      width: "resolve",
    });

    $locationSelect.on("change", function () {
      const selected = query(this).val();
      if (selected) setSelectedLocation(selected);
    });

    return () => {
      $locationSelect.off("change");
      if ($locationSelect.data("select2")) {
        $locationSelect.select2("destroy");
      }
    };
  }, []);

  useEffect(() => {
    if (!showSearchBar) {
      setActiveSearch(false);
      setSearchValue("");
      setMobileSearchOpen(false);
    }
  }, [showSearchBar]);

  useEffect(() => {
    if (!showCategories) {
      setActiveCategory(false);
      setActiveIndexCat(null);
    }
  }, [showCategories]);

  // ✅ mobile search top calc
  const calcMobileSearchTop = () => {
    const el = bottomHeaderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setMobileSearchTop(Math.max(0, rect.bottom));
  };

  useEffect(() => {
    if (!mobileSearchOpen) return;

    calcMobileSearchTop();

    const onScroll = () => calcMobileSearchTop();
    const onResize = () => calcMobileSearchTop();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileSearchOpen, scroll]);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const t = setTimeout(() => mobileSearchInputRef.current?.focus?.(), 120);
    return () => clearTimeout(t);
  }, [mobileSearchOpen]);

  // ----------------------------
  // Handlers
  // ----------------------------
  const handleLanguageChange = (language) => setSelectedLanguage(language);
  const handleCurrencyChange = (currency) => setSelectedCurrency(currency);
  const handleLocationChange = (location) => setSelectedLocation(location);

  const handleMenuToggle = () => setMenuActive(!menuActive);
  const handleSearchToggle = () => setActiveSearch(!activeSearch);
  const handleCategoryToggle = () => setActiveCategory(!activeCategory);

  const openCategory = (id) => setActiveIndexCat(id);
  const closeCategory = () => setActiveIndexCat(null);

  const toggleMobileSearch = () => {
    calcMobileSearchTop();
    setMobileSearchOpen((p) => !p);
  };

  const onSubmitSearch = (e) => {
    e.preventDefault();
    const q = searchValue.trim();
    if (!q) return;
    navigate(`/shop?q=${encodeURIComponent(q)}`);
    setMobileSearchOpen(false);
  };

  // ✅ logout
  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await CustomerAuthService.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setActiveAccountDropdown(false);
      navigate("/");
    }
  };

  // ----------------------------
  // UI Helpers
  // ----------------------------
  const renderLogo = (additionalClasses = "") => (
    <div className={`logo ${additionalClasses}`}>
      <Link to="/" className="link">
        <img src="/assets/images/logo/header_logo7.png" alt="Logo" />
      </Link>
    </div>
  );

  const renderDropdownOptions = (items, onClickHandler) => (
    <ul className="selectable-text-list on-hover-dropdown common-dropdown common-dropdown--sm max-h-200 scroll-sm px-0 py-8">
      {items.map((item, idx) => (
        <li key={idx}>
          <Link
            to="#"
            className="hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0"
            onClick={(e) => {
              e.preventDefault();
              onClickHandler(item.code);
            }}
          >
            <img src={item.flag} alt="" className="w-16 h-12 rounded-4 border border-gray-100" />
            {item.code}
          </Link>
        </li>
      ))}
    </ul>
  );

  const renderHeaderActionItem = (type) => {
    const item = config.headerActions[type];

    if (type === "account") {
      return (
        <div
          key={type}
          className="on-hover-item has-submenu arrow-white position-relative"
          onMouseEnter={() => {
            if (isDesktop()) setActiveAccountDropdown(true);
          }}
          onMouseLeave={() => {
            if (isDesktop()) setActiveAccountDropdown(false);
          }}
        >
          <Link
            to="#"
            className="flex-align gap-4 item-hover"
            onClick={(e) => {
              e.preventDefault();
              setActiveAccountDropdown((p) => !p);
            }}
          >
            <span className="text-2xl text-gray-700 d-flex position-relative me-6 mt-6 item-hover__text">
              <i className={item.icon} />
            </span>
            <span className="text-md text-gray-500 item-hover__text d-none d-lg-flex">{item.label}</span>
          </Link>

          <ul
            className={`on-hover-dropdown common-dropdown common-dropdown--sm max-h-200 scroll-sm px-0 py-8 ${
              activeAccountDropdown ? "show" : ""
            }`}
          >
            {isLoggedIn ? (
              <>
                <li>
                  <Link
                    to="/account"
                    className="hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0"
                    onClick={() => setActiveAccountDropdown(false)}
                  >
                    <i className="ph ph-user" />
                    Profile
                  </Link>
                </li>

                <li>
                  <Link
                    to="#"
                    className="hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0"
                    onClick={handleLogout}
                  >
                    <i className="ph ph-sign-out" />
                    Logout
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    className="hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0"
                    onClick={() => setActiveAccountDropdown(false)}
                  >
                    <i className="ph ph-sign-in" />
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    className="hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0"
                    onClick={() => setActiveAccountDropdown(false)}
                  >
                    <i className="ph ph-user-plus" />
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      );
    }

    // wishlist/cart
    return (
      <Link key={type} to={item.to} className="flex-align gap-4 item-hover">
        <span className="text-2xl text-gray-700 d-flex position-relative me-6 mt-6 item-hover__text">
          <i className={item.icon} />
          {item.badgeCount !== null && item.badgeCount > 0 && (
            <span className="w-16 h-16 flex-center rounded-circle bg-main-600 text-white text-xs position-absolute top-n6 end-n4">
              {item.badgeCount}
            </span>
          )}
        </span>
        <span className="text-md text-gray-500 item-hover__text d-none d-lg-flex">{item.label}</span>
      </Link>
    );
  };

  const renderSearchForm = (type, placeholder = "Search for a product or brand") => {
    const formConfig = config.searchForms[type];
    return (
      <form action="#" className="position-relative" onSubmit={onSubmitSearch}>
        <input
          type="text"
          className={formConfig.inputClass}
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <button
          type="submit"
          className={`${formConfig.buttonClass} bg-main-600 rounded-circle flex-center ${formConfig.buttonTextSize} text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-10`}
        >
          <i className="ph ph-magnifying-glass" />
        </button>
      </form>
    );
  };

  const renderLocationBox = () => {
    const currentLocation = config.locations.find((loc) => loc.name === selectedLocation) || config.locations[0];

    return (
      <div className="location-box bg-white flex-align gap-8 py-6 px-16 rounded-pill border border-gray-100">
        <span className="text-gray-900 text-xl d-xs-flex d-none">
          <i className="ph ph-map-pin" />
        </span>
        <div className="line-height-1">
          <span className="text-gray-600 text-xs">Your Location</span>
          <div className="line-height-1 flex-align gap-6 mt-1">
            <img
              src={currentLocation.flag}
              alt={currentLocation.name}
              className="w-16 h-12 rounded-4 border border-gray-100"
            />
            <select
              value={selectedLocation}
              onChange={(e) => handleLocationChange(e.target.value)}
              className="js-location-select border-0 bg-transparent"
              name="location"
              style={{ paddingLeft: "4px" }}
            >
              {config.locations.map((location) => (
                <option key={location.name} value={location.name}>
                  {location.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  };

  const renderMenuItem = (item, isMobile = false) => {
    if (!item.to) return null;

    if (isMobile) {
      return (
        <li key={item.id} className="nav-menu__item">
          <Link to={item.to} className="nav-menu__link" onClick={() => setActiveIndex(null)}>
            {item.name}
          </Link>
        </li>
      );
    }

    return (
      <li key={item.id} className="nav-menu__item">
        <NavLink
          to={item.to}
          className={(navData) => (navData.isActive ? "nav-menu__link activePage" : "nav-menu__link")}
        >
          {item.name}
        </NavLink>
      </li>
    );
  };

  // ✅ Category item (dummy)
  const renderCategoryItem = (category) => {
    const isOpen = activeIndexCat === category.id;
    const parentHref = `/shop?cat=${category.id}`;

    return (
      <li
        key={category.id}
        className={`has-submenus-submenu ${isOpen ? "active" : ""}`}
        onMouseEnter={() => {
          if (isDesktop()) openCategory(category.id);
        }}
        onMouseLeave={() => {
          if (isDesktop()) closeCategory();
        }}
      >
        <Link
          to={parentHref}
          className="text-gray-500 text-15 py-12 px-16 flex-align gap-8 rounded-0"
          onClick={() => {
            setActiveCategory(false);
            setActiveIndexCat(null);
          }}
        >
          <span className="d-flex" style={{ width: 22 }}>
            <img
              src={category.image}
              alt={category.name}
              style={{ width: 20, height: 20, objectFit: "contain" }}
            />
          </span>
          <span>{category.name}</span>
        </Link>
      </li>
    );
  };

  // ----------------------------
  // Render
  // ----------------------------
  return (
    <>
      <div className="overlay" />
      <div className={`side-overlay ${(menuActive || activeCategory) && "show"}`} />

      {/* Search Overlay */}
      {showSearchBar && (
        <form
          action="#"
          className={`search-box ${activeSearch && "active"}`}
          onSubmit={(e) => {
            e.preventDefault();
            const q = searchValue.trim();
            if (!q) return;
            navigate(`/shop?q=${encodeURIComponent(q)}`);
            setActiveSearch(false);
          }}
        >
          <button
            onClick={handleSearchToggle}
            type="button"
            className="search-box__close position-absolute inset-block-start-0 inset-inline-end-0 m-16 w-48 h-48 border border-gray-100 rounded-circle flex-center text-white hover-text-gray-800 hover-bg-white text-2xl transition-1"
          >
            <i className="ph ph-x" />
          </button>
          <div className="container">
            <div className="position-relative">
              <input
                type="text"
                className="form-control py-16 px-24 text-xl rounded-pill pe-64"
                placeholder="Search for a product or brand"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                autoFocus={activeSearch}
              />
              <button
                type="submit"
                className="w-48 h-48 bg-main-600 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8"
              >
                <i className="ph ph-magnifying-glass" />
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Mobile Menu */}
      <div className={`mobile-menu scroll-sm d-lg-none d-block ${menuActive && "active"}`}>
        <button
          onClick={() => {
            handleMenuToggle();
            setActiveIndex(null);
          }}
          type="button"
          className="close-button"
        >
          <i className="ph ph-x" />
        </button>
        <div className="mobile-menu__inner">
          {renderLogo("mobile-menu__logo")}

          {/* Location Selector in Mobile */}
          <div className="mobile-menu__location px-24 py-16 border-bottom border-gray-100">
            <div className="flex-align gap-8">
              <span className="text-gray-900 text-xl">
                <i className="ph ph-map-pin" />
              </span>
              <div className="flex-grow-1">
                <div className="text-gray-600 text-xs mb-1">Your Location</div>
                <div className="flex-align gap-8">
                  <img
                    src={config.locations.find((loc) => loc.name === selectedLocation)?.flag || config.locations[0].flag}
                    alt={selectedLocation}
                    className="w-20 h-14 rounded-4 border border-gray-100"
                  />
                  <select
                    value={selectedLocation}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    className="border border-gray-200 rounded-4 px-8 py-4 text-sm flex-grow-1"
                    name="mobile-location"
                  >
                    {config.locations.map((location) => (
                      <option key={location.name} value={location.name}>
                        {location.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="mobile-menu__menu">
            <ul className="nav-menu flex-align nav-menu--mobile">
              {config.menuData.map((item) => renderMenuItem(item, true))}
              <li className="nav-menu__item">
                <Link to={config.contactMenuItem.to} className="nav-menu__link" onClick={() => setActiveIndex(null)}>
                  {config.contactMenuItem.label}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Header Top */}
      <div className="header-top bg-main-600 flex-between">
        <div className="container container-lg">
          <div className="flex-between flex-wrap gap-8">
            <ul className="flex-align flex-wrap d-none d-md-flex">
              {config.headerTopLinks.map((link, idx) => (
                <li key={idx} className="border-right-item">
                  <Link to={link.to} className="text-white text-sm hover-text-decoration-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="header-top__right flex-align flex-wrap">
              <li className="on-hover-item border-right-item border-right-item-sm-space has-submenu arrow-white">
                <Link to="#" className="text-white text-sm py-8" onClick={(e) => e.preventDefault()}>
                  Help Center
                </Link>
                <ul className="on-hover-dropdown common-dropdown common-dropdown--sm max-h-200 scroll-sm px-0 py-8">
                  {config.helpCenterOptions.map((option, idx) => (
                    <li key={idx} className="nav-submenu__item">
                      <Link
                        to={option.to}
                        className="nav-submenu__link hover-bg-gray-100 text-gray-500 text-xs py-6 px-16 flex-align gap-8 rounded-0"
                      >
                        <span className="text-sm d-flex">
                          <i className={option.icon} />
                        </span>
                        {option.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li className="on-hover-item border-right-item border-right-item-sm-space has-submenu arrow-white">
                <Link to="#" className="selected-text text-white text-sm py-8" onClick={(e) => e.preventDefault()}>
                  {selectedLanguage}
                </Link>
                {renderDropdownOptions(config.languages, handleLanguageChange)}
              </li>

              <li className="on-hover-item border-right-item border-right-item-sm-space has-submenu arrow-white">
                <Link to="#" className="selected-text text-white text-sm py-8" onClick={(e) => e.preventDefault()}>
                  {selectedCurrency}
                </Link>
                {renderDropdownOptions(config.currencies, handleCurrencyChange)}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Middle Header */}
      <header className="header-middle bg-color-one border-bottom border-gray-100">
        <div className="container container-lg">
          <nav className="header-inner flex-between">
            {renderLogo()}

            {showSearchBar && (
              <form action="#" className="flex-align flex-wrap form-location-wrapper ms-auto me-12">
                <div className="search-category d-flex h-48 select-border-end-0 radius-end-0 search-form d-sm-flex d-none">
                  <div className="search-form__wrapper position-relative">{renderSearchForm("middleHeader")}</div>
                </div>

                {renderLocationBox()}
              </form>
            )}

            <div className="header-right flex-align d-lg-block d-none">
              <div className="flex-align flex-wrap gap-12">
                {Object.keys(config.headerActions).map((type) => renderHeaderActionItem(type))}
              </div>
            </div>

            <button
              onClick={handleMenuToggle}
              type="button"
              className="toggle-mobileMenu d-lg-none ms-3n text-gray-800 text-4xl d-flex"
              aria-label="Open menu"
            >
              <i className="ph ph-list" />
            </button>
          </nav>
        </div>
      </header>

      {/* Main Header */}
      <header ref={bottomHeaderRef} className={`header bg-white border-bottom border-gray-100 ${scroll && "fixed-header"}`}>
        <div className="container container-lg">
          <nav className="header-inner d-flex justify-content-between gap-8">
            <div className="flex-align menu-category-wrapper">
              {showCategories && (
                <div className="category on-hover-item">
                  <button
                    onClick={handleCategoryToggle}
                    type="button"
                    className="category__button flex-align gap-8 fw-medium p-16 border-end border-start border-gray-100 text-heading"
                  >
                    <span className="icon text-2xl d-xs-flex d-none">
                      <i className="ph ph-dots-nine" />
                    </span>
                    <span className="d-sm-flex d-none">All</span> Categories
                    <span className="arrow-icon text-xl d-flex">
                      <i className="ph ph-caret-down" />
                    </span>
                  </button>

                  <div
                    className={`responsive-dropdown cat on-hover-dropdown common-dropdown nav-submenu p-0 submenus-submenu-wrapper ${
                      activeCategory && "active"
                    }`}
                    onMouseLeave={() => closeCategory()}
                  >
                    <button
                      onClick={() => {
                        handleCategoryToggle();
                        setActiveIndexCat(null);
                      }}
                      type="button"
                      className="close-responsive-dropdown rounded-circle text-xl position-absolute inset-inline-end-0 inset-block-start-0 mt-4 me-8 d-lg-none d-flex"
                    >
                      <i className="ph ph-x" />
                    </button>

                    <div className="logo px-16 d-lg-none d-block">
                      <Link to="/" className="link">
                        <img src="/assets/images/logo/header_logo4.png" alt="Logo" />
                      </Link>
                    </div>

                    <div className="submenus-submenu-wrapper-inner">
                      <ul className="scroll-sm p-0 py-8 w-300 max-h-400 overflow-y-auto">
                        {dbCategories.length ? (
                          dbCategories.map((category) => renderCategoryItem(category))
                        ) : (
                          <li className="px-16 py-12 text-sm text-gray-400">No categories found</li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <div className="header-menu d-lg-block d-none">
                <ul className="nav-menu flex-align">
                  {config.menuData.map((item) => renderMenuItem(item, false))}
                  <li className="nav-menu__item">
                    <NavLink
                      to={config.contactMenuItem.to}
                      className={(navData) => (navData.isActive ? "nav-menu__link activePage" : "nav-menu__link")}
                    >
                      {config.contactMenuItem.label}
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right (mobile actions) */}
            <div className="header-right flex-align">
              <div className="me-16 d-lg-none d-block">
                <div className="flex-align gap-12">
                  {showSearchBar && (
                    <button
                      type="button"
                      onClick={toggleMobileSearch}
                      className="flex-align gap-4 item-hover bg-transparent border-0 p-0"
                      aria-label={mobileSearchOpen ? "Close search" : "Open search"}
                    >
                      <span className="text-2xl text-gray-700 d-flex position-relative me-6 mt-6 item-hover__text">
                        <i className={`ph ${mobileSearchOpen ? "ph-x" : "ph-magnifying-glass"}`} />
                      </span>
                    </button>
                  )}

                  {Object.keys(config.headerActions).map((type) => renderHeaderActionItem(type))}
                </div>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile search bar */}
      {showSearchBar && (
        <div
          className="d-lg-none"
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            top: mobileSearchTop,
            zIndex: 9999,
            pointerEvents: mobileSearchOpen ? "auto" : "none",
          }}
        >
          <div
            style={{
              maxHeight: mobileSearchOpen ? 90 : 0,
              opacity: mobileSearchOpen ? 1 : 0,
              overflow: "hidden",
              transition: "max-height 260ms ease, opacity 220ms ease",
              willChange: "max-height, opacity",
              background: "#fff",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div className="container container-lg" style={{ paddingTop: 10, paddingBottom: 12 }}>
              <form onSubmit={onSubmitSearch} className="position-relative" style={{ width: "100%" }}>
                <input
                  ref={mobileSearchInputRef}
                  type="text"
                  className="common-input py-13 ps-20 pe-56 rounded-pill"
                  placeholder="Search for a product or brand"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  style={{ width: "100%" }}
                />
                <button
                  type="submit"
                  className="w-32 h-32 bg-main-600 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-10"
                >
                  <i className="ph ph-magnifying-glass" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HeaderOne;