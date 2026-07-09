import React, { useState, useEffect } from "react";

// True Clean State Initialization
const ZERO_BALANCES = {
  CASH: 0,
  MTN_MOMO: 0,
  ORANGE_MONEY: 0,
  USDT: 0.0,
  BTC: 0.0,
  ETH: 0.0
};

const DEFAULT_MARKET_RATES = {
  USDT: { buy: 650, sell: 620 },
  BTC: { buy: 61000000, sell: 59000000 },
  ETH: { buy: 2000000, sell: 1850000 }
};

export default function CryptoERPApp() {
  // --- STATE & DATA PERSISTANCE SYSTEMS ---
  const [balances, setBalances] = useState(() => {
    const saved = localStorage.getItem("premium_erp_balances");
    return saved ? JSON.parse(saved) : ZERO_BALANCES;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("premium_erp_ledger");
    return saved ? JSON.parse(saved) : [];
  });

  const [calcHistory, setCalcHistory] = useState(() => {
    const saved = localStorage.getItem("premium_erp_calc_history");
    return saved ? JSON.parse(saved) : [];
  });

  const [rates, setRates] = useState(() => {
    const saved = localStorage.getItem("premium_erp_rates");
    return saved ? JSON.parse(saved) : DEFAULT_MARKET_RATES;
  });

  // Automatically commit state changes to LocalStorage
  useEffect(() => {
    localStorage.setItem("premium_erp_balances", JSON.stringify(balances));
  }, [balances]);

  useEffect(() => {
    localStorage.setItem("premium_erp_ledger", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("premium_erp_calc_history", JSON.stringify(calcHistory));
  }, [calcHistory]);

  useEffect(() => {
    localStorage.setItem("premium_erp_rates", JSON.stringify(rates));
  }, [rates]);

  // --- FORM MANAGEMENT STATES ---
  const [customer, setCustomer] = useState("");
  const [actionType, setActionType] = useState("BUY"); // BUY (Firm sells to client) | SELL (Firm buys from client)
  const [cryptoAsset, setCryptoAsset] = useState("USDT");
  const [cryptoQty, setCryptoQty] = useState("");
  const [fiatChannel, setFiatChannel] = useState("MTN_MOMO");
  
  // Bookkeeping Filters
  const [ledgerFilter, setLedgerFilter] = useState("ALL");

  // Dynamic Capital Injection State
  const [provisionTarget, setProvisionTarget] = useState(null);
  const [provisionAmount, setProvisionAmount] = useState("");

  // --- LIVE CONVERSION MATHEMATICS ---
  const activeRate = actionType === "BUY" ? rates[cryptoAsset].buy : rates[cryptoAsset].sell;
  const targetFiatAmount = cryptoQty ? Math.round(parseFloat(cryptoQty) * activeRate) : 0;

  // --- BUSINESS METRICS COMPUTATIONS ---
  const metrics = transactions.reduce((acc, tx) => {
    if (tx.type === "BUY") {
      acc.salesVolume += tx.fiatAmount;
      acc.estimatedNetProfit += tx.fiatAmount * 0.025; // 2.5% structural spread yield estimate
    } else {
      acc.purchaseVolume += tx.fiatAmount;
    }
    return acc;
  }, { salesVolume: 0, purchaseVolume: 0, estimatedNetProfit: 0 });

  // --- BUSINESS ACTION HANDLERS ---
  
  // Action A: Run temporary calculation and store to calculation history logs
  const handleQuickCalculate = () => {
    const qty = parseFloat(cryptoQty);
    if (!qty || qty <= 0) {
      alert("Please enter a valid crypto quantity to run simulation analytics.");
      return;
    }

    const calcLog = {
      id: "CALC-" + Date.now().toString().slice(-6),
      timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      crypto: cryptoAsset,
      qty: qty,
      rate: activeRate,
      fiatResult: targetFiatAmount,
      mode: actionType
    };

    setCalcHistory([calcLog, ...calcHistory]);
  };

  // Action B: Post Official Order to Immutable Ledger and Shift Assets
  const handlePostTransaction = (e) => {
    e.preventDefault();
    const qty = parseFloat(cryptoQty);
    if (!customer) {
      alert("Account Holder/Customer identification field is required.");
      return;
    }
    if (!qty || qty <= 0) {
      alert("Transaction volume must be greater than zero.");
      return;
    }

    const nextBalances = { ...balances };

    if (actionType === "BUY") {
      // Client is buying asset inventory from us -> We lose Crypto, gain Cash/Mobile Money
      if (nextBalances[cryptoAsset] < qty) {
        alert(`Insufficient Asset Liquidity! Your corporate reserve only holds ${nextBalances[cryptoAsset]} ${cryptoAsset}. Please provision your vault first.`);
        return;
      }
      nextBalances[cryptoAsset] -= qty;
      nextBalances[fiatChannel] += targetFiatAmount;
    } else {
      // Client is selling asset to us -> We gain Crypto, lose Cash/Mobile Money
      if (nextBalances[fiatChannel] < targetFiatAmount) {
        alert(`Insufficient Treasury Funds! Your ${fiatChannel} channel balance is currently ${nextBalances[fiatChannel]} XAF. Cannot cover this payout.`);
        return;
      }
      nextBalances[fiatChannel] -= targetFiatAmount;
      nextBalances[cryptoAsset] += qty;
    }

    const masterTx = {
      id: "TX-" + Math.random().toString(36).substring(2, 10).toUpperCase(),
      date: new Date().toLocaleString("fr-FR"),
      customer,
      type: actionType,
      crypto: cryptoAsset,
      cryptoQty: qty,
      fiatChannel,
      fiatAmount: targetFiatAmount,
      rateApplied: activeRate
    };

    setTransactions([masterTx, ...transactions]);
    setBalances(nextBalances);
    
    // Clear inputs smoothly
    setCustomer("");
    setCryptoQty("");
  };

  // Action C: System Capital Injection (Provisioning)
  const executeCapitalInjection = () => {
    const value = parseFloat(provisionAmount);
    if (!value || value <= 0) return;

    setBalances(prev => ({
      ...prev,
      [provisionTarget]: prev[provisionTarget] + value
    }));
    
    setProvisionTarget(null);
    setProvisionAmount("");
  };

  const masterResetSystem = () => {
    if (confirm("CRITICAL WARNING: This will permanently wipe your enterprise balances, system transaction histories, and local cache records. Proceed?")) {
      setBalances(ZERO_BALANCES);
      setTransactions([]);
      setCalcHistory([]);
      setRates(DEFAULT_MARKET_RATES);
    }
  };

  const filteredTxRecords = transactions.filter(tx => {
    if (ledgerFilter === "ALL") return true;
    return tx.type === ledgerFilter;
  });

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#f8fafc", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", padding: "40px" }}>
      
      {/* HEADER BAR */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px", borderBottom: "1px solid #1e293b", paddingBottom: "24px" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "7.5pt", fontWeight: "800", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", color: "white", padding: "4px 10px", borderRadius: "100px", letterSpacing: "1px" }}>ENTERPRISE DEPLOYMENT</span>
          </div>
          <h1 style={{ margin: "6px 0 0 0", fontSize: "24pt", fontWeight: "800", letterSpacing: "-0.5px" }}>CryptoOps™ <span style={{ color: "#38bdf8", fontWeight: "300" }}>Nexus ERP</span></h1>
        </div>
        
        <button onClick={masterResetSystem} style={{ background: "rgba(239,68,68,0.06)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)", padding: "12px 20px", borderRadius: "10px", cursor: "pointer", fontWeight: "700", transition: "all 0.2s" }}>
          Reset Core Database (Clear to 0)
        </button>
      </header>

      {/* COMPACT EXCHANGE CONTROL GRID */}
      <section style={{ background: "#0b1120", borderRadius: "14px", padding: "20px 24px", marginBottom: "40px", border: "1px solid #1e293b" }}>
        <h3 style={{ margin: "0 0 16px 0", fontSize: "10pt", fontWeight: "700", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>🎛️ Live Exchange Spread Engine (XAF per Unit)</h3>
        <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
          {Object.keys(rates).map(asset => (
            <div key={asset} style={{ display: "flex", alignItems: "center", gap: "12px", background: "rgba(255,255,255,0.02)", padding: "8px 16px", borderRadius: "10px", border: "1px solid #1e293b" }}>
              <span style={{ fontWeight: "800", color: "#38bdf8", fontSize: "11pt" }}>{asset}</span>
              <div style={{ fontSize: "9pt", color: "#94a3b8" }}>
                Sell: <input type="number" value={rates[asset].buy} onChange={(e) => setRates({...rates, [asset]: {...rates[asset], buy: parseFloat(e.target.value) || 0}})} style={miniRateInputStyle} />
              </div>
              <div style={{ fontSize: "9pt", color: "#94a3b8" }}>
                Buy: <input type="number" value={rates[asset].sell} onChange={(e) => setRates({...rates, [asset]: {...rates[asset], sell: parseFloat(e.target.value) || 0}})} style={miniRateInputStyle} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIQUIDITY INJECTION / PROVISIONING SUB-MODAL */}
      {provisionTarget && (
        <div style={{ background: "rgba(5,7,15,0.85)", position: "fixed", top: 0, left: 0, right: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, backdropFilter: "blur(6px)" }}>
          <div style={{ background: "#0f172a", border: "1px solid #334155", padding: "24px", borderRadius: "16px", width: "320px", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "13pt" }}>Fund Reserve Account</h3>
            <p style={{ margin: "0 0 16px 0", fontSize: "9.5pt", color: "#94a3b8" }}>Injecting capital liquidity directly into: <strong>{provisionTarget}</strong></p>
            <input type="number" step="any" placeholder="Enter amount to inject..." value={provisionAmount} onChange={(e) => setProvisionAmount(e.target.value)} style={{ ...formInputStyle, marginBottom: "16px" }} autoFocus />
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setProvisionTarget(null)} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: "#334155", border: "none", color: "white", cursor: "pointer" }}>Cancel</button>
              <button onClick={executeCapitalInjection} style={{ flex: 1, padding: "10px", borderRadius: "8px", background: "#10b981", border: "none", color: "white", fontWeight: "700", cursor: "pointer" }}>Inject Funds</button>
            </div>
          </div>
        </div>
      )}

      {/* FIAT LIQUIDITY MATRIX */}
      <h3 style={{ fontSize: "11pt", textTransform: "uppercase", color: "#475569", marginBottom: "16px", letterSpacing: "0.5px", fontWeight: "700" }}>💵 National Currency Ledger Accounts</h3>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
        <div style={vaultCardStyle("#111827", "#eab308")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={vaultLabelStyle}>Physical Cash Safe</span>
            <button onClick={() => setProvisionTarget("CASH")} style={injectBtnStyle}>＋ Deposit</button>
          </div>
          <div style={vaultValueStyle}>{balances.CASH.toLocaleString()} <span style={currencyLabel}>XAF</span></div>
        </div>
        <div style={vaultCardStyle("#111827", "#facc15")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={vaultLabelStyle}>MTN Mobile Money Wallet</span>
            <button onClick={() => setProvisionTarget("MTN_MOMO")} style={injectBtnStyle}>＋ Deposit</button>
          </div>
          <div style={vaultValueStyle}>{balances.MTN_MOMO.toLocaleString()} <span style={currencyLabel}>XAF</span></div>
        </div>
        <div style={vaultCardStyle("#111827", "#ff6600")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={vaultLabelStyle}>Orange Money Merchant Wallet</span>
            <button onClick={() => setProvisionTarget("ORANGE_MONEY")} style={injectBtnStyle}>＋ Deposit</button>
          </div>
          <div style={vaultValueStyle}>{balances.ORANGE_MONEY.toLocaleString()} <span style={currencyLabel}>XAF</span></div>
        </div>
      </section>

      {/* CRYPTO VAULT ASSETS MATRIX */}
      <h3 style={{ fontSize: "11pt", textTransform: "uppercase", color: "#475569", marginBottom: "16px", letterSpacing: "0.5px", fontWeight: "700" }}>🔒 Cold Crypto Reserve Vaults</h3>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
        <div style={vaultCardStyle("#091424", "#10b981")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={vaultLabelStyle}>Stablecoin Reserve (Tether)</span>
            <button onClick={() => setProvisionTarget("USDT")} style={injectBtnStyle}>＋ Provision</button>
          </div>
          <div style={vaultValueStyle}>{balances.USDT.toFixed(2)} <span style={currencyLabel}>USDT</span></div>
        </div>
        <div style={vaultCardStyle("#1c120c", "#f97316")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={vaultLabelStyle}>Bitcoin Core Reserves</span>
            <button onClick={() => setProvisionTarget("BTC")} style={injectBtnStyle}>＋ Provision</button>
          </div>
          <div style={vaultValueStyle}>{balances.BTC.toFixed(6)} <span style={currencyLabel}>BTC</span></div>
        </div>
        <div style={vaultCardStyle("#140f26", "#a855f7")}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={vaultLabelStyle}>Ethereum Vault Reserve</span>
            <button onClick={() => setProvisionTarget("ETH")} style={injectBtnStyle}>＋ Provision</button>
          </div>
          <div style={vaultValueStyle}>{balances.ETH.toFixed(5)} <span style={currencyLabel}>ETH</span></div>
        </div>
      </section>

      {/* WORKSTATION GRID INTERFACE */}
      <div style={{ display: "grid", gridTemplateColumns: "400px 1fr", gap: "30px", alignItems: "start" }}>
        
        {/* GUICHET D'OPERATION DE DESK */}
        <div style={{ background: "#0b1120", borderRadius: "16px", padding: "30px", border: "1px solid #1e293b", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.3)" }}>
          <h3 style={{ margin: "0 0 24px 0", fontSize: "14pt", fontWeight: "700", letterSpacing: "-0.3px" }}>Counter Operations Terminal</h3>
          
          <form onSubmit={handlePostTransaction} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div>
              <label style={fieldLabelStyle}>Account Holder / Customer Identifier</label>
              <input type="text" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Ex: Jean-Marc Eboue" style={formInputStyle} />
            </div>

            <div>
              <label style={fieldLabelStyle}>Movement Context</label>
              <select value={actionType} onChange={(e) => setActionType(e.target.value)} style={formInputStyle}>
                <option value="BUY">VENTE CLIENT (Firm gives Crypto → Collects Fiat)</option>
                <option value="SELL">ACHAT CLIENT (Firm collects Crypto → Pays out Fiat)</option>
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div>
                <label style={fieldLabelStyle}>Crypto Token</label>
                <select value={cryptoAsset} onChange={(e) => setCryptoAsset(e.target.value)} style={formInputStyle}>
                  <option value="USDT">USDT</option>
                  <option value="BTC">BTC</option>
                  <option value="ETH">ETH</option>
                </select>
              </div>
              <div>
                <label style={fieldLabelStyle}>Asset Volume</label>
                <input type="number" step="any" value={cryptoQty} onChange={(e) => setCryptoQty(e.target.value)} placeholder="0.00" style={formInputStyle} />
              </div>
            </div>

            <div>
              <label style={fieldLabelStyle}>Fiat Clearing Channel</label>
              <select value={fiatChannel} onChange={(e) => setFiatChannel(e.target.value)} style={formInputStyle}>
                <option value="MTN_MOMO">MTN Mobile Money</option>
                <option value="ORANGE_MONEY">Orange Money</option>
                <option value="CASH">Physical Cash Account</option>
              </select>
            </div>

            {/* INTEGRATED INTELLIGENT ESTIMATOR VIEW */}
            <div style={{ background: "rgba(56,189,248,0.03)", padding: "16px", borderRadius: "12px", border: "1px dashed rgba(56,189,248,0.3)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "8.5pt", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>
                <span>Dynamic Clearing Estimate</span>
                <span>@{activeRate.toLocaleString()} XAF</span>
              </div>
              <div style={{ fontSize: "18pt", fontWeight: "800", marginTop: "6px", color: "#38bdf8" }}>
                {targetFiatAmount.toLocaleString()} <span style={{ fontSize: "10pt", fontWeight: "normal", color: "#64748b" }}>XAF</span>
              </div>
            </div>

            {/* ACTION FORKS */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "12px", marginTop: "8px" }}>
              <button type="button" onClick={handleQuickCalculate} style={{ background: "transparent", color: "#94a3b8", border: "1px solid #334155", padding: "14px", borderRadius: "12px", fontWeight: "600", cursor: "pointer", fontSize: "10pt" }}>
                🧮 Compute
              </button>
              
              <button type="submit" style={{ background: actionType === "BUY" ? "#10b981" : "#2563eb", color: "white", border: "none", padding: "14px", borderRadius: "12px", fontWeight: "700", cursor: "pointer", fontSize: "10pt" }}>
                📝 Post Order
              </button>
            </div>
          </form>
        </div>

        {/* DOUBLE VIEW REPORTING AUDIT PANELS */}
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          
          {/* QUICK SIMULATION HISTORY SECTION */}
          <div style={{ background: "#0b1120", borderRadius: "16px", padding: "24px", border: "1px solid #1e293b" }}>
            <h4 style={{ margin: "0 0 14px 0", fontSize: "11pt", color: "#94a3b8", fontWeight: "700" }}>🧮 Calculator Simulation Streams (Temporary Calculations Audit)</h4>
            {calcHistory.length === 0 ? (
              <p style={{ margin: 0, fontSize: "9.5pt", color: "#475569", fontStyle: "italic" }}>No active workspace calculation runs executed in this local session.</p>
            ) : (
              <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "8px" }}>
                {calcHistory.slice(0, 5).map(item => (
                  <div key={item.id} style={{ background: "rgba(255,255,255,0.01)", border: "1px solid #1e293b", borderRadius: "8px", padding: "10px 14px", minWidth: "180px", fontSize: "9pt" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#475569", fontSize: "8pt" }}>
                      <span>{item.id}</span> <span>{item.timestamp}</span>
                    </div>
                    <div style={{ margin: "6px 0", fontWeight: "700" }}>
                      {item.qty} {item.crypto} → <span style={{ color: "#38bdf8" }}>{item.fiatResult.toLocaleString()} XAF</span>
                    </div>
                    <span style={{ fontSize: "7.5pt", background: item.mode === "BUY" ? "rgba(16,185,129,0.1)" : "rgba(37,99,235,0.1)", color: item.mode === "BUY" ? "#10b981" : "#2563eb", padding: "2px 6px", borderRadius: "4px", fontWeight: "700" }}>
                      {item.mode === "BUY" ? "FOR VENTE" : "FOR ACHAT"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* MASTER JOURNAL DE COMPTABILITE */}
          <div style={{ background: "#0b1120", borderRadius: "16px", padding: "24px", border: "1px solid #1e293b" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, fontSize: "13pt", fontWeight: "700" }}>Immutable Core Ledger Ledger (Grand Livre)</h3>
              
              <div style={{ display: "flex", gap: "6px", background: "#1e293b", padding: "4px", borderRadius: "8px" }}>
                <button onClick={() => setLedgerFilter("ALL")} style={filterNavStyle(ledgerFilter === "ALL")}>Global</button>
                <button onClick={() => setLedgerFilter("BUY")} style={filterNavStyle(ledgerFilter === "BUY")}>Ventes</button>
                <button onClick={() => setLedgerFilter("SELL")} style={filterNavStyle(ledgerFilter === "SELL")}>Achats</button>
              </div>
            </div>

            {filteredTxRecords.length === 0 ? (
              <div style={{ textAlign: "center", padding: "50px 0", color: "#475569" }}>
                <div style={{ fontSize: "24pt", marginBottom: "8px" }}>📁</div>
                <p style={{ margin: 0, fontSize: "10pt" }}>No verified transaction entries logged in the system ledger yet.</p>
              </div>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table width="100%" style={{ borderCollapse: "collapse", fontSize: "9.5pt" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid #1e293b", color: "#64748b" }}>
                      <th align="left" style={thStyle}>Date & ID</th>
                      <th align="left" style={thStyle}>Counterparty Target</th>
                      <th align="center" style={thStyle}>Context</th>
                      <th align="right" style={thStyle}>Asset Flow</th>
                      <th align="left" style={thStyle}>Settlement Pipeline</th>
                      <th align="right" style={thStyle}>Cash In / Out</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTxRecords.map((tx) => (
                      <tr key={tx.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.02)" }}>
                        <td style={tdStyle}>
                          <div>{tx.date}</div>
                          <div style={{ fontSize: "7.5pt", color: "#475569", fontFamily: "monospace" }}>{tx.id}</div>
                        </td>
                        <td style={{ ...tdStyle, fontWeight: "600" }}>{tx.customer}</td>
                        <td align="center" style={tdStyle}>
                          <span style={badgeComponentStyle(tx.type)}>
                            {tx.type === "BUY" ? "VENTE FIRM" : "ACHAT FIRM"}
                          </span>
                        </td>
                        <td align="right" style={{ ...tdStyle, fontWeight: "700" }}>
                          {tx.cryptoQty} <span style={{ color: "#64748b" }}>{tx.crypto}</span>
                          <div style={{ fontSize: "7.5pt", color: "#475569", fontWeight: "400" }}>@{tx.rateApplied}</div>
                        </td>
                        <td style={tdStyle}>
                          <span style={{ fontSize: "9pt", opacity: 0.9 }}>
                            {tx.fiatChannel === "MTN_MOMO" && "🟡 MTN MoMo"}
                            {tx.fiatChannel === "ORANGE_MONEY" && "🟠 Orange Money"}
                            {tx.fiatChannel === "CASH" && "💵 Vault Cash"}
                          </span>
                        </td>
                        <td align="right" style={{ ...tdStyle, fontWeight: "800", color: tx.type === "BUY" ? "#10b981" : "#ef4444" }}>
                          {tx.type === "BUY" ? "+" : "-"} {tx.fiatAmount.toLocaleString()} XAF
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

// --- EXTENSION COMPONENTS DESIGN MAPPING ---
const vaultCardStyle = (background, leftBorderColor) => ({
  background: background,
  borderRadius: "12px",
  padding: "20px 24px",
  border: "1px solid #1e293b",
  borderLeft: `4px solid ${leftBorderColor}`,
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.2)"
});

const vaultLabelStyle = { fontSize: "8.5pt", color: "#64748b", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" };
const vaultValueStyle = { fontSize: "18pt", fontWeight: "800", margin: "12px 0 0 0", color: "#f8fafc" };
const currencyLabel = { fontSize: "10pt", color: "#475569", fontWeight: "400" };
const injectBtnStyle = { background: "rgba(255,255,255,0.05)", border: "1px solid #334155", color: "#94a3b8", padding: "4px 10px", borderRadius: "6px", fontSize: "8pt", fontWeight: "600", cursor: "pointer" };
const miniRateInputStyle = { background: "#111827", border: "1px solid #334155", color: "white", width: "70px", padding: "4px", borderRadius: "4px", fontSize: "8.5pt", textAlign: "center", outline: "none" };
const fieldLabelStyle = { fontSize: "9pt", color: "#94a3b8", display: "block", marginBottom: "6px", fontWeight: "500" };
const formInputStyle = { width: "100%", boxSizing: "border-box", padding: "12px", borderRadius: "8px", background: "#111827", border: "1px solid #1e293b", color: "white", fontSize: "10pt", outline: "none" };
const filterNavStyle = (active) => ({ background: active ? "#3b82f6" : "transparent", color: active ? "white" : "#64748b", border: "none", padding: "6px 14px", borderRadius: "6px", cursor: "pointer", fontSize: "8.5pt", fontWeight: "700" });
const thStyle = { padding: "12px 8px", fontSize: "8pt", textTransform: "uppercase", letterSpacing: "0.5px" };
const tdStyle = { padding: "14px 8px", verticalAlign: "middle" };
const badgeComponentStyle = (type) => ({ padding: "4px 8px", borderRadius: "6px", fontSize: "7.5pt", fontWeight: "800", background: type === "BUY" ? "rgba(16,185,129,0.08)" : "rgba(239,68,68,0.08)", color: type === "BUY" ? "#10b981" : "#ef4444" });