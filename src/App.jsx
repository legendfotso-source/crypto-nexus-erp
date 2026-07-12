 import React, { useState, useEffect, useMemo } from "react";

// --- GLOBAL MULTI-COUNTRY DIALING VALIDATION ARCHITECTURE MAP ---
const COUNTRY_DIAL_MATRIX = [
  { code: "CM", name: "Cameroon", prefix: "+237", length: 9, startsWith: ["6"] },
  { code: "NG", name: "Nigeria", prefix: "+234", length: 10, startsWith: ["7", "8", "9"] },
  { code: "GH", name: "Ghana", prefix: "+233", length: 9, startsWith: ["2", "5"] },
  { code: "CI", name: "Ivory Coast", prefix: "+225", length: 10, startsWith: ["0"] },
  { code: "SN", name: "Senegal", prefix: "+221", length: 9, startsWith: ["7"] },
  { code: "KE", name: "Kenya", prefix: "+254", length: 9, startsWith: ["7", "1"] },
  { code: "ZA", name: "South Africa", prefix: "+27", length: 9, startsWith: ["6", "7", "8"] },
  { code: "EG", name: "Egypt", prefix: "+20", length: 10, startsWith: ["1"] },
  { code: "MA", name: "Morocco", prefix: "+212", length: 9, startsWith: ["6", "7"] },
  { code: "DZ", name: "Algeria", prefix: "+213", length: 9, startsWith: ["5", "6", "7"] },
  { code: "FR", name: "France", prefix: "+33", length: 9, startsWith: ["6", "7"] },
  { code: "UK", name: "United Kingdom", prefix: "+44", length: 10, startsWith: ["7"] },
  { code: "US", name: "United States", prefix: "+1", length: 10, startsWith: [] },
  { code: "CA", name: "Canada", prefix: "+1", length: 10, startsWith: [] },
  { code: "DE", name: "Germany", prefix: "+49", length: 10, startsWith: ["1"] },
  { code: "IT", name: "Italy", prefix: "+39", length: 10, startsWith: ["3"] },
  { code: "ES", name: "Spain", prefix: "+34", length: 9, startsWith: ["6", "7"] },
  { code: "AE", name: "United Arab Emirates", prefix: "+971", length: 9, startsWith: ["5"] },
  { code: "SA", name: "Saudi Arabia", prefix: "+966", length: 9, startsWith: ["5"] },
  { code: "IN", name: "India", prefix: "+91", length: 10, startsWith: ["6", "7", "8", "9"] },
  { code: "CN", name: "China", prefix: "+86", length: 11, startsWith: ["1"] },
  { code: "JP", name: "Japan", prefix: "+81", length: 10, startsWith: ["7", "8", "9"] },
  { code: "BR", name: "Brazil", prefix: "+55", length: 11, startsWith: ["9"] },
  { code: "MX", name: "Mexico", prefix: "+52", length: 10, startsWith: ["5"] },
  { code: "AR", name: "Argentina", prefix: "+54", length: 10, startsWith: ["9"] },
  { code: "CO", name: "Colombia", prefix: "+57", length: 10, startsWith: ["3"] },
  { code: "PE", name: "Peru", prefix: "+51", length: 9, startsWith: ["9"] },
  { code: "CH", name: "Switzerland", prefix: "+41", length: 9, startsWith: ["7"] },
  { code: "NL", name: "Netherlands", prefix: "+31", length: 9, startsWith: ["6"] },
  { code: "BE", name: "Belgium", prefix: "+32", length: 9, startsWith: ["4"] },
  { code: "SE", name: "Sweden", prefix: "+46", length: 9, startsWith: ["7"] },
  { code: "NO", name: "Norway", prefix: "+47", length: 8, startsWith: ["4", "9"] },
  { code: "FI", name: "Finland", prefix: "+358", length: 9, startsWith: ["4", "5"] },
  { code: "DK", name: "Denmark", prefix: "+45", length: 8, startsWith: ["2", "3", "4", "5", "6", "7", "8", "9"] },
  { code: "PT", name: "Portugal", prefix: "+351", length: 9, startsWith: ["9"] },
  { code: "GR", name: "Greece", prefix: "+30", length: 10, startsWith: ["6"] },
  { code: "TR", name: "Turkey", prefix: "+90", length: 10, startsWith: ["5"] },
  { code: "RU", name: "Russia", prefix: "+7", length: 10, startsWith: ["9"] },
  { code: "AU", name: "Australia", prefix: "+61", length: 9, startsWith: ["4"] },
  { code: "NZ", name: "New Zealand", prefix: "+64", length: 8, startsWith: ["2"] },
  { code: "SG", name: "Singapore", prefix: "+65", length: 8, startsWith: ["8", "9"] },
  { code: "MY", name: "Malaysia", prefix: "+60", length: 9, startsWith: ["1"] },
  { code: "TH", name: "Thailand", prefix: "+66", length: 9, startsWith: ["6", "8", "9"] },
  { code: "ID", name: "Indonesia", prefix: "+62", length: 10, startsWith: ["8"] },
  { code: "PH", name: "Philippines", prefix: "+63", length: 10, startsWith: ["9"] },
  { code: "VN", name: "Vietnam", prefix: "+84", length: 9, startsWith: ["3", "5", "7", "8", "9"] },
  { code: "PK", name: "Pakistan", prefix: "+92", length: 10, startsWith: ["3"] },
  { code: "BD", name: "Bangladesh", prefix: "+880", length: 10, startsWith: ["1"] },
  { code: "IL", name: "Israel", prefix: "+972", length: 9, startsWith: ["5"] },
  { code: "QA", name: "Qatar", prefix: "+974", length: 8, startsWith: ["3", "5", "6", "7"] }
];

// --- PREMIUM CUSTOM TOAST SYSTEM ---
const ToastContainer = ({ toasts, removeToast }) => (
  <div style={{
    position: "fixed",
    top: "24px",
    right: "24px",
    zIndex: 9999,
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  }}>
    {toasts.map(toast => (
      <div key={toast.id} style={{
        background: "rgba(15, 23, 42, 0.95)",
        border: `1px solid ${toast.type === "error" ? "rgba(239, 68, 68, 0.4)" : "rgba(16, 185, 129, 0.4)"}`,
        backdropFilter: "blur(16px)",
        padding: "16px 20px",
        borderRadius: "14px",
        color: "#fff",
        boxShadow: "0 10px 25px -5px rgba(0,0,0,0.3)",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        minWidth: "300px",
        fontSize: "14px",
        animation: "slideIn 0.3s ease forwards"
      }}>
        <span style={{ color: toast.type === "error" ? "#ef4444" : "#10b981", fontSize: "18px", fontWeight: "bold" }}>
          {toast.type === "error" ? "✕" : "✓"}
        </span>
        <div style={{ flex: 1 }}>{toast.message}</div>
        <button onClick={() => removeToast(toast.id)} style={{
          background: "none",
          border: "none",
          color: "rgba(255,255,255,0.4)",
          cursor: "pointer",
          fontSize: "14px"
        }}>✕</button>
      </div>
    ))}
  </div>
);

export default function CryptoERPApp() {
  // --- STATE ENVIRONMENT ---
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login"); // login | signup
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
  const [googleReady, setGoogleReady] = useState(false);
  
  
  // Deposit Orchestration Modal State
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositForm, setDepositForm] = useState({
    gateway: "Physical Cash",
    amount: "",
    assetType: "FCFA"
  });

  // Authentication Forms
  const [loginForm, setLoginForm] = useState({ email: "", password: "", rememberMe: false });
  const [signUpForm, setSignUpForm] = useState({
    fullName: "", phoneNumber: "", email: "", password: "", confirmPassword: "",
    documentType: "Passport", documentNumber: "", riskTier: "Low Risk", country: "CM"
  });
  const [forgotEmail, setForgotEmail] = useState("");
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, text: "Too Short", color: "#ef4444" });

  // Trading Core State
  const [tradeType, setTradeType] = useState("BUY"); // BUY | SELL
  const [tradeForm, setTradeForm] = useState({
    customerId: "", cryptoCurrency: "USDT", fiatAmount: "", cryptoAmount: "", paymentMethod: "MTN Mobile Money"
  });

  // Live Ecosystem Enterprise Data Ledgers -> UPDATED DEFAULT VALUES TO ZERO
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [treasury, setTreasury] = useState({
    cash: 0, 
    mtn: 0, 
    orange: 0, 
    usdt: 0, 
    btc: 0, 
    eth: 0
  });
  const [admins, setAdmins] = useState(() => {
    const stored = localStorage.getItem("cryptoly_admins");
    return stored ? JSON.parse(stored) : [{
      id: "ADMIN-01",
      name: "Primary Admin",
      email: "azerty237@gmail.com",
      password: "Azerty237@",
      role: "admin"
    }];
  });
  const [adminForm, setAdminForm] = useState({ fullName: "", email: "", password: "" });

  const isAdmin = user?.role === "admin";

  // Filters & Optimization State Variables
  const [txSearch, setTxSearch] = useState("");
  const [txFilter, setTxFilter] = useState("ALL");
  const [custSearch, setCustSearch] = useState("");

  // System Fixed Conversion Baseline Metrics
  const [rates, setRates] = useState({ USDT: 650, BTC: 42000000, ETH: 2200000 });

  // --- COMPONENT INITIALIZATION MATRIX ---
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
      @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes slideIn { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
      input:focus, select:focus { outline: none; border-color: #3b82f6 !important; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.18) !important; }
      .premium-hover:hover { background: rgba(255, 255, 255, 0.1) !important; transform: translateY(-3px); transition: all 0.2s ease; }
      .premium-button:hover { transform: translateY(-1px); filter: brightness(1.06); }
      .dashboard-row:hover { transform: translateY(-2px); background: rgba(255,255,255,0.06); }
      table tbody tr:hover { background: rgba(59, 130, 246, 0.06); }
    `;
    document.head.appendChild(styleSheet);

    // Sync state architectures safely via localStorage
    const storedCustomers = localStorage.getItem("cryptoly_customers");
    const storedTx = localStorage.getItem("cryptoly_transactions");
    const storedTreasury = localStorage.getItem("cryptoly_treasury");
    const sessionUser = localStorage.getItem("cryptoly_session");

    if (storedCustomers) {
      const loaded = JSON.parse(storedCustomers).map(c => ({
        ...c,
        balances: c.balances || { cash: 0, mtn: 0, orange: 0, usdt: 0, btc: 0, eth: 0 }
      }));
      setCustomers(loaded);
      localStorage.setItem("cryptoly_customers", JSON.stringify(loaded));
    } else {
      const sampleCust = [
        { id: "CUST-8831", name: "Amadou Diallo", email: "diallo@domain.cm", phone: "+237 677 12 34 56", country: "Cameroon", tier: "Low Risk", status: "Verified", balances: { cash: 0, mtn: 0, orange: 0, usdt: 0, btc: 0, eth: 0 } },
        { id: "CUST-4102", name: "Claire Ngo", email: "claire@domain.com", phone: "+237 699 88 77 66", country: "Cameroon", tier: "Medium Risk", status: "Pending", balances: { cash: 0, mtn: 0, orange: 0, usdt: 0, btc: 0, eth: 0 } }
      ];
      setCustomers(sampleCust);
      localStorage.setItem("cryptoly_customers", JSON.stringify(sampleCust));
    }

    if (storedTx) setTransactions(JSON.parse(storedTx));
    else {
      const sampleTx = [
        { id: "TX-1002", customer: "Amadou Diallo", type: "BUY", asset: "USDT", fiatAmount: 650000, cryptoAmount: 1000, method: "MTN Mobile Money", date: "2026-07-10 14:22" },
        { id: "TX-1001", customer: "Claire Ngo", type: "SELL", asset: "BTC", fiatAmount: 4200000, cryptoAmount: 0.1, method: "Physical Cash", date: "2026-07-09 11:05" }
      ];
      setTransactions(sampleTx);
      localStorage.setItem("cryptoly_transactions", JSON.stringify(sampleTx));
    }

    if (storedTreasury) setTreasury(JSON.parse(storedTreasury));

    const storedAdmins = localStorage.getItem("cryptoly_admins");
    if (!storedAdmins) {
      localStorage.setItem("cryptoly_admins", JSON.stringify(admins));
    }

    if (sessionUser) {
      const sessionData = JSON.parse(sessionUser);
      if (!sessionData.role) {
        const matchedAdmin = admins.some(a => a.email.toLowerCase() === sessionData.email.toLowerCase());
        sessionData.role = matchedAdmin ? "admin" : "customer";
      }
      setUser(sessionData);
    }
  }, []);

  // --- GOOGLE IDENTITY SERVICES INTEGRATION ---
  const decodeJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      return {};
    }
  };

  useEffect(() => {
    const clientId = (GOOGLE_CLIENT_ID || '').trim();
    if (!clientId) {
      setGoogleReady(false);
      return;
    }

    const handleGoogleCallback = (resp) => {
      if (!resp || !resp.credential) {
        showToast('Google authentication failed.', 'error');
        return;
      }
      const payload = decodeJwt(resp.credential);
      const activeSession = {
        name: payload.name || payload.email || 'Google User',
        email: payload.email,
        picture: payload.picture,
        id: payload.sub,
        status: 'Verified'
      };
      setUser(activeSession);
      localStorage.setItem('cryptoly_session', JSON.stringify(activeSession));
      showToast(`Signed in as ${payload.email}`);
    };

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      try {
        if (window.google && window.google.accounts && window.google.accounts.id) {
          window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: handleGoogleCallback });
          setGoogleReady(true);
        }
      } catch (e) {
        console.error('Google Identity init error', e);
        setGoogleReady(false);
      }
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
      setGoogleReady(false);
    };
  }, []);

  const handleGoogleButton = () => {
    const clientId = (GOOGLE_CLIENT_ID || '').trim();
    if (!clientId) {
      showToast('Google Client ID is not configured. Set VITE_GOOGLE_CLIENT_ID in your environment.', 'error');
      return;
    }
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.prompt();
    } else {
      showToast('Google Identity is loading. Please wait a moment and try again.', 'error');
    }
  };

  // --- GLOBAL TOAST SYSTEM TRIGGER ---
  const showToast = (message, type = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  };
  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  // --- COMPREHENSIVE PHONE NUMBER VALIDATOR ENGINE ---
  const validatePhoneNumber = (phone, countryCode) => {
    const rules = COUNTRY_DIAL_MATRIX.find(c => c.code === countryCode);
    if (!rules) return { valid: false, error: "Unsupported country platform context chosen." };

    // Strip everything except raw numbers
    const cleanDigits = phone.replace(/\D/g, "");

    if (cleanDigits.length !== rules.length) {
      return { valid: false, error: `Invalid length. ${rules.name} requires exactly ${rules.length} numeric digits.` };
    }

    if (rules.startsWith.length > 0) {
      const matchPrefix = rules.startsWith.some(prefix => cleanDigits.startsWith(prefix));
      if (!matchPrefix) {
        return { valid: false, error: `${rules.name} configuration terminal numbers must begin with: ${rules.startsWith.join(", ")}` };
      }
    }

    return { valid: true, completePhone: `${rules.prefix} ${cleanDigits.replace(/(\d{3})(?=\d)/g, '$1 ')}` };
  };

  // --- PASSWORD STRENGTH SCORE MONITOR ---
  const checkPasswordStrength = (pass) => {
    if (!pass) return setPasswordStrength({ score: 0, text: "Too Short", color: "#ef4444" });
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    let label = "Weak";
    let color = "#ef4444";
    if (score === 2) { label = "Medium"; color = "#f59e0b"; }
    if (score === 3) { label = "Strong"; color = "#10b981"; }
    if (score === 4) { label = "Very Strong"; color = "#06b6d4"; }

    setPasswordStrength({ score, text: label, color });
  };

  // --- DEPOSIT LIQUIDITY EXECUTION ENGINE ---
  const handleExecuteDeposit = (e) => {
    e.preventDefault();
    const amt = parseFloat(depositForm.amount);
    if (!amt || amt <= 0) {
      showToast("Please integrate a valid active deposit configuration threshold.", "error");
      return;
    }

    let updatedTreasury = { ...treasury };
    const isCustomerDeposit = user?.role === "customer";
    let assetLabel = depositForm.assetType === "FCFA" ? "FIAT INBOUND" : depositForm.assetType;
    let fiatValue = 0;
    let cryptoAmount = 0;

    if (isCustomerDeposit) {
      const custIndex = customers.findIndex(c => c.email.toLowerCase() === user.email.toLowerCase());
      if (custIndex >= 0) {
        const updatedCustomers = [...customers];
        const balances = { ...updatedCustomers[custIndex].balances };

        if (depositForm.assetType === "FCFA") {
          if (depositForm.gateway === "Physical Cash") balances.cash += amt;
          else if (depositForm.gateway === "MTN Mobile Money") balances.mtn += amt;
          else if (depositForm.gateway === "Orange Money") balances.orange += amt;
          fiatValue = amt;
        } else if (depositForm.assetType === "BTC") {
          balances.btc += amt;
          cryptoAmount = amt;
        } else if (depositForm.assetType === "ETH") {
          balances.eth += amt;
          cryptoAmount = amt;
        }

        updatedCustomers[custIndex] = { ...updatedCustomers[custIndex], balances };
        setCustomers(updatedCustomers);
        localStorage.setItem("cryptoly_customers", JSON.stringify(updatedCustomers));
      }
    } else {
      if (depositForm.assetType === "FCFA") {
        if (depositForm.gateway === "Physical Cash") updatedTreasury.cash += amt;
        else if (depositForm.gateway === "MTN Mobile Money") updatedTreasury.mtn += amt;
        else if (depositForm.gateway === "Orange Money") updatedTreasury.orange += amt;
        fiatValue = amt;
      } else if (depositForm.assetType === "BTC") {
        updatedTreasury.btc += amt;
        cryptoAmount = amt;
      } else if (depositForm.assetType === "ETH") {
        updatedTreasury.eth += amt;
        cryptoAmount = amt;
      }

      setTreasury(updatedTreasury);
      localStorage.setItem("cryptoly_treasury", JSON.stringify(updatedTreasury));
    }

    const newTx = {
      id: "DEP-" + Math.floor(1000 + Math.random() * 9000),
      customer: user.name,
      type: "BUY",
      asset: assetLabel,
      fiatAmount: fiatValue,
      cryptoAmount,
      method: depositForm.gateway,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    const finalTx = [newTx, ...transactions];
    setTransactions(finalTx);
    localStorage.setItem("cryptoly_transactions", JSON.stringify(finalTx));

    showToast(`Successfully deposited ${depositForm.assetType === 'FCFA' ? amt.toLocaleString() + ' FCFA' : amt + ' ' + depositForm.assetType} to ${depositForm.gateway}.`);
    setDepositForm(prev => ({ ...prev, amount: "" }));
    setShowDepositModal(false);
  };

  // --- SECURE SYSTEM AUTHENTICATION LOGIC ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      showToast("All validation fields must pass security validation parameters.", "error");
      return;
    }
    const matched = customers.find(c => c.email.toLowerCase() === loginForm.email.toLowerCase());
    const adminMatch = admins.find(a => a.email.toLowerCase() === loginForm.email.toLowerCase() && a.password === loginForm.password);
    if (adminMatch || matched) {
      const activeSession = {
        name: adminMatch ? adminMatch.name : matched.name,
        email: loginForm.email,
        role: adminMatch ? "admin" : "customer",
        tier: matched ? matched.tier : "Tier 3 Admin Node",
        id: adminMatch ? adminMatch.id : matched.id,
        status: "Verified"
      };
      setUser(activeSession);
      if (loginForm.rememberMe) localStorage.setItem("cryptoly_session", JSON.stringify(activeSession));
      showToast("Ecosystem security layer clear. Terminal workspace accessible.");
    } else {
      showToast("Access key or identity parameter vector missing.", "error");
    }
  };

  const handleAddAdmin = (e) => {
    e.preventDefault();
    const { fullName, email, password } = adminForm;
    if (!fullName || !email || !password) {
      showToast("Admin creation requires name, email and password.", "error");
      return;
    }
    if (admins.some(a => a.email.toLowerCase() === email.toLowerCase())) {
      showToast("An admin already exists with that email.", "error");
      return;
    }

    const newAdmin = {
      id: "ADMIN-" + Math.floor(1000 + Math.random() * 9000),
      name: fullName,
      email,
      password,
      role: "admin"
    };

    const updatedAdmins = [...admins, newAdmin];
    setAdmins(updatedAdmins);
    localStorage.setItem("cryptoly_admins", JSON.stringify(updatedAdmins));
    setAdminForm({ fullName: "", email: "", password: "" });
    showToast("Admin successfully added.");
  };

  const handleRemoveAdmin = (id) => {
    const updatedAdmins = admins.filter(admin => admin.id !== id);
    setAdmins(updatedAdmins);
    localStorage.setItem("cryptoly_admins", JSON.stringify(updatedAdmins));
    showToast("Admin removed from the system.");
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const { fullName, email, password, confirmPassword, phoneNumber, country, riskTier } = signUpForm;
    if (!fullName || !email || !password || !phoneNumber) {
      showToast("All functional sign-up constraints are required.", "error");
      return;
    }
    if (password !== confirmPassword) {
      showToast("Password integrity mismatch confirmation verification failed.", "error");
      return;
    }

    // Run dynamic international country network phone line validator rules
    const phoneCheck = validatePhoneNumber(phoneNumber, country);
    if (!phoneCheck.valid) {
      showToast(phoneCheck.error, "error");
      return;
    }

    const selectedCountryName = COUNTRY_DIAL_MATRIX.find(c => c.code === country)?.name || country;
    const assignedId = "CUST-" + Math.floor(1000 + Math.random() * 9000);
    const updatedCustomers = [...customers, {
      id: assignedId,
      name: fullName,
      email,
      phone: phoneCheck.completePhone,
      country: selectedCountryName,
      tier: riskTier,
      status: "Verified",
      balances: { cash: 0, mtn: 0, orange: 0, usdt: 0, btc: 0, eth: 0 }
    }];

    setCustomers(updatedCustomers);
    localStorage.setItem("cryptoly_customers", JSON.stringify(updatedCustomers));

    const activeSession = { name: fullName, email, role: "customer", tier: riskTier, id: assignedId, status: "Verified" };
    setUser(activeSession);
    if (loginForm.rememberMe) localStorage.setItem("cryptoly_session", JSON.stringify(activeSession));
    showToast("Ecosystem entity architecture configured safely.");
  };

  const handleLogout = () => {
    localStorage.removeItem("cryptoly_session");
    setUser(null);
    showToast("Ecosystem node terminal safely closed.");
  };

  // --- TRADING HUB OPERATIONS ENGINE CALCULATIONS ---
  const handleAmountChange = (val, inputType) => {
    const rate = rates[tradeForm.cryptoCurrency];
    if (inputType === "fiat") {
      setTradeForm(prev => ({
        ...prev,
        fiatAmount: val,
        cryptoAmount: val ? (parseFloat(val) / rate).toFixed(6) : ""
      }));
    } else {
      setTradeForm(prev => ({
        ...prev,
        cryptoAmount: val,
        fiatAmount: val ? (parseFloat(val) * rate).toFixed(0) : ""
      }));
    }
  };

  const handleRateChange = (asset, value) => {
    const parsed = parseFloat(value);
    if (!isNaN(parsed)) {
      setRates(prev => ({ ...prev, [asset]: parsed }));
    }
  };

  const executeTransaction = (e) => {
    e.preventDefault();
    const { customerId, cryptoCurrency, fiatAmount, cryptoAmount, paymentMethod } = tradeForm;
    if (!customerId || !fiatAmount || !cryptoAmount) {
      showToast("Functional transaction criteria parameter inputs are missing.", "error");
      return;
    }

    const targetCustomer = customers.find(c => c.id === customerId || c.name.toLowerCase().includes(customerId.toLowerCase()));
    if (!targetCustomer) {
      showToast("Target client entity configuration lookup signature fails.", "error");
      return;
    }

    const numFiat = parseFloat(fiatAmount);
    const numCrypto = parseFloat(cryptoAmount);

    let updatedTreasury = { ...treasury };
    const pMethodKey = paymentMethod === "MTN Mobile Money" ? "mtn" : paymentMethod === "Orange Money" ? "orange" : "cash";
    const cryptoKey = cryptoCurrency.toLowerCase();

    if (tradeType === "BUY") {
      if (updatedTreasury[cryptoKey] < numCrypto) {
        showToast("System liquidity depth layer cannot support asset delivery weight.", "error");
        return;
      }
      updatedTreasury[pMethodKey] += numFiat;
      updatedTreasury[cryptoKey] -= numCrypto;
    } else {
      if (updatedTreasury[pMethodKey] < numFiat) {
        showToast("System fiat liquidity node cannot fulfill trade deployment clearance.", "error");
        return;
      }
      updatedTreasury[pMethodKey] -= numFiat;
      updatedTreasury[cryptoKey] += numCrypto;
    }

    const newTx = {
      id: "TX-" + Math.floor(1000 + Math.random() * 9000),
      customer: targetCustomer.name,
      type: tradeType,
      asset: cryptoCurrency,
      fiatAmount: numFiat,
      cryptoAmount: numCrypto,
      method: paymentMethod,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    const finalTx = [newTx, ...transactions];
    setTransactions(finalTx);
    setTreasury(updatedTreasury);

    localStorage.setItem("cryptoly_transactions", JSON.stringify(finalTx));
    localStorage.setItem("cryptoly_treasury", JSON.stringify(updatedTreasury));

    showToast(`Cryptoly Node Order Sequence ${newTx.id} securely executed.`);
    setTradeForm({ customerId: "", cryptoCurrency: "USDT", fiatAmount: "", cryptoAmount: "", paymentMethod: "MTN Mobile Money" });
  };

  // --- COMPILATION LIVE ADAPTIVE MEMOIZATION ARRAYS ---
  const customerBalances = useMemo(() => {
    if (user?.role !== "customer") return null;
    const found = customers.find(c => c.email.toLowerCase() === user.email.toLowerCase());
    return found?.balances || { cash: 0, mtn: 0, orange: 0, usdt: 0, btc: 0, eth: 0 };
  }, [user, customers]);

  const balanceSource = user?.role === "customer" ? customerBalances || { cash: 0, mtn: 0, orange: 0, usdt: 0, btc: 0, eth: 0 } : treasury;

  const totalFiatValue = useMemo(() => {
    return balanceSource.cash + balanceSource.mtn + balanceSource.orange;
  }, [balanceSource]);

  const totalCryptoFiatValue = useMemo(() => {
    return (balanceSource.usdt * rates.USDT) + (balanceSource.btc * rates.BTC) + (balanceSource.eth * rates.ETH);
  }, [balanceSource, rates]);

  const filteredTx = useMemo(() => {
    return transactions.filter(t => {
      if (user?.role === "customer" && t.customer.toLowerCase() !== user.name.toLowerCase()) {
        return false;
      }
      const matchSearch = t.customer.toLowerCase().includes(txSearch.toLowerCase()) || t.id.includes(txSearch);
      const matchType = txFilter === "ALL" || t.type === txFilter;
      return matchSearch && matchType;
    });
  }, [transactions, txSearch, txFilter, user]);

  const filteredCust = useMemo(() => {
    return customers.filter(c => c.name.toLowerCase().includes(custSearch.toLowerCase()) || c.id.includes(custSearch));
  }, [customers, custSearch]);

  // --- MASTER GLASSMORPHISM STYLING CONFIGURATION SCHEMES ---
  const glassStyle = {
    background: "linear-gradient(180deg, rgba(15, 23, 42, 0.82), rgba(12, 18, 35, 0.72))",
    backdropFilter: "blur(28px)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "24px",
    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.25)",
    transition: "all 0.3s ease"
  };

  const inputStyle = {
    background: "rgba(15, 23, 42, 0.75)",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    borderRadius: "14px",
    padding: "14px 16px",
    color: "#e2e8f0",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box",
    transition: "all 0.2s ease",
    boxShadow: "inset 0 1px 1px rgba(255,255,255,0.04)"
  };

  const googleButtonStyle = {
    width: "100%",
    padding: "14px",
    background: "rgba(255, 255, 255, 0.06)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    borderRadius: "14px",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    marginBottom: "24px",
    transition: "background 0.2s ease, transform 0.2s ease",
    boxShadow: "0 12px 30px rgba(0, 0, 0, 0.15)"
  };

  const googleIconStyle = {
    width: "18px",
    height: "18px"
  };

  const rateInputStyle = {
    ...inputStyle,
    background: "rgba(15, 23, 42, 0.85)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    marginLeft: "12px",
    width: "130px"
  };

  const btnPremium = {
    background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
    color: "#fff",
    border: "1px solid rgba(59, 130, 246, 0.28)",
    borderRadius: "16px",
    padding: "14px 24px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 18px 40px rgba(37, 99, 235, 0.18)",
    transition: "all 0.2s ease"
  };

  // --- GATEWAY CHECK: VIEW RENDER FOR AUTH INTERFACE ---
  if (!user) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top right, #1e293b, #090d16)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        color: "#f8fafc"
      }}>
        <ToastContainer toasts={toasts} removeToast={removeToast} />

        <div style={{ ...glassStyle, width: "100%", maxWidth: "460px", padding: "40px", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", animation: "fadeIn 0.5s ease" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "linear-gradient(135deg, #3b67f6, #6611d4)", padding: "12px 24px", borderRadius: "16px", marginBottom: "16px", boxShadow: "0 8px 30px rgba(29,78,216,0.35)" }}>
              <span style={{ fontWeight: "900", fontSize: "24px", letterSpacing: "2px", color: "#fff", cursor: "pointer" }}>CRYPTOLY</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", margin: "4px 0 0 0" }}> Digital Asset Management Suite</p>
          </div>

          

          <button onClick={handleGoogleButton} style={googleButtonStyle}>
            <svg style={googleIconStyle} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          <div id="g_id_signin" style={{ display: 'none', width: '100%' }}></div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', color: 'rgba(255,255,255,0.2)', fontSize: '11px', letterSpacing: '1px' }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }}></div>
            OR SIGN IN VIA LOCAL OPERATIONS BRIDGE
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.08)" }}></div>
          </div>

          {authMode === "login" ? (
            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Email Address</label>
                <input type="email" style={inputStyle} value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })} placeholder="operator@gmail.com" />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Password</label>
                <input type="password" style={inputStyle} value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })} placeholder="••••••••••••" />
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                  <input type="checkbox" checked={loginForm.rememberMe} onChange={e => setLoginForm({ ...loginForm, rememberMe: e.target.checked })} style={{ accentColor: "#2563eb" }} />
                  Remember password
                </label>
                <span onClick={() => setShowForgotModal(true)} style={{ color: "#3b82f6", cursor: "pointer" }}>Forgot Password?</span>
              </div>

              <button type="submit" style={{ ...btnPremium, marginTop: "12px" }}>Log in</button>
              <p style={{ textAlign: "center", fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: "12px 0 0 0" }}>
                Don't have an account? <span onClick={() => setAuthMode("signup")} style={{ color: "#3b82f6", fontWeight: "600", cursor: "pointer" }}>Sign up</span>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSignUp} style={{ display: "flex", flexDirection: "column", gap: "16px", maxHeight: "60vh", overflowY: "auto", paddingRight: "4px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>User name</label>
                <input type="text" style={inputStyle} value={signUpForm.fullName} onChange={e => setSignUpForm({ ...signUpForm, fullName: e.target.value })} placeholder="John Doe" />
              </div>

              {/* DYNAMIC INTERNATIONAL COUNTRY SELECT ROUTING LAYER */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>Country</label>
                  <select style={inputStyle} value={signUpForm.country} onChange={e => setSignUpForm({ ...signUpForm, country: e.target.value })}>
                    {COUNTRY_DIAL_MATRIX.map(c => (
                      <option key={c.code} value={c.code}>{c.name} ({c.prefix})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>PhoneNumber</label>
                  <input type="text" style={inputStyle} value={signUpForm.phoneNumber} onChange={e => setSignUpForm({ ...signUpForm, phoneNumber: e.target.value })} placeholder="677123456" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>Email Address</label>
                  <input type="email" style={inputStyle} value={signUpForm.email} onChange={e => setSignUpForm({ ...signUpForm, email: e.target.value })} placeholder="john@cryptoly.com" />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>Password</label>
                  <input type="password" style={inputStyle} value={signUpForm.password} onChange={e => {
                    setSignUpForm({ ...signUpForm, password: e.target.value });
                    checkPasswordStrength(e.target.value);
                  }} placeholder="••••••••" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>confirmPassword</label>
                  <input type="password" style={inputStyle} value={signUpForm.confirmPassword} onChange={e => setSignUpForm({ ...signUpForm, confirmPassword: e.target.value })} placeholder="••••••••" />
                </div>
              </div>

              {signUpForm.password && (
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "10px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", marginBottom: "4px" }}>
                    <span>Cipher Strength Weight Metrology:</span>
                    <span style={{ color: passwordStrength.color, fontWeight: "bold" }}>{passwordStrength.text}</span>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.1)", height: "4px", borderRadius: "2px" }}>
                    <div style={{ background: passwordStrength.color, height: "100%", width: `${(passwordStrength.score / 4) * 100}%`, transition: "all 0.3s" }}></div>
                  </div>
                </div>
              )}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>ID documentType</label>
                  <select style={inputStyle} value={signUpForm.documentType} onChange={e => setSignUpForm({ ...signUpForm, documentType: e.target.value })}>
                    <option value="Passport">Passport Architecture</option>
                    <option value="National ID">National Security Identification Card</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "4px" }}>ID documentNumber</label>
                  <input type="text" style={inputStyle} value={signUpForm.documentNumber} onChange={e => setSignUpForm({ ...signUpForm, documentNumber: e.target.value })} placeholder="N° 9918A" />
                </div>
              </div>

              <button type="submit" style={{ ...btnPremium, marginTop: "8px" }}>Sign up</button>
              <p style={{ textAlign: "center", fontSize: "14px", color: "rgba(255,255,255,0.5)", margin: 0 }}>
                Already have an account? <span onClick={() => setAuthMode("login")} style={{ color: "#3b82f6", fontWeight: "600", cursor: "pointer" }}>login</span>
              </p>
            </form>
          )}
        </div>

        {/* Password Recovery Institutional Modal */}
        {showForgotModal && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10000 }}>
            <div style={{ ...glassStyle, width: "100%", maxWidth: "400px", padding: "30px", background: "#0f172a" }}>
              <h3 style={{ marginTop: 0, marginBottom: "12px", fontSize: "18px" }}>Initiate Cryptographic Key Recovery</h3>
              <input type="email" style={inputStyle} value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="operator@cryptoly.com" />
              <div style={{ display: "flex", gap: "12px", marginTop: "24px", justifyContent: "flex-end" }}>
                <button onClick={() => setShowForgotModal(false)} style={{ padding: "10px 16px", background: "none", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#fff", cursor: "pointer" }}>Abort Sequence</button>
                <button onClick={() => { showToast("Ecosystem security recovery instructions dispatched to endpoint."); setShowForgotModal(false); }} style={btnPremium}>Deploy Payload</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- COMPREHENSIVE ERP INTERFACE MAIN WORKSPACE ENVIRONMENT ---
  return (
    <div style={{
      minHeight: "100vh", color: "#f8fafc", fontFamily: "system-ui, -apple-system, sans-serif",
      background: "radial-gradient(circle at top left, rgba(59, 130, 246, 0.14), transparent 28%), radial-gradient(circle at bottom right, rgba(16, 185, 129, 0.1), transparent 22%), #060b16",
      display: "grid", gridTemplateColumns: isSidebarCollapsed ? "80px 1fr" : "280px 1fr", transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
    }}>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* --- MASTER NAVIGATION SIDEBAR SUITE --- */}
      <aside style={{
        background: "linear-gradient(180deg, rgba(8, 15, 30, 0.96), rgba(6, 10, 18, 0.96))", borderRight: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(32px)",
        display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "24px 18px", position: "sticky", top: 0, height: "100vh", boxSizing: "border-box"
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: isSidebarCollapsed ? "center" : "space-between", marginBottom: "36px", padding: "0 8px" }}>
            {!isSidebarCollapsed && (
              <div>
                <span style={{ fontWeight: "900", fontSize: "22px", letterSpacing: "1px", background: "linear-gradient(135deg, #60a5fa, #0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  CRYPTOLY
                </span>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.45)", marginTop: "6px", letterSpacing: "0.08em" }}>Premium Finance Dashboard</div>
              </div>
            )}
            <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", color: "#fff", width: "36px", height: "36px", cursor: "pointer", boxShadow: "0 8px 18px rgba(0,0,0,0.18)"
            }}>{isSidebarCollapsed ? "→" : "←"}</button>
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {[
              { name: "Dashboard", icon: "📊" },
              { name: "Operations Hub", icon: "⚡" },
              { name: "Treasury Matrix", icon: "🏦" },
              ...(isAdmin ? [
                { name: "Customers", icon: "👥" },
                { name: "Ecosystem Analytics", icon: "📈" },
                { name: "Financial Report", icon: "💼" },
                { name: "Admin Management", icon: "🛠️" }
              ] : [])
            ].map(item => {
              const active = activeTab === item.name;
              return (
                <div key={item.name} onClick={() => setActiveTab(item.name)} style={{
                  display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", borderRadius: "16px", cursor: "pointer",
                  background: active ? "linear-gradient(135deg, rgba(37,99,235,0.16), rgba(59,130,246,0.08))" : "rgba(255,255,255,0.02)", color: active ? "#fff" : "rgba(255,255,255,0.72)",
                  borderLeft: active ? "4px solid #3b82f6" : "4px solid transparent", fontWeight: active ? "700" : "500", justifyContent: isSidebarCollapsed ? "center" : "flex-start", transition: "all 0.2s ease",
                  boxShadow: active ? "0 16px 30px rgba(37, 99, 235, 0.12)" : "none"
                }} title={item.name}>
                  <span style={{ fontSize: "18px" }}>{item.icon}</span>
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </div>
              );
            })}
          </nav>
        </div>

        <div style={{ background: isSidebarCollapsed ? "transparent" : "rgba(255,255,255,0.02)", border: isSidebarCollapsed ? "none" : "1px solid rgba(255,255,255,0.05)", padding: isSidebarCollapsed ? "4px" : "14px", borderRadius: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {!isSidebarCollapsed && (
            <div>
              <div style={{ fontWeight: "600", fontSize: "14px" }}>{user.name}</div>
              <div style={{ fontSize: "11px", color: "#10b981", marginTop: "2px" }}>● Terminal Link Active</div>
            </div>
          )}
          <button onClick={handleLogout} style={{ width: "100%", background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)", borderRadius: "8px", color: "#ef4444", padding: "8px", cursor: "pointer", fontSize: "12px" }}>
            {isSidebarCollapsed ? "✕" : "Sever Session Connection"}
          </button>
        </div>
      </aside>

      {/* --- WORKSPACE PANEL --- */}
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <header style={{
          background: "rgba(6, 10, 18, 0.9)", borderBottom: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(28px)", padding: "24px 32px",
          display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 999
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "700" }}>{activeTab}</h2>
            <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>Cryptoly Operational Core Node Infrastructure</div>
          </div>
          
          {/* Global Action Tools */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <button onClick={() => setShowDepositModal(true)} style={{
              background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "#fff", border: "none", borderRadius: "10px", padding: "10px 18px", fontSize: "13px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 12px rgba(16,185,129,0.2)"
            }}>
              📥 Inbound Deposit Protocol
            </button>
            <div style={{ background: "rgba(37, 99, 235, 0.1)", border: "1px solid rgba(37,99,235,0.2)", padding: "8px 14px", borderRadius: "10px", fontSize: "12px", fontWeight: "bold", color: "#3b82f6" }}>
              🔒 CORE NODE ACTIVE
            </div>
          </div>
        </header>

        {/* --- DYNAMIC SUB-WORKSPACE CONTEXTUAL ROUTING MATRIX VIEWS --- */}
        <main style={{ padding: "32px", flex: 1, display: "flex", flexDirection: "column", gap: "32px" }}>
          
          {/* TAB SYSTEM RENDER VIEW 1: DYNAMIC DASHBOARD CONSOLE */}
          {activeTab === "Dashboard" && (
            <>
              {/* INTEGRATED REFINED TREASURY HOME LAYER MODULES */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "600", color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.5px" }}>Ecosystem Treasury Core Asset Infrastructure Overview</h3>
                  <span style={{ fontSize: "13px", color: "#3b82f6" }}>Dynamic Live Ledger Evaluation Matrix</span>
                </div>
                
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
                  <div style={{ ...glassStyle, padding: "22px" }} className="premium-hover">
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>Physical Cash Desk Vault</div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", margin: "10px 0 0 0", color: "#fff" }}>{balanceSource.cash.toLocaleString()} FCFA</h2>
                  </div>
                  <div style={{ ...glassStyle, padding: "22px" }} className="premium-hover">
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>MTN Mobile Money Liquidity Node</div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", margin: "10px 0 0 0", color: "#3b82f6" }}>{balanceSource.mtn.toLocaleString()} FCFA</h2>
                  </div>
                  <div style={{ ...glassStyle, padding: "22px" }} className="premium-hover">
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>Orange Money Channel Reserve Node</div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", margin: "10px 0 0 0", color: "#ff6b00" }}>{balanceSource.orange.toLocaleString()} FCFA</h2>
                  </div>
                  <div style={{ ...glassStyle, padding: "22px" }} className="premium-hover">
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>USDT Ledger Matrix Weight</div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", margin: "10px 0 0 0", color: "#10b981" }}>{balanceSource.usdt.toLocaleString()} <span style={{ fontSize: "14px" }}>USDT</span></h2>
                  </div>
                  <div style={{ ...glassStyle, padding: "22px" }} className="premium-hover">
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>Bitcoin Core Token Allocation</div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", margin: "10px 0 0 0", color: "#f59e0b" }}>{balanceSource.btc} <span style={{ fontSize: "14px" }}>BTC</span></h2>
                  </div>
                  <div style={{ ...glassStyle, padding: "22px" }} className="premium-hover">
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>Ethereum Layer Infrastructure Allocation</div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", margin: "10px 0 0 0", color: "#6366f1" }}>{balanceSource.eth} <span style={{ fontSize: "14px" }}>ETH</span></h2>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
                  <div style={{ ...glassStyle, padding: "20px", background: "linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(0,0,0,0) 100%)" }}>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>Aggregated Liquid Fiat Vault Depth</div>
                    <div style={{ fontSize: "26px", fontWeight: "800", marginTop: "8px" }}>{totalFiatValue.toLocaleString()} FCFA</div>
                  </div>
                  <div style={{ ...glassStyle, padding: "20px", background: "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(0,0,0,0) 100%)" }}>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>Pegged Crypto Vault Value Equivalency</div>
                    <div style={{ fontSize: "26px", fontWeight: "800", marginTop: "8px", color: "#10b981" }}>~{totalCryptoFiatValue.toLocaleString()} FCFA</div>
                  </div>
                </div>
              </div>

              {/* Transaction Stream Operational Table Ledger View */}
              <div style={{ ...glassStyle, padding: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <h3 style={{ margin: 0, fontSize: "16px" }}>Immutable Core Node Transaction Ledger Stream</h3>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {["ALL", "BUY", "SELL"].map(mode => (
                      <button key={mode} onClick={() => setTxFilter(mode)} style={{
                        padding: "6px 12px", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.08)",
                        background: txFilter === mode ? "#2563eb" : "rgba(255,255,255,0.03)", color: "#fff", cursor: "pointer", fontSize: "11px"
                      }}>{mode}</button>
                    ))}
                  </div>
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
                        <th style={{ textAlign: "left", padding: "12px" }}>Reference Token ID</th>
                        <th style={{ textAlign: "left", padding: "12px" }}>Ecosystem Participant</th>
                        <th style={{ textAlign: "left", padding: "12px" }}>Operational Vector</th>
                        <th style={{ textAlign: "left", padding: "12px" }}>Asset Volume Delivery</th>
                        <th style={{ textAlign: "left", padding: "12px" }}>Gateway Mechanism</th>
                        <th style={{ textAlign: "right", padding: "12px" }}>Fiat Equivalent Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTx.map(tx => (
                        <tr key={tx.id} className="dashboard-row" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                          <td style={{ padding: "12px", fontWeight: "bold", color: "#3b82f6" }}>{tx.id}</td>
                          <td style={{ padding: "12px" }}>{tx.customer}</td>
                          <td style={{ padding: "12px" }}>
                            <span style={{
                              padding: "3px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "bold",
                              background: tx.type === "BUY" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.15)",
                              color: tx.type === "BUY" ? "#10b981" : "#ef4444"
                            }}>{tx.type}</span>
                          </td>
                          <td style={{ padding: "12px" }}>{tx.cryptoAmount} {tx.asset}</td>
                          <td style={{ padding: "12px", color: "rgba(255,255,255,0.6)" }}>{tx.method}</td>
                          <td style={{ padding: "12px", textAlign: "right", fontWeight: "600" }}>{tx.fiatAmount.toLocaleString()} FCFA</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* TAB SYSTEM RENDER VIEW 2: CLIENT REGISTRY */}
          {activeTab === "Customers" && (
            <div style={{ ...glassStyle, padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <h3 style={{ margin: 0, fontSize: "18px" }}>Ecosystem Verified Customers Manifest</h3>
                <input type="text" placeholder="Isolate stakeholder profile arrays..." style={{ ...inputStyle, width: "320px" }} value={custSearch} onChange={e => setCustSearch(e.target.value)} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
                {filteredCust.map(cust => (
                  <div key={cust.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "14px", padding: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                      <div>
                        <h4 style={{ margin: 0, fontSize: "16px" }}>{cust.name}</h4>
                        <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>{cust.id} | {cust.country}</span>
                      </div>
                      <span style={{ padding: "4px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: "bold", background: "rgba(16,185,129,0.15)", color: "#10b981" }}>{cust.status}</span>
                    </div>
                    <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", display: "flex", flexDirection: "column", gap: "4px" }}>
                      <div>Email: {cust.email}</div>
                      <div>Phone: {cust.phone}</div>
                      <div>Risk Profile Tier: <span style={{ color: "#3b82f6" }}>{cust.tier}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB SYSTEM RENDER VIEW 3: OPERATIONS HUBS */}
          {activeTab === "Operations Hub" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
              <div style={{ ...glassStyle, padding: "32px" }}>
                <div style={{ display: "flex", background: "rgba(0,0,0,0.2)", borderRadius: "10px", padding: "4px", marginBottom: "24px" }}>
                  <button type="button" onClick={() => setTradeType("BUY")} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600", background: tradeType === "BUY" ? "#10b981" : "transparent", color: "#fff" }}>BUY ASSET</button>
                  <button type="button" onClick={() => setTradeType("SELL")} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "600", background: tradeType === "SELL" ? "#ef4444" : "transparent", color: "#fff" }}>SELL ASSET</button>
                </div>

                <form onSubmit={executeTransaction} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "6px" }}>Ecosystem Target Customer Proxy ID</label>
                    <input type="text" style={inputStyle} placeholder="CUST-XXXX" value={tradeForm.customerId} onChange={e => setTradeForm({ ...tradeForm, customerId: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "6px" }}>Crypto Asset Select Target</label>
                    <select style={inputStyle} value={tradeForm.cryptoCurrency} onChange={e => setTradeForm({ ...tradeForm, cryptoCurrency: e.target.value })}>
                      <option value="USDT">USDT Stablecoin (Pegged)</option>
                      <option value="BTC">Bitcoin Core Token</option>
                      <option value="ETH">Ethereum Layer Token</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "6px" }}>Ecosystem Liquidity Channel Route</label>
                    <select style={inputStyle} value={tradeForm.paymentMethod} onChange={e => setTradeForm({ ...tradeForm, paymentMethod: e.target.value })}>
                      <option value="MTN Mobile Money">MTN Mobile Money Liquidity Node</option>
                      <option value="Orange Money">Orange Money Channel Reserve Node</option>
                      <option value="Physical Cash">Physical Cash Desk Vault</option>
                    </select>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "6px" }}>Fiat Volume (FCFA)</label>
                      <input type="number" style={inputStyle} value={tradeForm.fiatAmount} onChange={e => handleAmountChange(e.target.value, "fiat")} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.5)", marginBottom: "6px" }}>Crypto Asset Delivery Weight</label>
                      <input type="number" step="any" style={inputStyle} value={tradeForm.cryptoAmount} onChange={e => handleAmountChange(e.target.value, "crypto")} />
                    </div>
                  </div>
                  <button type="submit" style={btnPremium}>Commit Ledger Transaction Pipeline Parameters</button>
                </form>
              </div>

              <div style={{ ...glassStyle, padding: "32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h3 style={{ margin: "0 0 16px 0", fontSize: "16px" }}>Active Network Evaluation Oracle Ratios</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.02)", padding: "12px", borderRadius: "8px" }}>
                      <span style={{ color: "rgba(255,255,255,0.8)" }}>USDT / FCFA</span>
                      <input type="number" min="0" style={rateInputStyle} value={rates.USDT} onChange={e => handleRateChange("USDT", e.target.value)} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.02)", padding: "12px", borderRadius: "8px" }}>
                      <span style={{ color: "rgba(255,255,255,0.8)" }}>BTC / FCFA</span>
                      <input type="number" min="0" style={rateInputStyle} value={rates.BTC} onChange={e => handleRateChange("BTC", e.target.value)} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.02)", padding: "12px", borderRadius: "8px" }}>
                      <span style={{ color: "rgba(255,255,255,0.8)" }}>ETH / FCFA</span>
                      <input type="number" min="0" style={rateInputStyle} value={rates.ETH} onChange={e => handleRateChange("ETH", e.target.value)} />
                    </div>
                  </div>
                </div>
                <div style={{ background: "rgba(0,0,0,0.2)", padding: "20px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <h4 style={{ margin: "0 0 8px 0", fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>Live Validation Blueprint Pipeline</h4>
                  <div style={{ fontSize: "18px", fontWeight: "700" }}>{tradeForm.cryptoAmount || "0"} {tradeForm.cryptoCurrency} ⇄ {parseFloat(tradeForm.fiatAmount || 0).toLocaleString()} FCFA</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB SYSTEM RENDER VIEW 4: TREASURY NODE MATRIX LAYER */}
          {activeTab === "Treasury Matrix" && (
            <div style={{ ...glassStyle, padding: "32px" }}>
              <h3 style={{ margin: "0 0 24px 0" }}>Ecosystem Network Treasury Deep Ledger Mapping Node</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <h4 style={{ margin: "0 0 16px 0", color: "rgba(255,255,255,0.5)" }}>Fiat Capital Reserves Ledger</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Physical Desk Liquid Vault</span><strong>{balanceSource.cash.toLocaleString()} FCFA</strong></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>MTN Mobile Money Pool Balance</span><strong>{balanceSource.mtn.toLocaleString()} FCFA</strong></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Orange Money Channel Base Pool</span><strong>{balanceSource.orange.toLocaleString()} FCFA</strong></div>
                  </div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <h4 style={{ margin: "0 0 16px 0", color: "rgba(255,255,255,0.5)" }}>Crypto Digital Reserve Liquidity Assets</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>USDT Layer Balance Depth</span><strong>{balanceSource.usdt.toLocaleString()} USDT</strong></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Bitcoin Asset Reserve Weight</span><strong>{balanceSource.btc} BTC</strong></div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}><span>Ethereum Virtual Layer Weight</span><strong>{balanceSource.eth} ETH</strong></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB SYSTEM RENDER VIEW 5: ECOSYSTEM ANALYTICS REPORTING SUITE */}
          {activeTab === "Ecosystem Analytics" && (
            <div style={{ ...glassStyle, padding: "32px", textAlign: "center" }}>
              <h3 style={{ margin: "0 0 12px 0" }}>Ecosystem Audited Balance Valuation Matrix</h3>
              <div style={{ fontSize: "36px", fontWeight: "900", background: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.4) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {(totalFiatValue + totalCryptoFiatValue).toLocaleString()} FCFA
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", marginTop: "8px" }}>Aggregated infrastructure performance parameters are certified safe.</p>
            </div>
          )}

          {activeTab === "Financial Report" && isAdmin && (
            <div style={{ ...glassStyle, padding: "32px" }}>
              <h3 style={{ margin: "0 0 16px 0" }}>Financial Reporting Suite</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <h4 style={{ margin: "0 0 12px 0", color: "rgba(255,255,255,0.6)" }}>Total Fiat Liquidity</h4>
                  <div style={{ fontSize: "28px", fontWeight: "800" }}>{totalFiatValue.toLocaleString()} FCFA</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <h4 style={{ margin: "0 0 12px 0", color: "rgba(255,255,255,0.6)" }}>Total Crypto Value</h4>
                  <div style={{ fontSize: "28px", fontWeight: "800" }}>~{totalCryptoFiatValue.toLocaleString()} FCFA</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "18px", marginTop: "24px" }}>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "20px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "8px" }}>BTC Reserves</div>
                  <div style={{ fontSize: "22px", fontWeight: "700" }}>{treasury.btc} BTC</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "20px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "8px" }}>ETH Reserves</div>
                  <div style={{ fontSize: "22px", fontWeight: "700" }}>{treasury.eth} ETH</div>
                </div>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "20px", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "8px" }}>Net Position</div>
                  <div style={{ fontSize: "22px", fontWeight: "700" }}>{(totalFiatValue + totalCryptoFiatValue).toLocaleString()} FCFA</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Admin Management" && isAdmin && (
            <div style={{ ...glassStyle, padding: "32px" }}>
              <h3 style={{ margin: "0 0 24px 0" }}>Admin Management</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <h4 style={{ margin: "0 0 12px 0", color: "rgba(255,255,255,0.6)" }}>Create New Admin</h4>
                  <form onSubmit={handleAddAdmin} style={{ display: "grid", gap: "16px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Full Name</label>
                      <input type="text" style={inputStyle} value={adminForm.fullName} onChange={e => setAdminForm({ ...adminForm, fullName: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Email</label>
                      <input type="email" style={inputStyle} value={adminForm.email} onChange={e => setAdminForm({ ...adminForm, email: e.target.value })} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Password</label>
                      <input type="password" style={inputStyle} value={adminForm.password} onChange={e => setAdminForm({ ...adminForm, password: e.target.value })} />
                    </div>
                    <button type="submit" style={{ ...btnPremium, padding: "12px 20px", fontSize: "14px" }}>Add Admin</button>
                  </form>
                </div>

                <div style={{ background: "rgba(255,255,255,0.02)", padding: "24px", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <h4 style={{ margin: "0 0 12px 0", color: "rgba(255,255,255,0.6)" }}>Active Admins</h4>
                  <div style={{ display: "grid", gap: "12px" }}>
                    {admins.map(admin => (
                      <div key={admin.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", borderRadius: "12px", background: "rgba(255,255,255,0.04)" }}>
                        <div>
                          <div style={{ fontWeight: "700" }}>{admin.name}</div>
                          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>{admin.email}</div>
                        </div>
                        {admin.email !== "azerty237@gmail.com" && (
                          <button onClick={() => handleRemoveAdmin(admin.id)} style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "10px", color: "#ef4444", padding: "8px 12px", cursor: "pointer", fontSize: "12px" }}>
                            Remove
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* --- INBOUND DEPOSIT PARAMETER CONFIGURATION MODAL SUITE --- */}
      {showDepositModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10000, padding: "24px" }}>
          <div style={{ ...glassStyle, width: "100%", maxWidth: "420px", padding: "32px", background: "#0f172a", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.6)", animation: "fadeIn 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Configure Inbound Deposit Protocol</h3>
              <button onClick={() => setShowDepositModal(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: "18px" }}>✕</button>
            </div>

            <form onSubmit={handleExecuteDeposit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Select Liquidity Gateway Target</label>
                <select style={inputStyle} value={depositForm.gateway} onChange={e => setDepositForm({ ...depositForm, gateway: e.target.value })}>
                  <option value="Physical Cash">Physical Cash Desk Vault</option>
                  <option value="MTN Mobile Money">MTN Mobile Money Liquidity Node</option>
                  <option value="Orange Money">Orange Money Channel Reserve Node</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>Asset Type</label>
                <select style={inputStyle} value={depositForm.assetType} onChange={e => setDepositForm({ ...depositForm, assetType: e.target.value })}>
                  <option value="FCFA">FIAT (FCFA)</option>
                  <option value="BTC">Bitcoin Core (BTC)</option>
                  <option value="ETH">Ethereum (ETH)</option>
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", color: "rgba(255,255,255,0.6)", marginBottom: "6px" }}>
                  Deposit Amount ({depositForm.assetType === 'FCFA' ? 'FCFA' : depositForm.assetType})
                </label>
                <input type="number" step={depositForm.assetType === 'FCFA' ? '1' : '0.000001'} style={inputStyle} placeholder={depositForm.assetType === 'FCFA' ? 'e.g. 500000' : 'e.g. 0.05'} value={depositForm.amount} onChange={e => setDepositForm({ ...depositForm, amount: e.target.value })} />
              </div>

              <div style={{ background: "rgba(255,255,255,0.02)", padding: "14px", borderRadius: "10px", fontSize: "12px", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.05)" }}>
                Execution of this deposit directly balances asset parameters across active ecosystem nodes immediately.
              </div>

              <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "10px" }}>
                <button type="button" onClick={() => setShowDepositModal(false)} style={{ padding: "12px 20px", background: "none", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff", cursor: "pointer", fontSize: "14px" }}>Abort Sequence</button>
                <button type="submit" style={{ ...btnPremium, padding: "12px 20px", fontSize: "14px" }}>Deploy Liquidity Payload</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}