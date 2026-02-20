import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CustomerAuthService } from "../services/CustomerAuthServices";
import { isCustomerLoggedIn } from "../utils/CustomerAuth";
import { CartServices } from "../services/CartServices";
import { WishlistServices } from "../services/WishlistServices";

/* ─── inject CSS once ─── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fira+Code:wght@500;600&display=swap');

.ap-root *, .ap-root *::before, .ap-root *::after { box-sizing: border-box; margin:0; padding:0; }
.ap-root { font-family:'Plus Jakarta Sans',sans-serif; }

/* ════ DASHBOARD ════ */
.ap-dash {
  display: grid;
  grid-template-columns: 240px 1fr;
  min-height: 100vh;
  background: #f3faf2;
}

/* Sidebar */
.ap-side {
  background: #fff;
  border-right: 1px solid #eaecf0;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.ap-side-brand {
  padding: 24px 20px 20px;
  border-bottom: 1px solid #f0f1f3;
  display: flex;
  align-items: center;
  gap: 10px;
}
.ap-side-brand-icon {
  width: 34px; height: 34px;
  background: #111827;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 15px;
}
.ap-side-brand-name { font-size: 15px; font-weight: 700; color: #111827; letter-spacing: -.3px; }

.ap-side-nav { flex:1; padding: 16px 12px; }
.ap-side-nav-label {
  font-size: 10px; font-weight: 700; color: #9ca3af;
  letter-spacing: 1px; text-transform: uppercase;
  padding: 0 8px; margin: 16px 0 6px;
}
.ap-side-nav-label:first-child { margin-top: 0; }

.ap-nav-link {
  display: flex; align-items: center; justify-content: space-between;
  gap: 8px; padding: 9px 10px; border-radius: 8px;
  font-size: 13.5px; font-weight: 500; color: #6b7280;
  text-decoration: none; transition: all .15s;
  margin-bottom: 1px; cursor: pointer;
  background: none; border: none; width: 100%; text-align: left;
}
.ap-nav-link:hover { background: #f9fafb; color: #111827; }
.ap-nav-link.active { background: #f0fdf4; color: #15803d; font-weight: 600; }
.ap-nav-link-left { display:flex; align-items:center; gap:9px; }
.ap-nav-count {
  font-size: 10px; font-weight: 700; font-family: 'Fira Code', monospace;
  background: #dcfce7; color: #15803d;
  padding: 2px 7px; border-radius: 20px;
}
.ap-side-divider { height:1px; background:#f0f1f3; margin: 8px 0; }

/* Sidebar user card */
.ap-side-user {
  margin: 12px;
  border: 1px solid #eaecf0;
  border-radius: 10px;
  padding: 12px 14px;
  display: flex; align-items: center; gap: 10px;
}
.ap-avatar {
  width: 36px; height: 36px; border-radius: 9px;
  background: linear-gradient(135deg, #111827, #374151);
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700; color: #fff;
  font-family: 'Fira Code', monospace;
  flex-shrink: 0;
}
.ap-user-name { font-size: 13px; font-weight: 600; color: #111827; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ap-user-email { font-size: 11px; color: #9ca3af; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ap-logout-ico {
  margin-left: auto; flex-shrink:0;
  background: none; border: none; cursor: pointer;
  color: #d1d5db; padding: 4px; border-radius: 6px;
  transition: color .15s, background .15s; font-size: 15px;
}
.ap-logout-ico:hover { color: #ef4444; background: #fef2f2; }

/* Main area */
.ap-main { display:flex; flex-direction:column; min-height:100vh; }

.ap-topbar {
  height: 58px;
  background: #fff;
  border-bottom: 1px solid #eaecf0;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 28px;
  position: sticky; top: 0; z-index: 40;
}
.ap-topbar-title { font-size: 14px; font-weight: 600; color: #111827; }
.ap-topbar-right { display:flex; align-items:center; gap:8px; }
.ap-btn-sm {
  display: flex; align-items: center; gap: 5px;
  padding: 7px 13px; border-radius: 7px;
  font-size: 12px; font-weight: 600;
  font-family: 'Plus Jakarta Sans', sans-serif;
  cursor: pointer; border: none; transition: all .15s;
}
.ap-btn-sm.outline {
  background: #fff; color: #374151;
  border: 1px solid #e5e7eb;
}
.ap-btn-sm.outline:hover { background: #f9fafb; border-color: #d1d5db; }
.ap-btn-sm.outline:disabled { opacity:.5; cursor:default; }
.ap-btn-sm.danger { background:#fff; color:#dc2626; border:1px solid #fca5a5; }
.ap-btn-sm.danger:hover { background:#fef2f2; }

.ap-body { padding: 28px; flex:1; }

/* Alert */
.ap-alert {
  border-radius: 9px; padding: 11px 15px;
  font-size: 13px; font-weight: 500; margin-bottom: 20px;
  display: flex; align-items: center; gap: 8px;
}
.ap-alert.ok  { background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; }
.ap-alert.err { background:#fef2f2; color:#dc2626; border:1px solid #fca5a5; }

/* Welcome banner */
.ap-welcome {
  background: #111827;
  border-radius: 14px;
  padding: 28px 32px;
  margin-bottom: 24px;
  display: flex; align-items: center; justify-content: space-between;
  position: relative; overflow: hidden;
}
.ap-welcome::before {
  content:'';
  position:absolute; top:-40px; right:-40px;
  width:180px; height:180px; border-radius:50%;
  background: rgba(255,255,255,0.03);
}
.ap-welcome::after {
  content:'';
  position:absolute; bottom:-60px; right:80px;
  width:140px; height:140px; border-radius:50%;
  background: rgba(255,255,255,0.03);
}
.ap-welcome-text { position:relative; z-index:1; }
.ap-welcome-greeting { font-size: 11px; font-weight: 600; color: #6b7280; letter-spacing:.8px; text-transform:uppercase; margin-bottom:6px; }
.ap-welcome-name { font-size: 22px; font-weight: 800; color: #fff; letter-spacing:-.5px; margin-bottom:4px; }
.ap-welcome-sub { font-size: 13px; color: #6b7280; }
.ap-welcome-badge {
  position: relative; z-index:1;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px; padding: 16px 20px; text-align:center;
}
.ap-welcome-badge-val { font-size: 22px; font-weight: 800; color: #fff; font-family:'Fira Code',monospace; line-height:1; }
.ap-welcome-badge-lbl { font-size: 11px; color: #9ca3af; margin-top:4px; }

/* Stat cards */
.ap-stats { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:24px; }
.ap-stat {
  background: #fff; border: 1px solid #eaecf0; border-radius: 12px;
  padding: 20px; display:flex; align-items:center; gap:14px;
  transition: box-shadow .2s;
}
.ap-stat:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
.ap-stat-icon {
  width: 42px; height: 42px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; flex-shrink:0;
}
.ap-stat-icon.g { background:#f0fdf4; color:#16a34a; }
.ap-stat-icon.b { background:#eff6ff; color:#2563eb; }
.ap-stat-icon.a { background:#fffbeb; color:#d97706; }
.ap-stat-val { font-size: 22px; font-weight: 800; color:#111827; font-family:'Fira Code',monospace; line-height:1; margin-bottom:2px; }
.ap-stat-lbl { font-size: 12px; color: #9ca3af; font-weight:500; }

/* Section */
.ap-section { background:#fff; border:1px solid #eaecf0; border-radius:12px; margin-bottom:20px; overflow:hidden; }
.ap-section-hd {
  padding: 16px 22px;
  border-bottom: 1px solid #f3f4f6;
  display: flex; align-items:center; justify-content:space-between;
}
.ap-section-title { font-size:13px; font-weight:700; color:#111827; }
.ap-section-sub { font-size:11px; color:#9ca3af; margin-top:1px; }
.ap-section-bd { padding: 22px; }
.ap-section-link { font-size:12px; font-weight:600; color:#15803d; text-decoration:none; }
.ap-section-link:hover { text-decoration:underline; }

/* Profile grid */
.ap-profile-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:20px; }
.ap-field-lbl { font-size:10px; font-weight:700; color:#9ca3af; text-transform:uppercase; letter-spacing:.7px; margin-bottom:5px; }
.ap-field-val { font-size:14px; font-weight:600; color:#111827; }
.ap-field-val.mono { font-family:'Fira Code',monospace; font-size:12.5px; color:#15803d; }
.ap-status-dot { display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; color:#16a34a; }
.ap-status-dot::before { content:''; width:7px; height:7px; border-radius:50%; background:#16a34a; display:inline-block; }

/* Actions */
.ap-actions { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:10px; }
.ap-action {
  display:flex; align-items:center; gap:12px;
  padding:14px 16px; border-radius:10px;
  border: 1px solid #eaecf0; text-decoration:none;
  color:#374151; transition:all .15s; background:#fff;
}
.ap-action:hover { border-color:#bbf7d0; background:#f0fdf4; }
.ap-action-ico {
  width:34px; height:34px; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  font-size:15px; flex-shrink:0;
}
.ap-action-ico.g { background:#f0fdf4; color:#16a34a; }
.ap-action-ico.b { background:#eff6ff; color:#2563eb; }
.ap-action-ico.a { background:#fffbeb; color:#d97706; }
.ap-action-ico.r { background:#fef2f2; color:#dc2626; }
.ap-action-name { font-size:13px; font-weight:600; color:#111827; display:block; }
.ap-action-sub  { font-size:11px; color:#9ca3af; }
.ap-action-badge {
  margin-left:auto; flex-shrink:0;
  background:#111827; color:#fff;
  font-size:10px; font-weight:700; font-family:'Fira Code',monospace;
  padding:2px 8px; border-radius:20px;
}

/* Spinner */
.ap-spinner { text-align:center; padding:48px; color:#9ca3af; font-size:13px; }
.ap-spin-ring {
  width:30px; height:30px; border-radius:50%;
  border:2px solid #e5e7eb; border-top-color:#111827;
  animation:ap-spin .7s linear infinite;
  margin:0 auto 12px;
}
@keyframes ap-spin { to{ transform:rotate(360deg); } }

/* ════ AUTH ════ */
.ap-auth {
  padding: 48px 16px 64px;
  background: rgb(243, 250, 242);
  font-family: 'Plus Jakarta Sans', sans-serif;
  min-height: 100%;
}

.ap-auth-inner {
  max-width: 980px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 32px;
  align-items: start;
}

/* ── Left info panel ── */
.ap-auth-info {
  padding: 40px 0 0;
}
.ap-auth-info-badge {
  display: inline-flex; align-items: center; gap: 6px;
  background: #f0fdf4; border: 1px solid #bbf7d0;
  color: #15803d; font-size: 11px; font-weight: 700;
  padding: 5px 12px; border-radius: 20px;
  letter-spacing: .3px; text-transform: uppercase;
  margin-bottom: 20px;
}
.ap-auth-info h2 {
  font-size: 32px; font-weight: 800; color: #111827;
  line-height: 1.2; letter-spacing: -.7px; margin-bottom: 14px;
}
.ap-auth-info h2 span { color: #15803d; }
.ap-auth-info p {
  font-size: 15px; color: #6b7280; line-height: 1.7;
  max-width: 380px; margin-bottom: 36px;
}
.ap-auth-perks { display: flex; flex-direction: column; gap: 12px; }
.ap-auth-perk {
  display: flex; align-items: center; gap: 12px;
}
.ap-auth-perk-icon {
  width: 36px; height: 36px; border-radius: 9px;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; flex-shrink: 0;
}
.ap-auth-perk-icon.g { background: #f0fdf4; color: #16a34a; }
.ap-auth-perk-icon.b { background: #eff6ff; color: #2563eb; }
.ap-auth-perk-icon.a { background: #fffbeb; color: #d97706; }
.ap-auth-perk-icon.r { background: #fef2f2; color: #dc2626; }
.ap-auth-perk-text strong { display: block; font-size: 13px; font-weight: 700; color: #111827; margin-bottom: 1px; }
.ap-auth-perk-text span  { font-size: 12px; color: #9ca3af; }

/* ── Right form card ── */
.ap-auth-card {
  background: #fff;
  border: 1px solid #eaecf0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
  position: sticky;
  top: 24px;
}

.ap-auth-card-hd {
  padding: 26px 28px 22px;
  border-bottom: 1px solid #f3f4f6;
}

/* Tab switcher */
.ap-tabs {
  display: flex; background: #f3f4f6; border-radius: 8px;
  padding: 3px; margin-bottom: 20px;
}
.ap-tab {
  flex: 1; padding: 8px; font-size: 13px; font-weight: 600;
  border: none; border-radius: 6px; cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif; transition: all .15s;
}
.ap-tab.on  { background: #fff; color: #111827; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
.ap-tab.off { background: transparent; color: #9ca3af; }
.ap-tab.off:hover { color: #374151; }

.ap-auth-heading {
  font-size: 19px; font-weight: 800; color: #111827;
  letter-spacing: -.4px; margin-bottom: 3px;
}
.ap-auth-sub { font-size: 13px; color: #9ca3af; }
.ap-auth-card-bd { padding: 22px 28px 28px; }

/* Form fields */
.ap-field { margin-bottom: 15px; }
.ap-label { display: block; font-size: 12px; font-weight: 600; color: #374151; margin-bottom: 6px; }
.ap-input {
  width: 100%; padding: 11px 14px;
  font-size: 14px; font-family: 'Plus Jakarta Sans', sans-serif;
  background: #fff; border: 1.5px solid #e5e7eb;
  border-radius: 9px; color: #111827; outline: none;
  transition: border-color .18s;
}
.ap-input:focus { border-color: #111827; background: #fafafa; }
.ap-input::placeholder { color: #d1d5db; }
.ap-input-wrap { position: relative; }
.ap-input-wrap .ap-input { padding-right: 42px; }
.ap-eye {
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer;
  color: #9ca3af; font-size: 16px; padding: 0;
}
.ap-eye:hover { color: #374151; }
.ap-hint { font-size: 11px; color: #9ca3af; margin-top: 5px; }

.ap-submit {
  width: 100%; padding: 13px;
  font-size: 14px; font-weight: 700; font-family: 'Plus Jakarta Sans', sans-serif;
  background: #111827; color: #fff; border: none; border-radius: 9px;
  cursor: pointer; transition: opacity .15s, transform .12s;
  margin-bottom: 9px; letter-spacing: -.1px;
}
.ap-submit:hover:not(:disabled) { opacity: .88; transform: translateY(-1px); }
.ap-submit:disabled { opacity: .4; cursor: default; transform: none; }

.ap-back {
  width: 100%; padding: 11px;
  font-size: 13px; font-weight: 600; font-family: 'Plus Jakarta Sans', sans-serif;
  background: #f9fafb; color: #374151;
  border: 1.5px solid #e5e7eb; border-radius: 9px; cursor: pointer;
  transition: all .15s;
}
.ap-back:hover:not(:disabled) { background: #f3f4f6; }

/* OTP */
.ap-otp-wrap {
  background: #f9fafb; border: 1.5px solid #e5e7eb;
  border-radius: 10px; padding: 18px 16px; text-align: center;
  margin-bottom: 12px;
}
.ap-otp-input {
  width: 100%; font-size: 32px; font-weight: 700; font-family: 'Fira Code', monospace;
  letter-spacing: 20px; text-align: center; background: transparent;
  border: none; outline: none; color: #111827;
}
.ap-otp-input::placeholder { color: #e5e7eb; letter-spacing: 14px; }
.ap-otp-info { font-size: 12px; color: #9ca3af; margin-top: 6px; }

.ap-resend { text-align: center; font-size: 12px; color: #9ca3af; margin: 12px 0 18px; }
.ap-resend-btn {
  color: #111827; font-weight: 700;
  background: none; border: none; cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px;
}
.ap-resend-btn:hover { text-decoration: underline; }

.ap-otp-notice {
  display: flex; align-items: flex-start; gap: 9px;
  background: #eff6ff; border: 1px solid #bfdbfe;
  border-radius: 9px; padding: 11px 13px; margin-bottom: 16px;
  font-size: 12px; color: #1d4ed8; font-weight: 500;
}

.ap-divider {
  display: flex; align-items: center; gap: 12px;
  margin: 18px 0; color: #e5e7eb; font-size: 12px; color: #d1d5db;
}
.ap-divider::before, .ap-divider::after {
  content: ''; flex: 1; height: 1px; background: #f3f4f6;
}

.ap-forgot { text-align: right; margin-bottom: 14px; }
.ap-forgot a { font-size: 12px; color: #6b7280; font-weight: 600; text-decoration: none; }
.ap-forgot a:hover { color: #111827; }

.ap-switch { text-align: center; font-size: 13px; color: #6b7280; margin-top: 18px; padding-top: 18px; border-top: 1px solid #f3f4f6; }
.ap-switch-btn {
  color: #111827; font-weight: 700;
  background: none; border: none; cursor: pointer;
  font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px;
  text-decoration: underline; text-underline-offset: 2px;
}

@media(max-width:900px){
  .ap-auth-inner { grid-template-columns: 1fr; }
  .ap-auth-info { display: none; }
  .ap-dash { grid-template-columns:1fr; }
  .ap-side { display:none; }
  .ap-main { margin-left:0; }
  .ap-stats { grid-template-columns:1fr; }
}
`;

function useInjectCSS() {
  useEffect(() => {
    if (document.getElementById("ap-css")) return;
    const el = document.createElement("style");
    el.id = "ap-css";
    el.textContent = CSS;
    document.head.appendChild(el);
  }, []);
}

/* ══════════════════════════════════════════════════════════════ */
const Account = () => {
  useInjectCSS();
  const location = useLocation();
  const navigate = useNavigate();

  const getInitialMode = () =>
    ["/signup", "/register"].includes(location.pathname) ? "register" : "login";

  const [mode, setMode] = useState(getInitialMode);
  const [step, setStep] = useState(1);
  const [isLoggedIn, setIsLoggedIn] = useState(isCustomerLoggedIn());
  const [userData, setUserData] = useState(null);
  const [loadingUser, setLoadingUser] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartSubtotal, setCartSubtotal] = useState(0);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPasswordConfirm, setRegPasswordConfirm] = useState("");
  const [regOtp, setRegOtp] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [showRegPw, setShowRegPw] = useState(false);
  const [showRegCPw, setShowRegCPw] = useState(false);

  /* helpers */
  const pickErr = (err) => {
    const d = err?.response?.data;
    if (d?.errors) {
      const k = Object.keys(d.errors)[0];
      if (d.errors[k]?.[0]) return d.errors[k][0];
    }
    return d?.message || null;
  };

  const resetAuthUi = () => {
    setMsg({ type: "", text: "" }); setStep(1); setOtpSent(false);
    setLoginEmail(""); setLoginPassword(""); setLoginOtp("");
    setRegName(""); setRegEmail(""); setRegPassword(""); setRegPasswordConfirm(""); setRegOtp("");
  };

  const switchMode = (m) => { resetAuthUi(); setMode(m); navigate(m === "register" ? "/signup" : "/login"); };

  /* auth listener */
  useEffect(() => {
    const check = () => setIsLoggedIn(isCustomerLoggedIn());
    check();
    const evts = ["customer_logged_in", "customer_logged_out", "customer_auth_changed"];
    evts.forEach((e) => window.addEventListener(e, check));
    return () => evts.forEach((e) => window.removeEventListener(e, check));
  }, []);

  useEffect(() => { setMode(getInitialMode()); resetAuthUi(); }, [location.pathname]); // eslint-disable-line

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  /* dashboard data */
  const computeSubtotal = (items) =>
    (items || []).reduce((s, it) => {
      const q = Number(it?.quantity ?? 1);
      const p =
        Number(it?.product_info?.current_price_override ?? it?.productInfo?.current_price_override ?? "") ||
        Number(it?.product?.base_current_price ?? 0) || Number(it?.unit_price ?? 0) || 0;
      return s + p * q;
    }, 0);

  const loadDashboardData = async () => {
    setStatsLoading(true);
    try {
      const [cart, wl] = await Promise.allSettled([CartServices.getCart(), WishlistServices.getWishlist()]);
      const ci = cart.status === "fulfilled" && Array.isArray(cart.value) ? cart.value : [];
      const wi = wl.status === "fulfilled" && Array.isArray(wl.value) ? wl.value : [];
      setCartCount(ci.length); setWishlistCount(wi.length); setCartSubtotal(computeSubtotal(ci));
    } finally { setStatsLoading(false); }
  };

  useEffect(() => {
    if (!isLoggedIn) return;
    const run = async () => {
      if (!userData) {
        setLoadingUser(true);
        try { setUserData(await CustomerAuthService.me()); } catch (e) { console.error(e); } finally { setLoadingUser(false); }
      }
      loadDashboardData();
    };
    run();
  }, [isLoggedIn]); // eslint-disable-line

  useEffect(() => {
    if (!isLoggedIn) return;
    const r = () => loadDashboardData();
    window.addEventListener("cart_updated", r);
    window.addEventListener("wishlist_updated", r);
    return () => { window.removeEventListener("cart_updated", r); window.removeEventListener("wishlist_updated", r); };
  }, [isLoggedIn]); // eslint-disable-line

  const memberSince = useMemo(() => {
    const d = userData?.created_at ? new Date(userData.created_at) : null;
    return d ? d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "—";
  }, [userData]);

  const initials = userData?.name
    ? userData.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  /* login */
  const onSendLoginOtp = async (e) => {
    e.preventDefault(); setMsg({ type: "", text: "" });
    const email = loginEmail.trim(); const pw = loginPassword.trim();
    if (!email || !pw) return setMsg({ type: "err", text: "Email and password are required." });
    try {
      setLoading(true);
      const r = await CustomerAuthService.sendLoginOtp({ email, password: pw });
      setMsg({ type: "ok", text: r.message || "OTP sent!" }); setOtpSent(true); setStep(2); setResendTimer(60);
    } catch (e) { setMsg({ type: "err", text: pickErr(e) || "Failed. Check credentials." }); }
    finally { setLoading(false); }
  };

  const onVerifyLoginOtp = async (e) => {
    e.preventDefault(); setMsg({ type: "", text: "" });
    if (loginOtp.length !== 6) return setMsg({ type: "err", text: "Enter a valid 6-digit OTP." });
    try {
      setLoading(true);
      await CustomerAuthService.verifyLoginOtp({ email: loginEmail, otp: loginOtp });
      setIsLoggedIn(true); setTimeout(() => navigate("/account"), 400);
    } catch (e) { setMsg({ type: "err", text: pickErr(e) || "Invalid OTP." }); }
    finally { setLoading(false); }
  };

  /* register */
  const onSendRegisterOtp = async (e) => {
    e.preventDefault(); setMsg({ type: "", text: "" });
    const name = regName.trim(); const email = regEmail.trim();
    const pw = regPassword.trim(); const cpw = regPasswordConfirm.trim();
    if (!name || !email || !pw || !cpw) return setMsg({ type: "err", text: "All fields are required." });
    if (pw.length < 6) return setMsg({ type: "err", text: "Password must be at least 6 characters." });
    if (pw !== cpw) return setMsg({ type: "err", text: "Passwords do not match." });
    try {
      setLoading(true);
      const r = await CustomerAuthService.sendRegisterOtp({ name, email, password: pw, password_confirmation: cpw });
      setMsg({ type: "ok", text: r.message || "OTP sent!" }); setOtpSent(true); setStep(2); setResendTimer(60);
    } catch (e) { setMsg({ type: "err", text: pickErr(e) || "Failed to send OTP." }); }
    finally { setLoading(false); }
  };

  const onVerifyRegisterOtp = async (e) => {
    e.preventDefault(); setMsg({ type: "", text: "" });
    if (regOtp.length !== 6) return setMsg({ type: "err", text: "Enter a valid 6-digit OTP." });
    try {
      setLoading(true);
      await CustomerAuthService.verifyRegisterOtp({ email: regEmail, otp: regOtp });
      setIsLoggedIn(true); setTimeout(() => navigate("/account"), 400);
    } catch (e) { setMsg({ type: "err", text: pickErr(e) || "Verification failed." }); }
    finally { setLoading(false); }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    if (mode === "login") await onSendLoginOtp({ preventDefault: () => {} });
    else await onSendRegisterOtp({ preventDefault: () => {} });
  };

  const handleBack = () => {
    setStep(1); setOtpSent(false); setMsg({ type: "", text: "" });
    mode === "login" ? setLoginOtp("") : setRegOtp("");
  };

  const handleLogout = async () => {
    try {
      await CustomerAuthService.logout();
      setUserData(null); setIsLoggedIn(false);
      setCartCount(0); setWishlistCount(0); setCartSubtotal(0);
      navigate("/login");
    } catch { setMsg({ type: "err", text: "Logout failed." }); }
  };

  /* ─── DASHBOARD ─── */
  if (isLoggedIn) {
    const navItems = [
      { id: "overview", icon: "ph-squares-four", label: "Overview", active: true },
      { id: "orders",   icon: "ph-package",       label: "My Orders",     href: "/orders" },
      { id: "wishlist", icon: "ph-heart",          label: "Wishlist",      href: "/wishlist", count: wishlistCount },
      { id: "cart",     icon: "ph-shopping-cart",  label: "Shopping Cart", href: "/cart",     count: cartCount },
      { id: "settings", icon: "ph-gear",           label: "Settings",      href: "/account/settings" },
    ];

    return (
      <div className="ap-root">
        <div className="ap-dash">

          {/* ── Sidebar ── */}
          <aside className="ap-side">
            <div className="ap-side-brand">
              <div className="ap-side-brand-icon">
                <i className="ph ph-storefront" />
              </div>
              <span className="ap-side-brand-name">MyStore</span>
            </div>

            <nav className="ap-side-nav">
              <div className="ap-side-nav-label">Main</div>
              {navItems.map((item) =>
                item.href ? (
                  <Link key={item.id} to={item.href} className="ap-nav-link">
                    <span className="ap-nav-link-left">
                      <i className={`ph ${item.icon}`} style={{ fontSize: 16 }} />
                      {item.label}
                    </span>
                    {item.count > 0 && <span className="ap-nav-count">{item.count}</span>}
                  </Link>
                ) : (
                  <div key={item.id} className="ap-nav-link active">
                    <span className="ap-nav-link-left">
                      <i className={`ph ${item.icon}`} style={{ fontSize: 16 }} />
                      {item.label}
                    </span>
                  </div>
                )
              )}

              <div className="ap-side-divider" />
              <div className="ap-side-nav-label">Help</div>
              <Link to="/contact" className="ap-nav-link">
                <span className="ap-nav-link-left"><i className="ph ph-chat-circle" style={{ fontSize: 16 }} />Contact Support</span>
              </Link>
              <Link to="/faq" className="ap-nav-link">
                <span className="ap-nav-link-left"><i className="ph ph-question" style={{ fontSize: 16 }} />FAQ</span>
              </Link>
            </nav>

            <div className="ap-side-user">
              <div className="ap-avatar">{initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="ap-user-name">{userData?.name || "Loading…"}</div>
                <div className="ap-user-email">{userData?.email || ""}</div>
              </div>
              <button className="ap-logout-ico" onClick={handleLogout} title="Sign out">
                <i className="ph ph-sign-out" />
              </button>
            </div>
          </aside>

          {/* ── Main ── */}
          <main className="ap-main">
            {/* Topbar */}
            <div className="ap-topbar">
              <span className="ap-topbar-title">Account Overview</span>
              <div className="ap-topbar-right">
                <button className="ap-btn-sm outline" onClick={loadDashboardData} disabled={statsLoading}>
                  <i className="ph ph-arrows-clockwise" />
                  {statsLoading ? "Refreshing…" : "Refresh"}
                </button>
                <button className="ap-btn-sm danger" onClick={handleLogout}>
                  <i className="ph ph-sign-out" /> Sign Out
                </button>
              </div>
            </div>

            <div className="ap-body">
              {msg?.text && (
                <div className={`ap-alert ${msg.type === "err" ? "err" : "ok"}`}>
                  <i className={`ph ${msg.type === "err" ? "ph-warning-circle" : "ph-check-circle"}`} style={{ fontSize: 16, flexShrink: 0 }} />
                  {msg.text}
                </div>
              )}

              {loadingUser || statsLoading ? (
                <div className="ap-spinner">
                  <div className="ap-spin-ring" />
                  Loading your dashboard…
                </div>
              ) : (
                <>
                  {/* Welcome banner */}
                  <div className="ap-welcome">
                    <div className="ap-welcome-text">
                      <div className="ap-welcome-greeting">Welcome back</div>
                      <div className="ap-welcome-name">{userData?.name || "there"} 👋</div>
                      <div className="ap-welcome-sub">Member since {memberSince}</div>
                    </div>
                    <div className="ap-welcome-badge">
                      <div className="ap-welcome-badge-val">${Number(cartSubtotal || 0).toFixed(2)}</div>
                      <div className="ap-welcome-badge-lbl">Cart Total</div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="ap-stats">
                    <div className="ap-stat">
                      <div className="ap-stat-icon g"><i className="ph ph-shopping-cart" /></div>
                      <div>
                        <div className="ap-stat-val">{cartCount}</div>
                        <div className="ap-stat-lbl">Cart Items</div>
                      </div>
                    </div>
                    <div className="ap-stat">
                      <div className="ap-stat-icon r" style={{ background: "#fef2f2", color: "#dc2626" }}><i className="ph ph-heart" /></div>
                      <div>
                        <div className="ap-stat-val">{wishlistCount}</div>
                        <div className="ap-stat-lbl">Wishlist Items</div>
                      </div>
                    </div>
                    <div className="ap-stat">
                      <div className="ap-stat-icon a"><i className="ph ph-tag" /></div>
                      <div>
                        <div className="ap-stat-val" style={{ fontSize: 16, paddingTop: 2 }}>{memberSince}</div>
                        <div className="ap-stat-lbl">Member Since</div>
                      </div>
                    </div>
                  </div>

                  {/* Profile info */}
                  <div className="ap-section">
                    <div className="ap-section-hd">
                      <div>
                        <div className="ap-section-title">Profile Information</div>
                        <div className="ap-section-sub">Your personal details</div>
                      </div>
                      <Link to="/account/settings" className="ap-section-link">Edit profile →</Link>
                    </div>
                    <div className="ap-section-bd">
                      <div className="ap-profile-grid">
                        <div>
                          <div className="ap-field-lbl">Full Name</div>
                          <div className="ap-field-val">{userData?.name || "—"}</div>
                        </div>
                        <div>
                          <div className="ap-field-lbl">Email</div>
                          <div className="ap-field-val mono">{userData?.email || "—"}</div>
                        </div>
                        <div>
                          <div className="ap-field-lbl">Account Status</div>
                          <div className="ap-status-dot">Active</div>
                        </div>
                        <div>
                          <div className="ap-field-lbl">Joined</div>
                          <div className="ap-field-val">{memberSince}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="ap-section">
                    <div className="ap-section-hd">
                      <div>
                        <div className="ap-section-title">Quick Actions</div>
                        <div className="ap-section-sub">Navigate to key areas</div>
                      </div>
                    </div>
                    <div className="ap-section-bd">
                      <div className="ap-actions">
                        <Link to="/orders" className="ap-action">
                          <div className="ap-action-ico g"><i className="ph ph-package" /></div>
                          <div className="ap-action-text">
                            <span className="ap-action-name">My Orders</span>
                            <span className="ap-action-sub">Track & view history</span>
                          </div>
                          <i className="ph ph-arrow-right" style={{ color: "#d1d5db", fontSize: 14, marginLeft: "auto" }} />
                        </Link>
                        <Link to="/wishlist" className="ap-action">
                          <div className="ap-action-ico r"><i className="ph ph-heart" /></div>
                          <div className="ap-action-text">
                            <span className="ap-action-name">Wishlist</span>
                            <span className="ap-action-sub">Saved for later</span>
                          </div>
                          {wishlistCount > 0 && <span className="ap-action-badge">{wishlistCount}</span>}
                        </Link>
                        <Link to="/cart" className="ap-action">
                          <div className="ap-action-ico b"><i className="ph ph-shopping-cart" /></div>
                          <div className="ap-action-text">
                            <span className="ap-action-name">Shopping Cart</span>
                            <span className="ap-action-sub">Ready to checkout</span>
                          </div>
                          {cartCount > 0 && <span className="ap-action-badge">{cartCount}</span>}
                        </Link>
                        <Link to="/account/settings" className="ap-action">
                          <div className="ap-action-ico a"><i className="ph ph-gear" /></div>
                          <div className="ap-action-text">
                            <span className="ap-action-name">Settings</span>
                            <span className="ap-action-sub">Preferences & password</span>
                          </div>
                          <i className="ph ph-arrow-right" style={{ color: "#d1d5db", fontSize: 14, marginLeft: "auto" }} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </main>
        </div>
      </div>
    );
  }

  /* ─── AUTH ─── */
  const otpEmail = mode === "login" ? loginEmail : regEmail;

  const perks = [
    { icon: "ph-lock-key",      cls: "g", title: "OTP-secured login",       sub: "Two-step verification on every sign-in" },
    { icon: "ph-shopping-cart", cls: "b", title: "Cart & wishlist sync",     sub: "Your items saved across sessions" },
    { icon: "ph-package",       cls: "a", title: "Full order tracking",      sub: "Real-time status on every order" },
    { icon: "ph-lightning",     cls: "r", title: "Fast checkout",            sub: "One-click reorder from history" },
  ];

  return (
    <div className="ap-root">
      <div className="ap-auth">
        <div className="ap-auth-inner">

          {/* ── Left info panel ── */}
          <div className="ap-auth-info">
            <div className="ap-auth-info-badge">
              <i className="ph ph-shield-check" style={{ fontSize: 11 }} />
              Secure Account Portal
            </div>
            <h2>
              {mode === "login"
                ? <>Welcome<br /><span>back.</span></>
                : <>Create your<br /><span>account.</span></>}
            </h2>
            <p>
              {mode === "login"
                ? "Sign in to manage your orders, wishlist, and account settings — all in one place."
                : "Join thousands of shoppers. Create your account in under a minute with OTP verification."}
            </p>
            <div className="ap-auth-perks">
              {perks.map((p) => (
                <div key={p.title} className="ap-auth-perk">
                  <div className={`ap-auth-perk-icon ${p.cls}`}><i className={`ph ${p.icon}`} /></div>
                  <div className="ap-auth-perk-text">
                    <strong>{p.title}</strong>
                    <span>{p.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right form card ── */}
          <div className="ap-auth-card">
            <div className="ap-auth-card-hd">
              {step === 1 && (
                <div className="ap-tabs">
                  <button className={`ap-tab ${mode === "login" ? "on" : "off"}`} onClick={() => switchMode("login")}>Sign In</button>
                  <button className={`ap-tab ${mode === "register" ? "on" : "off"}`} onClick={() => switchMode("register")}>Create Account</button>
                </div>
              )}
              <div className="ap-auth-heading">
                {step === 2
                  ? (mode === "login" ? "Verify your identity" : "Verify your email")
                  : mode === "login" ? "Sign in to your account" : "Create your account"}
              </div>
              <div className="ap-auth-sub">
                {step === 2
                  ? `Enter the 6-digit code sent to ${otpEmail}`
                  : mode === "login"
                  ? "Enter your email and password to continue"
                  : "Fill in your details to get started"}
              </div>
            </div>

            <div className="ap-auth-card-bd">
              {msg?.text && (
                <div className={`ap-alert ${msg.type === "err" ? "err" : "ok"}`}>
                  <i className={`ph ${msg.type === "err" ? "ph-warning-circle" : "ph-check-circle"}`} style={{ fontSize: 15, flexShrink: 0 }} />
                  {msg.text}
                </div>
              )}

              {/* ── LOGIN step 1 ── */}
              {mode === "login" && step === 1 && (
                <form onSubmit={onSendLoginOtp}>
                  <div className="ap-field">
                    <label className="ap-label">Email address</label>
                    <input className="ap-input" type="email" placeholder="you@example.com"
                      value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} disabled={loading} />
                  </div>
                  <div className="ap-field">
                    <label className="ap-label">Password</label>
                    <div className="ap-input-wrap">
                      <input className="ap-input" type={showLoginPw ? "text" : "password"} placeholder="Your password"
                        value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} disabled={loading} />
                      <button type="button" className="ap-eye" onClick={() => setShowLoginPw(!showLoginPw)}>
                        <i className={`ph ${showLoginPw ? "ph-eye" : "ph-eye-slash"}`} />
                      </button>
                    </div>
                    <div className="ap-hint">We'll send a one-time code to your email after verification</div>
                  </div>
                  <div className="ap-forgot"><Link to="/forgot-password">Forgot password?</Link></div>
                  <button type="submit" className="ap-submit" disabled={loading}>
                    {loading ? "Verifying…" : "Continue →"}
                  </button>
                  <div className="ap-switch">
                    Don't have an account?{" "}
                    <button type="button" className="ap-switch-btn" onClick={() => switchMode("register")}>Sign up free</button>
                  </div>
                </form>
              )}

              {/* ── LOGIN step 2 (OTP) ── */}
              {mode === "login" && step === 2 && (
                <form onSubmit={onVerifyLoginOtp}>
                  <div className="ap-otp-notice">
                    <i className="ph ph-envelope-open" style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }} />
                    <span>Code sent to <strong>{otpEmail}</strong></span>
                  </div>
                  <div className="ap-otp-wrap">
                    <input className="ap-otp-input" type="text" placeholder="000000"
                      value={loginOtp}
                      onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (v.length <= 6) setLoginOtp(v); }}
                      disabled={loading} maxLength={6} />
                    <div className="ap-otp-info">Enter the 6-digit code above</div>
                  </div>
                  <div className="ap-resend">
                    {resendTimer > 0
                      ? <span>Resend in <strong style={{ color: "#111827" }}>{resendTimer}s</strong></span>
                      : <button type="button" className="ap-resend-btn" onClick={handleResend}>Resend code</button>}
                  </div>
                  <button type="submit" className="ap-submit" disabled={loading || loginOtp.length !== 6}>
                    {loading ? "Verifying…" : "Verify & Sign In"}
                  </button>
                  <button type="button" className="ap-back" onClick={handleBack} disabled={loading}>← Back to login</button>
                </form>
              )}

              {/* ── REGISTER step 1 ── */}
              {mode === "register" && step === 1 && (
                <form onSubmit={onSendRegisterOtp}>
                  <div className="ap-field">
                    <label className="ap-label">Full name</label>
                    <input className="ap-input" type="text" placeholder="John Doe"
                      value={regName} onChange={(e) => setRegName(e.target.value)} disabled={loading} />
                  </div>
                  <div className="ap-field">
                    <label className="ap-label">Email address</label>
                    <input className="ap-input" type="email" placeholder="you@example.com"
                      value={regEmail} onChange={(e) => setRegEmail(e.target.value)} disabled={loading} />
                  </div>
                  <div className="ap-field">
                    <label className="ap-label">Password</label>
                    <div className="ap-input-wrap">
                      <input className="ap-input" type={showRegPw ? "text" : "password"} placeholder="Min. 6 characters"
                        value={regPassword} onChange={(e) => setRegPassword(e.target.value)} disabled={loading} />
                      <button type="button" className="ap-eye" onClick={() => setShowRegPw(!showRegPw)}>
                        <i className={`ph ${showRegPw ? "ph-eye" : "ph-eye-slash"}`} />
                      </button>
                    </div>
                  </div>
                  <div className="ap-field">
                    <label className="ap-label">Confirm password</label>
                    <div className="ap-input-wrap">
                      <input className="ap-input" type={showRegCPw ? "text" : "password"} placeholder="Repeat your password"
                        value={regPasswordConfirm} onChange={(e) => setRegPasswordConfirm(e.target.value)} disabled={loading} />
                      <button type="button" className="ap-eye" onClick={() => setShowRegCPw(!showRegCPw)}>
                        <i className={`ph ${showRegCPw ? "ph-eye" : "ph-eye-slash"}`} />
                      </button>
                    </div>
                    <div className="ap-hint">We'll verify your email with a one-time code</div>
                  </div>
                  <button type="submit" className="ap-submit" disabled={loading}>
                    {loading ? "Sending code…" : "Continue →"}
                  </button>
                  <div className="ap-switch">
                    Already have an account?{" "}
                    <button type="button" className="ap-switch-btn" onClick={() => switchMode("login")}>Sign in</button>
                  </div>
                </form>
              )}

              {/* ── REGISTER step 2 (OTP) ── */}
              {mode === "register" && step === 2 && (
                <form onSubmit={onVerifyRegisterOtp}>
                  <div className="ap-otp-notice">
                    <i className="ph ph-envelope-open" style={{ fontSize: 15, flexShrink: 0, marginTop: 1 }} />
                    <span>Code sent to <strong>{otpEmail}</strong></span>
                  </div>
                  <div className="ap-otp-wrap">
                    <input className="ap-otp-input" type="text" placeholder="000000"
                      value={regOtp}
                      onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (v.length <= 6) setRegOtp(v); }}
                      disabled={loading} maxLength={6} />
                    <div className="ap-otp-info">Enter the 6-digit code above</div>
                  </div>
                  <div className="ap-resend">
                    {resendTimer > 0
                      ? <span>Resend in <strong style={{ color: "#111827" }}>{resendTimer}s</strong></span>
                      : <button type="button" className="ap-resend-btn" onClick={handleResend}>Resend code</button>}
                  </div>
                  <button type="submit" className="ap-submit" disabled={loading || regOtp.length !== 6}>
                    {loading ? "Creating account…" : "Verify & Create Account"}
                  </button>
                  <button type="button" className="ap-back" onClick={handleBack} disabled={loading}>← Back to details</button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Account;