// ============================================================
// J-Mart Combined Server, Auth, Payment & Data Module
// Link from index.html: <script src="server-payment.js" defer></script>
// ============================================================

const BACKEND_URL = "https://j-mart-mawl.onrender.com";
const MERCHANT_UPI = "6281167223-k982@axl";
const JMART_GH_BASE = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";

const JM_FREE_AT = 149;
const JM_FEE = 20;
const JM_DISC = 5;
const JM_MEGA_DISC = 10;
const JM_FIRST_MIN = 1000;
const JM_FIRST_OFF = 199;
const JMART_STATE_KEY = "jmart_checkout_state_v2";

let selectedCategory = "All Products";
let fkSplitCat = "BudgetBazaar";
let cart = [];
let savedAddress = null;
let loggedInUserEmail = localStorage.getItem("jmart_user_email") || null;
let loggedInUserName = localStorage.getItem("jmart_user_name") || "";
let checkoutStep = 1;
let timerInterval = null;
let submittingOrder = false;
let jmOrders = [];
let jmStep = 1, jmDraft = {}, jmEditIdx = -1;
let jmP = null, jmV = 1, jmBasePrice = null;
let jmA = { view: "login", email: "", name: "" };

const $ = id => document.getElementById(id);
const safeText = v => String(v ?? "").replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[ch]));

function getAuthToken() {
  const token = localStorage.getItem("jmart_session_token");
  return token && token !== "null" && token !== "undefined" ? token : null;
}

// --- Pricing & Cart Data Helpers ---
function jmMrp(price) { return Math.round(price / (1 - JM_DISC / 100)); }
function jmFirstOrderOff(sub) { return sub >= JM_FIRST_MIN ? JM_FIRST_OFF : 0; }
function jmSub() { return cart.reduce((s, i) => s + i.price * i.quantity, 0); }
function jmFee(sub) { return sub > 0 && sub < JM_FREE_AT ? JM_FEE : 0; }
function jmPayable() {
  const s = jmSub();
  return Math.max(0, s - jmFirstOrderOff(s)) + jmFee(s);
}

function saveJmartState() {
  try {
    localStorage.setItem(JMART_STATE_KEY, JSON.stringify({
      email: loggedInUserEmail,
      name: loggedInUserName,
      address: savedAddress,
      cart,
      step: checkoutStep
    }));
  } catch (e) {}
}
const persistJmartState = saveJmartState;

function restoreJmartState() {
  try {
    const s = JSON.parse(localStorage.getItem(JMART_STATE_KEY) || "null");
    if (!s) return;
    if (Array.isArray(s.cart)) cart = s.cart;
    if (s.address) savedAddress = s.address;
  } catch (e) {}
}

// --- Address Book Helpers ---
const jmFmt = a => `${a.house}, ${a.street}, ${a.landmark ? a.landmark + ", " : ""}${a.city} - ${a.pincode}`;
const jmKey = () => "jmart_address_book_v1:" + (loggedInUserEmail || "guest");
const jmLoad = () => {
  try {
    const b = JSON.parse(localStorage.getItem(jmKey()) || "null");
    if (b && Array.isArray(b.list)) return b;
  } catch (e) {}
  return { list: [], sel: 0 };
};
const jmSave = b => {
  try { localStorage.setItem(jmKey(), JSON.stringify(b)); } catch (e) {}
};

// --- Server API & Auth ---
async function jmPost(path, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(BACKEND_URL + path, {
    method: "POST",
    headers,
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) throw new Error(data.message || "Request failed");
  return data;
}

function jmFinish(email, name, token) {
  loggedInUserEmail = email;
  loggedInUserName = name || "";
  localStorage.setItem("jmart_user_email", email);
  localStorage.setItem("jmart_user_name", loggedInUserName);
  if (token) localStorage.setItem("jmart_session_token", token);
  if (typeof checkLoginState === "function") checkLoginState();
  if (typeof renderSavedAddress === "function") renderSavedAddress();
  if (typeof renderFkAccountView === "function") renderFkAccountView();
  if (typeof jmAuthClose === "function") jmAuthClose();
}

function jmLogin() {
  const email = $("jmEmail").value.trim(), password = $("jmPass").value;
  if (!email || !password) return jmErr("Enter email & password.");
  return jmBusy(async () => {
    const d = await jmPost("/api/login", { email, password });
    jmFinish(email, d.name || d.user?.name || "", d.token);
  });
}

function jmSendOtp(signup) {
  const email = $("jmEmail").value.trim(), name = signup ? $("jmName").value.trim() : "";
  if (!email) return jmErr("Enter valid email.");
  return jmBusy(async () => {
    await jmPost("/api/send-otp", signup ? { email, name } : { email });
    jmA.email = email;
    jmA.name = name;
    jmAuthGo(signup ? "signup2" : "forgot2");
  });
}

function jmSetPassword() {
  const otp = $("jmOtp").value.trim(), p1 = $("jmPass").value, p2 = $("jmPass2").value;
  if (p1 !== p2 || p1.length < 6) return jmErr("Passwords must match (min 6 chars).");
  return jmBusy(async () => {
    const d = await jmPost("/api/verify-otp", { email: jmA.email, otp });
    await jmPost("/api/set-password", { password: p1 }, d.token);
    jmFinish(jmA.email, jmA.name || d.name || "", d.token);
  });
}

// --- Payment (UPI QR, Timer & Proof) ---
function proceedToPaymentOrOrder() {
  if (!savedAddress) {
    alert("దయచేసి ముందుగా అడ్రస్ సేవ్ చేయండి.");
    return goCheckoutStep(1);
  }
  const total = jmPayable();
  const upiLink = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI)}&pn=J-Mart&am=${total}&cu=INR`;
  $("upiQrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`;
  $("upiIdText").textContent = MERCHANT_UPI;
  $("upiAmtText").textContent = "₹" + total;
  $("upiScannerSection").dataset.active = "yes";
  updateCheckoutStepUI();
  startUpiTimer(300);
}

function startUpiTimer(duration) {
  if (timerInterval) clearInterval(timerInterval);
  let timer = duration;
  const tick = () => {
    $("timerDisplay").textContent =
      String(Math.floor(timer / 60)).padStart(2, "0") + ":" +
      String(timer % 60).padStart(2, "0");
    if (--timer < 0) {
      clearInterval(timerInterval);
      $("upiScannerSection").dataset.active = "no";
      updateCheckoutStepUI();
      alert("సమయం ముగిసింది! దయచేసి మళ్లీ ప్రయత్నించండి.");
    }
  };
  tick();
  timerInterval = setInterval(tick, 1000);
}

function finalizeVerifiedOrder() {
  if (submittingOrder) return;
  const proof = $("paymentProofInput").files[0];
  if (!proof) return alert("UPI payment screenshot upload చేయండి.");
  if (proof.size > 5 * 1024 * 1024) return alert("Screenshot 5 MB కంటే చిన్నదిగా ఉండాలి.");
  if (timerInterval) clearInterval(timerInterval);
  submitOrderToBackend(proof, "upi_pending_review");
}

// --- Orders API ---
async function submitOrderToBackend(proofFile, paymentMethod) {
  const token = getAuthToken();
  if (!token) return alert("సెషన్ ముగిసింది. దయచేసి మళ్లీ లాగిన్ చేయండి.");

  submittingOrder = true;
  $("confirmBtn").disabled = true;
  const total = jmPayable();
  const formData = new FormData();
  formData.append("email", loggedInUserEmail || "");
  formData.append("customerName", loggedInUserName || "");
  formData.append("address", JSON.stringify(savedAddress));
  formData.append("items", JSON.stringify(cart.map(({ name, price, quantity }) => ({ name, price, quantity }))));
  formData.append("totalAmount", String(total));
  formData.append("paymentMethod", paymentMethod);
  if (proofFile) formData.append("paymentProof", proofFile);

  try {
    const res = await fetch(`${BACKEND_URL}/api/place-order`, {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      body: formData
    });
    const result = await res.json();
    if (!res.ok || !result.success) throw new Error(result.message || "Order failed");

    $("receiptDetails").innerHTML =
      `<p><b>Order ID:</b> ${safeText(result.order?.order_number || result.order?.id || "Created")}</p>` +
      `<p><b>Email:</b> ${safeText(loggedInUserEmail)}</p>` +
      `<p><b>Delivery:</b> ${safeText(jmFmt(savedAddress))}</p>` +
      `<p><b>Total:</b> ₹${total}</p>`;
    $("receiptItemsList").innerHTML = cart
      .map(item => `<div style="display:flex;gap:10px;align-items:center;padding:7px;border-bottom:1px solid #eee"><span>${safeText(item.name)} × ${item.quantity} — ₹${item.price * item.quantity}</span></div>`)
      .join("");
    $("upiScannerSection").dataset.active = "no";
    goCheckoutStep(3);
    cart = [];
    if (typeof updateCart === "function") updateCart();
    $("paymentProofInput").value = "";
    $("jmFname").textContent = "";
    $("jmFprev").style.display = "none";
  } catch (e) {
    alert("Order error: " + e.message);
  } finally {
    submittingOrder = false;
    $("confirmBtn").disabled = false;
  }
}

async function loadMyOrders() {
  const token = getAuthToken();
  if (!token) {
    $("ordersContent").innerHTML = `<p style="color:#b22">దయచేసి మళ్లీ లాగిన్ చేయండి.</p>`;
    return;
  }
  $("ordersEmail").textContent = loggedInUserEmail || "";
  $("ordersContent").innerHTML = "<p>Loading orders...</p>";
  try {
    const res = await fetch(`${BACKEND_URL}/api/orders`, {
      headers: { Authorization: "Bearer " + token }
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || "Could not load orders");
    jmOrders = data.orders || [];
    if (!jmOrders.length) {
      $("ordersContent").innerHTML = '<p class="empty-cart">No orders found yet.</p>';
      return;
    }
    $("ordersContent").innerHTML = jmOrders.map((o, n) => {
      const items = Array.isArray(o.items) ? o.items : [];
      return `<div class="jm-ocard" onclick="jmShowOrder(${n})"><div class="jm-oinfo"><b>${safeText(items[0]?.name || "Order")}</b><small>${safeText(o.order_status || "Received")} · ₹${o.total_amount}</small></div><span>›</span></div>`;
    }).join("");
  } catch (e) {
    $("ordersContent").innerHTML = `<p style="color:#b22">${safeText(e.message)}</p>`;
  }
}
