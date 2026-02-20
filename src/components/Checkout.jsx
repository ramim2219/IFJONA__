import React, { useState, useEffect, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCustomerToken } from "../utils/CustomerAuth";
import { CartServices } from "../services/CartServices";

// ── helpers ───────────────────────────────────────────────────────────────────
const API_BASE = "http://127.0.0.1:8000";

const toNumber = (val) => {
  const n = Number(String(val ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const money = (n) => `$${Number(n || 0).toFixed(2)}`;

const toImageUrl = (value) => {
  if (!value) return null;
  const s = String(value).trim();
  if (s.startsWith("http://") || s.startsWith("https://")) return s;
  if (s.startsWith("/storage/")) return `${API_BASE}${s}`;
  if (s.startsWith("storage/")) return `${API_BASE}/${s}`;
  return `${API_BASE}/storage/${s.replace(/^\/+/, "").replace(/^storage\//, "")}`;
};

const resolveImage = (item) =>
  toImageUrl(
    (item?.product_info || item?.productInfo)?.image || item?.product?.image
  ) || "/assets/images/thumbs/product-thumb-1.png";

const resolveTitle = (item) => item?.product?.title || "Product";

const resolveUnitPrice = (item) => {
  const override =
    (item?.product_info || item?.productInfo)?.current_price_override ?? null;
  return override !== null && override !== ""
    ? toNumber(override)
    : toNumber(item?.product?.base_current_price ?? 0);
};

// ── scoped styles — mirrors CartSection CSS pattern ───────────────────────────
const CSS = `
  /* ── Shared ── */
  .co-label     { font-size:11px; letter-spacing:.7px; text-transform:uppercase;
                  color:#98a2b3; font-weight:800; }

  .co-hint      { background:#f9f9f9; border:1px dashed #ddd; border-radius:8px;
                  padding:9px 14px; font-size:12px; color:#98a2b3; font-weight:600;
                  text-align:center; margin:0 0 12px; }

  /* ── Section toolbar (mirrors .cs-toolbar) ── */
  .co-toolbar   { background:#fafafa; border:1px solid #e8e8e8; border-radius:8px;
                  padding:10px 16px; margin-bottom:20px;
                  display:flex; align-items:center; justify-content:space-between;
                  flex-wrap:wrap; gap:10px; }
  .co-toolbar-title { font-size:13px; font-weight:800; color:#344054; letter-spacing:.3px; }

  /* ── Form inputs ── */
  .co-input     { width:100%; border:1px solid #e4e7ec; border-radius:8px;
                  padding:11px 14px; font-size:13.5px; color:#1d2939;
                  outline:none; transition:border .15s; background:#fff; }
  .co-input:focus { border-color:#f27b21; box-shadow:0 0 0 3px rgba(242,123,33,.12); }
  .co-input::placeholder { color:#b0b8c8; }
  textarea.co-input { resize:vertical; }

  /* ── Order item rows — desktop (mirrors .cs-trow) ── */
  .co-item-row  { display:flex; align-items:center; justify-content:space-between;
                  gap:12px; padding:14px 0;
                  border-bottom:1px solid #f5f5f5; }
  .co-item-row:last-child { border-bottom:none; }
  .co-item-img  { width:60px; height:60px; object-fit:cover; border-radius:8px;
                  border:1px solid #ececec; flex-shrink:0; }
  .co-item-title{ font-size:13px; font-weight:700; color:#1d2939; line-height:1.4; }
  .co-item-qty  { font-size:12px; color:#98a2b3; font-weight:600; margin-top:3px; }
  .co-item-price{ font-size:14px; font-weight:800; color:#1d2939; white-space:nowrap; flex-shrink:0; }

  /* ── Mobile order cards (mirrors .cs-mcard) ── */
  .co-mcard     { border:1px solid #ececec; border-radius:12px;
                  margin-bottom:10px; overflow:hidden; }
  .co-mcard-top { display:flex; align-items:flex-start; gap:12px; padding:12px 14px 10px; }
  .co-mcard-img { width:64px; height:64px; object-fit:cover; border-radius:8px;
                  border:1px solid #ececec; flex-shrink:0; }
  .co-mcard-bot { display:flex; align-items:center; justify-content:space-between;
                  padding:8px 14px 10px; border-top:1px solid #f5f5f5;
                  background:#fafafa; }
  .co-mcard-sublabel { font-size:10px; font-weight:700; color:#b0b8c8;
                       text-transform:uppercase; letter-spacing:.5px; }
  .co-mcard-subval   { font-size:14px; font-weight:800; color:#1d2939; }

  /* ── Payment option cards ── */
  .co-pay-item  { border:1px solid #e8e8e8; border-radius:8px;
                  margin-bottom:10px; overflow:hidden; }
  .co-pay-label { display:flex; align-items:center; gap:10px; padding:13px 16px;
                  cursor:pointer; font-size:13.5px; font-weight:700; color:#344054;
                  margin:0; }
  .co-pay-label input[type=radio] { accent-color:#f27b21; width:16px; height:16px; flex-shrink:0; }
  .co-pay-desc  { padding:12px 16px 14px; background:#fffdf8;
                  border-top:1px solid #fcd9b8; font-size:12.5px;
                  color:#667085; line-height:1.7; }
`;

// ── component ─────────────────────────────────────────────────────────────────
const Checkout = () => {
  const navigate     = useNavigate();
  const location     = useLocation();
  const selectedIds  = location.state?.selectedIds ?? [];

  // ── state ──
  const [loading, setLoading]                   = useState(true);
  const [orderItems, setOrderItems]             = useState([]);
  const [selectedPayment, setSelectedPayment]   = useState("payment1");
  const [placing, setPlacing]                   = useState(false);
  const [coupon, setCoupon]                     = useState(location.state?.coupon ?? "");

  const [form, setForm] = useState({
    firstName: "", lastName: "", businessName: "",
    country: "", address: "", addressLine2: "",
    city: "", state: "", postCode: "",
    phone: "", email: "", notes: "",
  });

  // ── auth guard ──
  useEffect(() => {
    if (!getCustomerToken()) navigate("/login", { state: { from: "/checkout" } });
  }, [navigate]);

  // ── fetch selected cart items ──
  const loadOrderItems = useCallback(async () => {
    if (!selectedIds.length) { setLoading(false); return; }
    try {
      setLoading(true);
      const allItems = await CartServices.getCart();
      const arr      = Array.isArray(allItems) ? allItems : [];
      setOrderItems(arr.filter(item => selectedIds.includes(String(item.id))));
    } catch (err) {
      console.error("Failed to load checkout items:", err);
      if ([401, 403].includes(err?.response?.status))
        navigate("/login", { state: { from: "/checkout" } });
    } finally { setLoading(false); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { loadOrderItems(); }, [loadOrderItems]);

  // ── derived totals ──
  const subtotal = orderItems.reduce(
    (sum, item) => sum + resolveUnitPrice(item) * Number(item?.quantity ?? 1), 0
  );

  // ── handlers ──
  const handleField = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handlePlaceOrder = async () => {
    if (!orderItems.length) return;
    try {
      setPlacing(true);
      const payload = {
        billing:         form,
        payment_method:  selectedPayment,
        coupon,
        items: orderItems.map(item => ({
          cart_item_id: item.id,
          product_id:   item?.product?.id,
          quantity:     item?.quantity ?? 1,
          unit_price:   resolveUnitPrice(item),
        })),
      };
      // await OrderServices.place(payload);
      console.log("Order payload:", payload);
      window.dispatchEvent(new Event("cart_updated"));
      navigate("/order-confirm");
    } catch (err) {
      console.error("Place order failed:", err);
    } finally { setPlacing(false); }
  };

  // ── static config ──
  const formFields = [
    { name: "firstName",    col: "col-sm-6", type: "text",   placeholder: "First Name *" },
    { name: "lastName",     col: "col-sm-6", type: "text",   placeholder: "Last Name *" },
    { name: "businessName", col: "col-12",   type: "text",   placeholder: "Business Name (optional)" },
    { name: "country",      col: "col-12",   type: "text",   placeholder: "Country / Region *" },
    { name: "address",      col: "col-12",   type: "text",   placeholder: "Street address *" },
    { name: "addressLine2", col: "col-12",   type: "text",   placeholder: "Apt, suite, unit, etc. (optional)" },
    { name: "city",         col: "col-sm-6", type: "text",   placeholder: "Town / City *" },
    { name: "state",        col: "col-sm-6", type: "text",   placeholder: "State / Province *" },
    { name: "postCode",     col: "col-12",   type: "text",   placeholder: "Post Code *" },
    { name: "phone",        col: "col-12",   type: "number", placeholder: "Phone *" },
    { name: "email",        col: "col-12",   type: "email",  placeholder: "Email Address *" },
  ];

  const payments = [
    { id: "payment1", label: "Direct Bank Transfer" },
    { id: "payment2", label: "Check Payments"       },
    { id: "payment3", label: "Cash on Delivery"     },
  ];
  const paymentDesc =
    "Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.";

  // ── render ────────────────────────────────────────────────────────────────
  return (
    <section className="checkout py-80">
      <style>{CSS}</style>
      <div className="container container-lg">

        {/* ── Coupon banner (mirrors cart actions strip) ── */}
        <div className="border border-gray-100 rounded-8 px-24 px-sm-30 py-20 mb-40
                        d-flex align-items-center justify-content-between flex-wrap gap-16">
          <span style={{ fontSize: 13.5, color: "#475467" }}>
            Have a coupon?{" "}
            <Link to="/cart" className="fw-semibold text-gray-900 hover-text-main-600"
              style={{ textDecoration: "underline" }}>
              Click here to enter your code
            </Link>
          </span>
          <div className="d-flex gap-12 flex-wrap align-items-center">
            <input
              type="text"
              className="co-input"
              style={{ maxWidth: 200 }}
              placeholder="Coupon code"
              value={coupon}
              onChange={e => setCoupon(e.target.value)}
            />
            <button type="button" className="btn btn-main py-12 px-24 rounded-8 flex-shrink-0">
              Apply Coupon
            </button>
          </div>
        </div>

        <div className="row gy-4">

          {/* ══ LEFT: Billing Details — mirrors col-xl-9 cart-table card ══ */}
          <div className="col-xl-9 col-lg-8">
            <div className="border border-gray-100 rounded-8 px-24 px-sm-32 py-32 py-sm-40">

              {/* Billing toolbar */}
              <div className="co-toolbar">
                <span className="co-toolbar-title">🏠 Billing Details</span>
                <span className="co-label">Fields marked * are required</span>
              </div>

              <form onSubmit={e => { e.preventDefault(); handlePlaceOrder(); }}>
                <div className="row gy-3">
                  {formFields.map(f => (
                    <div className={f.col} key={f.name}>
                      <input
                        type={f.type}
                        name={f.name}
                        value={form[f.name]}
                        onChange={handleField}
                        className="co-input"
                        placeholder={f.placeholder}
                      />
                    </div>
                  ))}
                </div>

                {/* Additional info sub-section */}
                <div className="co-toolbar mt-40" style={{ marginBottom: 16 }}>
                  <span className="co-toolbar-title">📝 Additional Information</span>
                </div>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleField}
                  className="co-input"
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  rows={4}
                />
              </form>
            </div>
          </div>

          {/* ══ RIGHT: Order Summary + Payment — mirrors cart-sidebar ══ */}
          <div className="col-xl-3 col-lg-4">
            <div
              className="border border-gray-100 rounded-8 px-20 px-sm-24 py-32 py-sm-40"
              style={{ position: "sticky", top: 20 }}
            >
              <h6 className="text-xl mb-24">Your Orders</h6>

              {/* ── Loading ── */}
              {loading ? (
                <div className="py-32 text-center">
                  <div className="spinner-border mb-12" style={{ color: "#f27b21" }} role="status" />
                  <div className="text-gray-500 fw-semibold" style={{ fontSize: 13 }}>Loading items…</div>
                </div>

              /* ── Empty ── */
              ) : orderItems.length === 0 ? (
                <>
                  <p className="co-hint">No items selected.</p>
                  <Link to="/cart" className="btn btn-outline-main w-100 py-14 rounded-8">
                    ← Back to Cart
                  </Link>
                </>

              /* ── Items + totals ── */
              ) : (
                <>
                  {/* Desktop rows */}
                  <div className="d-none d-sm-block mb-4">
                    <div className="d-flex justify-content-between mb-16 pb-12"
                      style={{ borderBottom: "2px solid #ececec" }}>
                      <span className="co-label">Product</span>
                      <span className="co-label">Subtotal</span>
                    </div>

                    {orderItems.map(item => {
                      const qty       = Number(item?.quantity ?? 1);
                      const unitPrice = resolveUnitPrice(item);
                      return (
                        <div className="co-item-row" key={item.id}>
                          <div className="d-flex align-items-center gap-12"
                            style={{ flex: 1, minWidth: 0 }}>
                            <img
                              src={resolveImage(item)}
                              alt={resolveTitle(item)}
                              className="co-item-img"
                              onError={e => {
                                e.currentTarget.src = "/assets/images/thumbs/product-thumb-1.png";
                              }}
                            />
                            <div style={{ minWidth: 0 }}>
                              <div className="co-item-title"
                                style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {resolveTitle(item)}
                              </div>
                              <div className="co-item-qty">Qty: {qty}</div>
                            </div>
                          </div>
                          <span className="co-item-price">{money(unitPrice * qty)}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Mobile cards */}
                  <div className="d-sm-none mb-4">
                    {orderItems.map(item => {
                      const qty       = Number(item?.quantity ?? 1);
                      const unitPrice = resolveUnitPrice(item);
                      return (
                        <div className="co-mcard" key={item.id}>
                          <div className="co-mcard-top">
                            <img
                              src={resolveImage(item)}
                              alt={resolveTitle(item)}
                              className="co-mcard-img"
                              onError={e => {
                                e.currentTarget.src = "/assets/images/thumbs/product-thumb-1.png";
                              }}
                            />
                            <div>
                              <div className="co-item-title">{resolveTitle(item)}</div>
                              <div className="co-item-qty">Qty: {qty}</div>
                            </div>
                          </div>
                          <div className="co-mcard-bot">
                            <span className="co-mcard-sublabel">Subtotal</span>
                            <span className="co-mcard-subval">{money(unitPrice * qty)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Totals block — mirrors cart sidebar */}
                  <div className="bg-color-three rounded-8 p-20 p-sm-24 mb-16">
                    {[
                      { label: "Subtotal", val: money(subtotal) },
                      { label: "Shipping", val: "Free"          },
                      { label: "Tax",      val: money(0)        },
                    ].map(({ label, val }, i, arr) => (
                      <div key={label}
                        className={`flex-between gap-8${i < arr.length - 1 ? " mb-20" : ""}`}>
                        <span className="text-gray-900 font-heading-two">{label}</span>
                        <span className="text-gray-900 fw-semibold">{val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-color-three rounded-8 p-20 p-sm-24 flex-between gap-8 mb-24">
                    <span className="text-gray-900 text-xl fw-semibold">Total</span>
                    <span className="text-gray-900 text-xl fw-semibold">{money(subtotal)}</span>
                  </div>

                  {/* ── Payment methods ── */}
                  <div className="co-toolbar mb-16">
                    <span className="co-toolbar-title">💳 Payment Method</span>
                  </div>

                  {payments.map(p => (
                    <div className="co-pay-item" key={p.id}>
                      <label className="co-pay-label">
                        <input
                          type="radio"
                          name="payment"
                          checked={selectedPayment === p.id}
                          onChange={() => setSelectedPayment(p.id)}
                        />
                        {p.label}
                      </label>
                      {selectedPayment === p.id && (
                        <div className="co-pay-desc">{paymentDesc}</div>
                      )}
                    </div>
                  ))}

                  {/* Privacy note */}
                  <p className="text-gray-500 mt-20 mb-0" style={{ fontSize: 12, lineHeight: 1.7 }}>
                    Your personal data will be used to process your order and support your
                    experience throughout this website, as described in our{" "}
                    <Link to="#" className="text-main-600" style={{ textDecoration: "underline" }}>
                      privacy policy
                    </Link>.
                  </p>

                  {/* Place Order — mirrors Proceed to Checkout button */}
                  <button
                    type="button"
                    className={`btn btn-main mt-32 py-18 w-100 rounded-8${placing ? " opacity-50" : ""}`}
                    disabled={placing}
                    onClick={handlePlaceOrder}
                  >
                    {placing ? "Placing Order…" : "Place Order"}
                  </button>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Checkout;