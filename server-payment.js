const BACKEND_URL = "https://j-mart-mawl.onrender.com";
const MERCHANT_UPI = "6281167223-k982@axl";
const JMART_GH_BASE = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const JMART_STATE_KEY = "jmart_checkout_state_v2";

const $ = id => document.getElementById(id);
const safeText = v => String(v ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

function encodeGhPath(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const joined = cleanFolder ? `${cleanFolder}/${cleanFile}` : cleanFile;
  return JMART_GH_BASE + encodeURIComponent(joined).replace(/%2F/g, "/");
}
function getProductGalleryUrls(p) {
  if (!p) return [];
  const urls = [];
  const pushUrl = u => {
    if (!u) return;
    const s = String(u).trim();
    if (!s) return;
    const full = /^https?:\/\//i.test(s) ? s : encodeGhPath(p.folder, s);
    if (!urls.includes(full)) urls.push(full);
  };
  if (Array.isArray(p.gallery)) p.gallery.forEach(pushUrl);
  if (Array.isArray(p.images)) p.images.forEach(pushUrl);
  if (p.file) pushUrl(p.file);
  if (p.image) pushUrl(p.image);
  return urls;
}
function getProductImgUrl(p) {
  const g = getProductGalleryUrls(p);
  return g[0] || "";
}
function imgTagHtml(p, cls = "", alt = "") {
  const g = getProductGalleryUrls(p);
  const src = g[0] || "";
  const safeAlt = safeText(alt || (p && p.name) || "J-Mart Product");
  const fallbackList = JSON.stringify(g.slice(1)).replace(/"/g, "&quot;");
  if (!src) return `<div class="${cls}" style="display:flex;align-items:center;justify-content:center;font-size:28px;background:#faf7ff">🛒</div>`;
  return `<img class="${cls}" src="${safeText(src)}" alt="${safeAlt}" loading="lazy" data-fallbacks="${fallbackList}" onerror="jmImgFallback(this)">`;
}
window.jmImgFallback = function (imgEl) {
  try {
    const list = JSON.parse(imgEl.getAttribute("data-fallbacks") || "[]");
    if (Array.isArray(list) && list.length > 0) {
      const next = list.shift();
      imgEl.setAttribute("data-fallbacks", JSON.stringify(list));
      imgEl.src = next;
      return;
    }
  } catch (e) {}
  imgEl.onerror = null;
  imgEl.style.display = "none";
  const box = document.createElement("div");
  box.textContent = "🛒";
  box.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:76px;font-size:26px;background:#faf7ff;border-radius:6px;";
  imgEl.parentNode && imgEl.parentNode.insertBefore(box, imgEl.nextSibling);
};

function normalizeProducts(rawList) {
  const seenIds = new Set();
  return rawList.map((item, idx) => {
    const copy = { ...item };
    let pid = String(copy.id || `prod-${idx + 1}`);
    if (seenIds.has(pid)) pid = `${pid}-${idx + 1}`;
    seenIds.add(pid);
    copy.id = pid;
    const basePrice = Number(copy.price ?? copy.normalRate ?? copy.quoteRate ?? 0);
    copy.price = Number.isFinite(basePrice) ? basePrice : 0;
    if (!Array.isArray(copy.gallery) || !copy.gallery.length) copy.gallery = getProductGalleryUrls(copy);
    if (!copy.file && copy.gallery && copy.gallery.length) copy.file = copy.gallery[0];
    return copy;
  });
}
function collectExternalProducts() {
  if (Array.isArray(window.ALL_PRODUCTS) && window.ALL_PRODUCTS.length) return normalizeProducts(window.ALL_PRODUCTS);
  const rawList = [], seenArrays = new Set();
  const pushArray = arr => { if (Array.isArray(arr) && !seenArrays.has(arr)) { seenArrays.add(arr); rawList.push(...arr); } };
  for (let i = 1; i <= 2; i++) {
    [window[`products${i}`], window[`product${i}`], window[`PRODUCTS_${i}`], window[`PRODUCTS_DATA_${i}`], window[`products_${i}`], window[`product_data${i}`], window[`JMART_PRODUCTS_${i}`]].forEach(pushArray);
  }
  pushArray(window.PRODUCTS_DATA);
  pushArray(window.product);
  return normalizeProducts(rawList);
}

const products = collectExternalProducts();
window.ALL_PRODUCTS = products;

const categories = [
  ["All Products","☷"],["Budget Bazaar","💰"],["Biscuits & Snacks","🍟"],["Rice & Grains","🌾"],["Pickles & Masala","🥭"],["Noodles","🍜"],
  ["Sugar & Salt","🧂"],["Beverages","🥤"],["Tea & Coffee","☕"],["Household Care","🧽"],["Personal Care","🧼"],["Fresh Produce","🥬"]
];
const SUB_FILTERS = [
  {id:"All",label:"All Items",match:()=>true},
  {id:"BudgetBazaar",label:"Budget Bazaar",match:p=>Number(p.price||0)<=99},
  {id:"Soaps",label:"Soap Bars",match:p=>/soap|beauty bar|dishwash/i.test(p.name)},
  {id:"Hair",label:"Hair Care & Oil",match:p=>/oil|shampoo|pantene|sunsilk|head &|body milk|lotion/i.test(p.name)},
  {id:"Oral",label:"Oral Care",match:p=>/tooth|colgate|closeup|dabur|sensodyne/i.test(p.name)},
  {id:"Deo",label:"Deos & Perfumes",match:p=>/spray|fogg|denver|powder/i.test(p.name)},
  {id:"Grains",label:"Atta, Rice & Dal",match:p=>p.category==="Rice & Grains"||/rice|atta|dal|flour|wheat|sugar|jaggery|tamarind/i.test(p.name)},
  {id:"Noodles",label:"Noodles",match:p=>p.category==="Noodles"},
  {id:"Masala",label:"Masala & Pickles",match:p=>p.category==="Pickles & Masala"},
  {id:"SugarSalt",label:"Sugar & Salt",match:p=>p.category==="Sugar & Salt"},
  {id:"Tea",label:"Tea & Coffee",match:p=>p.category==="Tea & Coffee"},
  {id:"Drinks",label:"Juices & Drinks",match:p=>p.category==="Beverages"},
  {id:"Biscuits",label:"Biscuits & Chips",match:p=>p.category==="Biscuits & Snacks"&&!/dairy milk|kitkat|snickers|bounty|choco/i.test(p.name)},
  {id:"Chocolates",label:"Chocolates",match:p=>/dairy milk|kitkat|snickers|bounty|choco/i.test(p.name)},
  {id:"Home",label:"Laundry & Home",match:p=>p.category==="Household Care"||p.category==="Personal & Home Care"},
  {id:"Fresh",label:"Fresh Produce",match:p=>p.category==="Fresh Produce"}
];

let selectedCategory = "All Products", fkSplitCat = "BudgetBazaar", cart = [], savedAddress = null;
let loggedInUserEmail = localStorage.getItem("jmart_user_email") || null;
let loggedInUserName = localStorage.getItem("jmart_user_name") || "";
let checkoutStep = 1, timerInterval = null, submittingOrder = false;

const JM_FREE_AT = 149, JM_FEE = 20, JM_DISC = 5, JM_MEGA_DISC = 10, JM_FIRST_MIN = 1000, JM_FIRST_OFF = 199;
const JM_I18N = {
  en:{ph:"Search J-Mart.in products...",ticker:"🚚 Orders below ₹{free}: delivery charge ₹{fee}  ·  ₹{free} and above: FREE delivery  ·  🔥 Mega Offer 10% OFF on High MRP  ·  🎁 ₹199 OFF above ₹1000",home:"Home",cats:"Categories",orders:"Orders",account:"Account",cart:"Cart",add:"Add",off:"5% OFF",megaOff:"10% OFF",itemsw:"items",items:"Items",subtotal:"Subtotal",delivery:"Delivery",free:"FREE",total:"Total",addmore:"Add ₹{n} more for free delivery",s_pop:"Sort: Popularity",s_low:"Price: Low to High",s_high:"Price: High to Low",s_az:"Name: A to Z",upi:"UPI / Online Payment (QR Scanner)",payh:"Pay with UPI",proceed:"Proceed to Pay (UPI)",upl:"Upload Payment Proof (Screenshot):",choose:"📷 Choose screenshot",confirm:"Payment Completed / Confirm Order",b1:"🔥 Mega Offer: 10% OFF on High MRP",b2:"💰 Budget Bazaar — Low Price Store",b3:"🎁 ₹199 OFF on ₹1000+ Orders",b4:"Daily essentials, delivered fast"},
  te:{ph:"వస్తువులు లేదా కేటగిరీలు వెతకండి...",ticker:"🚚 ₹{free} లోపు ఆర్డర్లకు డెలివరీ ఛార్జ్ ₹{fee}  ·  ₹{free} పైన ఉచిత డెలివరీ  ·  🔥 Mega Offer: ఎక్కువ MRP వస్తువులపై 10% తగ్గింపు  ·  🎁 ₹1000+ పై ₹199 తగ్గింపు",home:"హోమ్",cats:"కేటగిరీలు",orders:"ఆర్డర్లు",account:"అకౌంట్",cart:"కార్ట్",add:"యాడ్",off:"5% తగ్గింపు",megaOff:"10% తగ్గింపు",itemsw:"వస్తువులు",items:"వస్తువులు",subtotal:"సబ్‌టోటల్",delivery:"డెలివరీ",free:"ఉచితం",total:"మొత్తం",addmore:"ఉచిత డెలివరీకి ఇంకా ₹{n} యాడ్ చేయండి",s_pop:"క్రమం: ప్రజాదరణ",s_low:"ధర: తక్కువ నుండి ఎక్కువ",s_high:"ధర: ఎక్కువ నుండి తక్కువ",s_az:"పేరు: A నుండి Z",upi:"UPI / ఆన్‌లైన్ పేమెంట్ (QR స్కానర్)",payh:"UPI తో చెల్లించండి",proceed:"చెల్లింపుకు కొనసాగండి (UPI)",upl:"పేమెంట్ ప్రూఫ్ (స్క్రీన్‌షాట్) అప్‌లోడ్ చేయండి:",choose:"📷 స్క్రీన్‌షాట్ ఎంచుకోండి",confirm:"పేమెంట్ పూర్తయింది / ఆర్డర్ కన్ఫర్మ్",b1:"🔥 Mega Offer: ఎక్కువ MRP ఐటమ్స్‌పై 10% తగ్గింపు",b2:"💰 Budget Bazaar — తక్కువ ధరల స్టోర్",b3:"🎁 ₹1000 పైన ఆర్డర్‌పై ₹199 తగ్గింపు",b4:"రోజువారీ అవసరాలు, వేగంగా మీ ఇంటికి"}
};
const JM_CAT_TE = {"All Products":"అన్ని వస్తువులు","Budget Bazaar":"బడ్జెట్ బజార్","Biscuits & Snacks":"బిస్కెట్లు & స్నాక్స్","Rice & Grains":"బియ్యం & ధాన్యాలు","Pickles & Masala":"ఊరగాయలు & మసాలాలు","Noodles":"నూడుల్స్","Sugar & Salt":"చక్కెర & ఉప్పు","Beverages":"పానీయాలు","Tea & Coffee":"టీ & కాఫీ","Household Care":"గృహ సంరక్షణ","Personal Care":"వ్యక్తిగత సంరక్షణ","Fresh Produce":"తాజా కూరగాయలు"};
let jmLang = localStorage.getItem("jmart_lang") || "en";
const T = k => ((JM_I18N[jmLang] && JM_I18N[jmLang][k]) || JM_I18N.en[k] || k).replace(/\{fee\}/g, JM_FEE).replace(/\{free\}/g, JM_FREE_AT);
const CT = n => jmLang === "te" && JM_CAT_TE[n] ? JM_CAT_TE[n] : n;
const jmMrp = price => Math.round(price / (1 - JM_DISC / 100));
const jmFirstOrderOff = sub => sub >= JM_FIRST_MIN ? JM_FIRST_OFF : 0;
const jmSub = () => cart.reduce((s,i) => s + i.price * i.quantity, 0);
const jmFee = sub => sub > 0 && sub < JM_FREE_AT ? JM_FEE : 0;
const jmPayable = () => { const s = jmSub(); return Math.max(0, s - jmFirstOrderOff(s)) + jmFee(s); };

function jmCartLine(count) {
  const sub = jmSub(), off = jmFirstOrderOff(sub), fee = jmFee(sub), tot = Math.max(0, sub - off) + fee;
  let t = `${T("items")}: ${count} · ${T("subtotal")}: ₹${sub}`;
  if (off > 0) t += ` · First Order Offer: -₹${off}`;
  t += ` · ${T("delivery")}: ${sub === 0 ? "—" : fee ? "₹" + fee : T("free")} · ${T("total")}: ₹${tot}`;
  if (sub > 0 && off === 0) t += ` — ₹${JM_FIRST_MIN - sub} కలిపితే ₹199 తగ్గింపు`;
  else if (sub > 0 && fee) t += ` — ${T("addmore").replace("{n}", JM_FREE_AT - sub)}`;
  return t;
}
function updateFloatingCart() {
  const count = cart.reduce((s,i) => s + i.quantity, 0), sub = jmSub(), off = jmFirstOrderOff(sub), tot = jmPayable();
  if ($("jmFloatTitle")) $("jmFloatTitle").textContent = `Cart · ${count} ${count === 1 ? "Item" : "Items"} · ₹${tot}`;
  if ($("jmFloatSub")) $("jmFloatSub").textContent = off > 0 ? `₹199 First Order తగ్గింపు వర్తించింది (MRP మొత్తం: ₹${sub})` : sub > 0 ? `₹${Math.max(0, JM_FIRST_MIN - sub)} కలిపితే ₹199 తగ్గింపు పొందండి` : "₹1000+ పై ₹199 First Order ఆఫర్";
}
function jmSwitchTab(tab) {
  $("fkCatOverlay").classList.remove("show"); $("fkAccOverlay").classList.remove("show"); $("ordersOverlay").classList.remove("show"); closeCart();
  document.querySelectorAll(".jm-bn button").forEach(b => b.classList.remove("active"));
  if (tab === "home") { $("navHomeBtn").classList.add("active"); window.scrollTo({top:0,behavior:"smooth"}); }
  else if (tab === "categories") { $("navCatBtn").classList.add("active"); $("fkCatOverlay").classList.add("show"); renderFkSplitCategories(); }
  else if (tab === "orders") { $("navOrdBtn").classList.add("active"); openOrders(); }
  else if (tab === "account") { $("loginNavBtn").classList.add("active"); $("fkAccOverlay").classList.add("show"); renderFkAccountView(); }
  else if (tab === "cart") { $("navCartBtn").classList.add("active"); openCart(); }
}
function renderTopCategoryStrip() {
  $("amzTopStrip").innerHTML = categories.map(([name, icon]) => {
    const sampleProd = products.find(p => p.category === name), sampleUrl = sampleProd ? getProductImgUrl(sampleProd) : "";
    const icoContent = sampleUrl ? `<img src="${safeText(sampleUrl)}" alt="${safeText(name)}" loading="lazy" onerror="this.style.display='none';this.parentNode.textContent='${icon}'">` : icon;
    return `<button type="button" class="amz-strip-item ${selectedCategory === name ? "active" : ""}" onclick="selectCategory('${name}')"><div class="ico">${icoContent}</div><span>${CT(name).split(" ")[0]}</span></button>`;
  }).join("");
}
const jmCardQty = name => cart.filter(i => i.name === name || i.name.indexOf(name + " (") === 0).reduce((s,i) => s + i.quantity, 0);
function jmBtnHtml(idx, customPrice = null) {
  const q = jmCardQty(products[idx].name), pr = customPrice !== null ? customPrice : products[idx].price;
  return q > 0 ? `<div class="jm-cq"><button type="button" onclick="event.stopPropagation();jmCardQByIdx(${idx},-1,${pr})">−</button><span>✓ ${q}</span><button type="button" onclick="event.stopPropagation();jmCardQByIdx(${idx},1,${pr})">+</button></div>` : `<button class="add-button" onclick="event.stopPropagation();addToCart(${idx},${pr})">${T("add")}</button>`;
}
function jmPriceHtml(p, mega = false) {
  const baseMrp = Number(p.mrp || jmMrp(p.price)), finalPrice = mega ? Math.round(baseMrp * (1 - JM_MEGA_DISC / 100)) : Number(p.price);
  return `<div class="jm-pr"><b class="price">₹${finalPrice}</b><s>₹${baseMrp}</s></div>`;
}
function openSubFilterDrawer(subId) { fkSplitCat = subId || "All"; jmSwitchTab("categories"); }
function renderAmazonShelves() {
  const byCat = cat => products.filter(p => p.category === cat);
  const byNames = names => names.map(n => products.find(p => p.name === n)).filter(Boolean);
  const highMrpList = [...products].sort((a,b) => Number(b.mrp || jmMrp(b.price)) - Number(a.mrp || jmMrp(a.price))).slice(0, 12);
  const budgetList = [...products].sort((a,b) => Number(a.price || 0) - Number(b.price || 0)).slice(0, 12);
  const megaCard = p => { const idx = products.indexOf(p), baseMrp = Number(p.mrp || jmMrp(p.price)), megaPrice = Math.round(baseMrp * (1 - JM_MEGA_DISC / 100)); return `<div class="amz-hcard" onclick="jmOpenProd(products[${idx}], ${megaPrice})"><span class="jm-off">${T("megaOff")}</span>${imgTagHtml(p,"",p.name)}<h4>${safeText(p.name)}</h4>${jmPriceHtml(p,true)}${jmBtnHtml(idx,megaPrice)}</div>`; };
  const shelfCard = p => { const idx = products.indexOf(p); return `<div class="amz-hcard" onclick="jmOpenProd(products[${idx}])"><span class="jm-off">${T("off")}</span>${imgTagHtml(p,"",p.name)}<h4>${safeText(p.name)}</h4>${jmPriceHtml(p)}${jmBtnHtml(idx)}</div>`; };
  const rec = byNames(["Aashirvaad Iodized Salt","Tata Tea Chakra Gold Gemini","Maggi Masala Noodles Multipack","Bingo Mad Angles","Coca-Cola","Dove Beauty Bar"]);
  const deals = byNames(["Ariel Complete Plus","Brooke Bond Red Label","Parachute Coconut Oil Jar","Cadbury Dairy Milk","Quaker Oats","Unibic Butter Cookies"]);
  const hair = products.filter(p => /oil|shampoo|pantene|sunsilk|head &|body milk|lotion/i.test(p.name));
  const household = byCat("Household Care").concat(byCat("Sugar & Salt")).concat(byCat("Personal & Home Care"));
  const round = (list, cls) => list.map(t => { const sub = SUB_FILTERS.find(s => s.id === t.id), m = sub ? products.find(sub.match) : null, img = m ? getProductImgUrl(m) : ""; return `<div class="amz-round-tile" onclick="openSubFilterDrawer('${t.id}')"><div class="amz-round-circle ${cls}">${img ? `<img src="${safeText(img)}" alt="${safeText(t.label)}" loading="lazy" onerror="this.style.display='none';this.parentNode.textContent='🛍️'">` : "🛍️"}</div><span>${t.label}</span></div>`; }).join("");
  const groceries = [{id:"BudgetBazaar",label:"Budget Bazaar"},{id:"Grains",label:"Atta, rice & dal"},{id:"SugarSalt",label:"Sugar & salt"},{id:"Masala",label:"Masala & pickles"},{id:"Noodles",label:"Noodles"},{id:"Tea",label:"Tea & coffee"},{id:"Drinks",label:"Juices & cold drinks"},{id:"Biscuits",label:"Chips & biscuits"}];
  const beauty = [{id:"Soaps",label:"Bath & body soaps"},{id:"Hair",label:"Hair care & oils"},{id:"Oral",label:"Oral care"},{id:"Deo",label:"Deos & perfumes"}];
  const sec = (cls,title,linkTxt,subId,list,isMega=false) => `<section class="amz-section ${cls}"><div class="amz-sec-header"><h3>${title}</h3><span onclick="openSubFilterDrawer('${subId}')">${linkTxt} ›</span></div><div class="amz-hscroll">${list.map(isMega?megaCard:shelfCard).join("")}</div></section>`;
  const grid = (title,subId,html) => `<section class="amz-section"><div class="amz-sec-header"><h3>${title}</h3><span onclick="openSubFilterDrawer('${subId}')">See all ›</span></div><div class="amz-round-grid">${html}</div></section>`;
  $("amzShelvesContainer").innerHTML = sec("shade-pink","🔥 Mega Offer · High MRP 10% OFF","See all","All",highMrpList.length?highMrpList:deals,true) + sec("shade-amber","💰 Budget Bazaar · Low Price Store","View all","BudgetBazaar",budgetList.length?budgetList:rec,false) + sec("shade-mint","⭐ Recommended for you","See all","All",rec.length?rec:products.slice(0,10),false) + grid("Groceries & food","Grains",round(groceries,"")) + grid("Beauty & personal care","Soaps",round(beauty,"beauty-bg")) + sec("shade-blue","🧴 Hair oil & Personal care","Explore","Hair",hair,false) + sec("shade-purple","🧺 Household & Kitchen Essentials","See more","Home",household,false);
}
function renderFkSplitCategories() {
  const active = SUB_FILTERS.find(s => s.id === fkSplitCat) || SUB_FILTERS[0];
  $("fkDrawerHeading").textContent = active.label;
  $("fkCatLeft").innerHTML = SUB_FILTERS.map(s => { const m = products.find(s.match), src = m ? getProductImgUrl(m) : ""; return `<button type="button" class="fk-left-item ${fkSplitCat===s.id?"active":""}" onclick="fkSelectSplitCat('${s.id}')"><div class="f-ico">${src?`<img src="${safeText(src)}" alt="${safeText(s.label)}" loading="lazy" onerror="this.style.display='none';this.parentNode.textContent='🛍️'">`:"🛍️"}</div><span>${s.label}</span></button>`; }).join("");
  const items = products.filter(active.match);
  $("fkCatRight").innerHTML = `<div class="fk-right-title">${active.label} (${items.length})</div><div class="fk-right-grid">${items.map(p => { const idx = products.indexOf(p); return `<div class="product" onclick="jmOpenProd(products[${idx}])"><span class="jm-off">${T("off")}</span>${imgTagHtml(p,"",p.name)}<h3>${safeText(p.name)}</h3>${jmPriceHtml(p)}${jmBtnHtml(idx)}</div>`; }).join("")}</div>`;
}
function fkSelectSplitCat(id) { fkSplitCat = id; renderFkSplitCategories(); }
function renderFkAccountView() {
  if (loggedInUserEmail) {
    $("fkAccGreeting").textContent = "Hey, " + (loggedInUserName || loggedInUserEmail.split("@")[0]);
    $("fkAccSub").textContent = loggedInUserEmail;
    $("fkAccDetailsBody").innerHTML = `<p><b>Name:</b> ${safeText(loggedInUserName || "J-Mart Customer")}</p><p><b>Email:</b> ${safeText(loggedInUserEmail)}</p><p><b>Status:</b> Verified Member ✓</p>`;
    $("fkAccAuthBtn").textContent = "Logout"; $("fkAccAuthBtn").style.background = "#d32f2f";
  } else {
    $("fkAccGreeting").textContent = "Hey, Guest User"; $("fkAccSub").textContent = "Log in to view your orders & saved addresses";
    $("fkAccDetailsBody").innerHTML = "<p>You are currently browsing as a guest. Sign in with your email to track orders and sync your cart.</p>";
    $("fkAccAuthBtn").textContent = "Login / Sign Up"; $("fkAccAuthBtn").style.background = "var(--green)";
  }
  $("fkAccAddrBody").innerHTML = savedAddress ? `<b>${safeText(savedAddress.name)}</b> (${safeText(savedAddress.phone)})<br>${safeText(jmFmt(savedAddress))}` : "No delivery address saved yet.";
}
function jmHandleAccAuth() {
  if (loggedInUserEmail) { if (confirm("Logout from J-Mart?")) { loggedInUserEmail = null; loggedInUserName = ""; ["jmart_user_email","jmart_user_name","jmart_session_token"].forEach(k => localStorage.removeItem(k)); checkLoginState(); renderFkAccountView(); } }
  else { jmA = {view:"login",email:"",name:""}; $("jmAuth").classList.add("show"); jmAuthDraw(); }
}
function selectCategory(name) { selectedCategory = name; $("searchInput").value = ""; renderTopCategoryStrip(); renderProducts(); $("productsSection").scrollIntoView({behavior:"smooth"}); }
function jmCardQByIdx(idx, d, customPrice = null) {
  const name = products[idx].name;
  if (d > 0) return addToCart(idx, customPrice);
  let i = cart.findIndex(x => x.name === name);
  if (i < 0) for (let k = cart.length - 1; k >= 0; k--) if (cart[k].name.indexOf(name + " (") === 0) { i = k; break; }
  if (i >= 0) changeQuantity(i, -1);
}
function renderProducts() {
  const query = $("searchInput").value.trim().toLowerCase(), sort = $("sortSelect").value;
  let list = products.filter(p => query ? (p.name||"").toLowerCase().includes(query)||(p.category||"").toLowerCase().includes(query) : selectedCategory==="All Products"?true:selectedCategory==="Budget Bazaar"?Number(p.price||0)<=99:p.category===selectedCategory);
  if (sort === "low") list.sort((a,b) => a.price - b.price);
  if (sort === "high") list.sort((a,b) => b.price - a.price);
  if (sort === "az") list.sort((a,b) => (a.name||"").localeCompare(b.name||""));
  $("sectionTitle").textContent = query ? "🔎 " + $("searchInput").value.trim() : CT(selectedCategory);
  $("itemCount").textContent = `(${list.length} ${T("itemsw")})`;
  if (!list.length) { $("productGrid").innerHTML = '<p class="empty">No products found. Try another search.</p>'; return; }
  $("productGrid").innerHTML = list.map(p => { const i = products.indexOf(p); return `<article class="product" onclick="jmOpenProd(products[${i}])"><span class="jm-off">${T("off")}</span>${imgTagHtml(p,"",p.name)}<h3>${safeText(p.name)}</h3>${jmPriceHtml(p)}${jmBtnHtml(i)}</article>`; }).join("");
}
function addToCart(index, customPrice = null) {
  const product = products[index], price = customPrice !== null ? Number(customPrice) : Number(product.price);
  const found = cart.find(item => item.name === product.name && Number(item.price) === price);
  if (found) found.quantity++; else cart.push({...product, price, quantity: 1});
  updateCart();
}
function updateCart() {
  const count = cart.reduce((s,i) => s + i.quantity, 0);
  $("cartCount").textContent = count;
  $("cartItems").innerHTML = cart.length ? cart.map((item,index) => `<div class="cart-row">${imgTagHtml(item,"",item.name)}<div><div class="cart-product-name">${safeText(item.name)}</div><div class="cart-product-price">₹${item.price} × ${item.quantity} = ₹${item.price*item.quantity}</div><div class="quantity-controls"><button onclick="changeQuantity(${index},-1)">−</button><span>${item.quantity}</span><button onclick="changeQuantity(${index},1)">+</button></div></div><button class="remove-item" onclick="removeItem(${index})" aria-label="Remove">🗑</button></div>`).join("") : '<div class="empty-cart"><div style="font-size:42px">🛒</div><h3>Your J-Mart Cart is empty!</h3><p>Add groceries & daily essentials to get started.</p></div>';
  $("cartTotal").textContent = jmCartLine(count);
  updateFloatingCart(); renderProducts(); renderAmazonShelves();
  if ($("fkCatOverlay").classList.contains("show")) renderFkSplitCategories();
  persistJmartState();
}
function changeQuantity(index, delta) { cart[index].quantity += delta; if (cart[index].quantity <= 0) cart.splice(index,1); updateCart(); }
function removeItem(index) { cart.splice(index,1); updateCart(); }
function openCart() { $("cartPanel").classList.add("open"); }
function closeCart() { $("cartPanel").classList.remove("open"); }
function persistJmartState() { try { localStorage.setItem(JMART_STATE_KEY, JSON.stringify({email:loggedInUserEmail,name:loggedInUserName,address:savedAddress,cart,step:checkoutStep})); } catch (e) {} }
function restoreJmartState() { try { const s = JSON.parse(localStorage.getItem(JMART_STATE_KEY)||"null"); if (!s) return; if (Array.isArray(s.cart)) cart = s.cart; if (s.address) savedAddress = s.address; } catch (e) {} }
function checkLoginState() { $("loginNavText").textContent = loggedInUserEmail ? (loggedInUserName || loggedInUserEmail.split("@")[0]) : T("account"); }
function handlePlaceOrderClick() { if (!cart.length) return alert("మీ కార్ట్ ఖాళీగా ఉంది."); if (!loggedInUserEmail) { alert("దయచేసి ముందుగా లాగిన్ చేయండి."); jmSwitchTab("account"); jmHandleAccAuth(); return; } closeCart(); openFullCheckout(); }

function openFullCheckout() { $("fullCheckoutOverlay").classList.add("show"); $("upiScannerSection").dataset.active = "no"; renderCheckoutItems(); renderSavedAddress(); goCheckoutStep(1); }
function closeFullCheckout() { $("fullCheckoutOverlay").classList.remove("show"); if (timerInterval) clearInterval(timerInterval); $("upiScannerSection").dataset.active = "no"; checkoutStep = 1; }
function updateCheckoutStepUI() {
  let bar = $("checkoutStepBar");
  if (!bar) { bar = document.createElement("div"); bar.id = "checkoutStepBar"; bar.className = "checkout-steps"; $("checkoutMainContainer").querySelector(".checkout-header-bar").after(bar); }
  bar.innerHTML = [1,2,3].map((n,i) => `<div class="checkout-step ${checkoutStep===n?"active":""}">${n}. ${["Address","Payment","Confirm"][i]}</div>`).join("");
  const scanning = checkoutStep === 2 && $("upiScannerSection").dataset.active === "yes";
  $("addressSectionView").style.display = checkoutStep===1?"block":"none";
  $("paymentSectionView").style.display = checkoutStep===2&&!scanning?"block":"none";
  $("upiScannerSection").style.display = scanning?"block":"none";
  $("receiptSection").style.display = checkoutStep===3?"block":"none";
}
function goCheckoutStep(step) { checkoutStep = step; updateCheckoutStepUI(); }
function nextToPayment() { if (!savedAddress) return alert("ముందుగా Delivery Address సేవ్ చేయండి."); goCheckoutStep(2); }
function backToAddress() { if (timerInterval) clearInterval(timerInterval); $("upiScannerSection").dataset.active = "no"; goCheckoutStep(1); }
function renderCheckoutItems() {
  const sub = jmSub(), off = jmFirstOrderOff(sub), fee = jmFee(sub), tot = Math.max(0, sub-off) + fee;
  $("checkoutItemsList").innerHTML = cart.map(item => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #f0f0f0;font-size:13px"><div><b>${safeText(item.name)}</b> × ${item.quantity}</div><div>₹${item.price*item.quantity}</div></div>`).join("") + (off>0?`<div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px;color:var(--green)"><span>First Order Offer (₹1000+)</span><b>-₹${off}</b></div>`:"") + `<div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px"><span>${T("delivery")}</span><b>${fee?"₹"+fee:T("free")}</b></div><div style="display:flex;justify-content:space-between;padding:6px 0;font-size:14px;border-top:1px solid #ddd"><b>${T("total")}</b><b>₹${tot}</b></div>`;
}
function proceedToPaymentOrOrder() {
  if (!savedAddress) { alert("దయచేసి ముందుగా అడ్రస్ సేవ్ చేయండి."); return goCheckoutStep(1); }
  const total = jmPayable(), upiLink = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI)}&pn=J-Mart&am=${total}&cu=INR`;
  $("upiQrImg").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`;
  $("upiIdText").textContent = MERCHANT_UPI; $("upiAmtText").textContent = "₹" + total;
  $("upiScannerSection").dataset.active = "yes"; updateCheckoutStepUI(); startUpiTimer(300);
}
function startUpiTimer(duration) {
  if (timerInterval) clearInterval(timerInterval); let timer = duration;
  const tick = () => { $("timerDisplay").textContent = String(Math.floor(timer/60)).padStart(2,"0")+":"+String(timer%60).padStart(2,"0"); if (--timer<0) { clearInterval(timerInterval); $("upiScannerSection").dataset.active="no"; updateCheckoutStepUI(); alert("సమయం ముగిసింది! దయచేసి మళ్లీ ప్రయత్నించండి."); } };
  tick(); timerInterval = setInterval(tick, 1000);
}
function finalizeVerifiedOrder() {
  if (submittingOrder) return;
  const proof = $("paymentProofInput").files[0];
  if (!proof) return alert("UPI payment screenshot upload చేయండి.");
  if (proof.size > 5*1024*1024) return alert("Screenshot 5 MB కంటే చిన్నదిగా ఉండాలి.");
  if (timerInterval) clearInterval(timerInterval);
  submitOrderToBackend(proof, "upi_pending_review");
}
async function submitOrderToBackend(proofFile, paymentMethod) {
  submittingOrder = true; $("confirmBtn").disabled = true;
  const total = jmPayable(), formData = new FormData();
  formData.append("email", loggedInUserEmail); formData.append("customerName", loggedInUserName);
  formData.append("address", JSON.stringify(savedAddress));
  formData.append("items", JSON.stringify(cart.map(({name,price,quantity}) => ({name,price,quantity}))));
  formData.append("totalAmount", String(total)); formData.append("paymentMethod", paymentMethod);
  if (proofFile) formData.append("paymentProof", proofFile);
  try {
    const token = localStorage.getItem("jmart_session_token");
    const headers = token ? {Authorization:"Bearer "+token} : {};
    const response = await fetch(`${BACKEND_URL}/api/place-order`, {method:"POST", headers, body:formData});
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message || "Order failed");
    $("receiptDetails").innerHTML = `<p><b>Order ID:</b> ${safeText(result.order?.order_number||result.order?.id||"Created")}</p><p><b>Email:</b> ${safeText(loggedInUserEmail)}</p><p><b>Delivery:</b> ${safeText(jmFmt(savedAddress))}</p><p><b>Total:</b> ₹${total}</p>`;
    $("receiptItemsList").innerHTML = cart.map(item => `<div style="display:flex;gap:10px;align-items:center;padding:7px;border-bottom:1px solid #eee">${imgTagHtml(item,"",item.name)}<span>${safeText(item.name)} × ${item.quantity} — ₹${item.price*item.quantity}</span></div>`).join("");
    $("upiScannerSection").dataset.active = "no"; goCheckoutStep(3);
    cart = []; updateCart();
    $("paymentProofInput").value = ""; $("jmFname").textContent = ""; $("jmFprev").style.display = "none";
  } catch (e) { alert("Order error: " + e.message); }
  finally { submittingOrder = false; $("confirmBtn").disabled = false; }
}

let jmStep = 1, jmDraft = {}, jmEditIdx = -1;
const jmFmt = a => `${a.house}, ${a.street}, ${a.landmark?a.landmark+", ":""}${a.city} - ${a.pincode}`;
const jmKey = () => "jmart_address_book_v1:" + (loggedInUserEmail || "guest");
const jmLoad = () => { try { const b = JSON.parse(localStorage.getItem(jmKey())||"null"); if (b&&Array.isArray(b.list)) return b; } catch (e) {} return {list:[],sel:0}; };
const jmSave = b => { try { localStorage.setItem(jmKey(), JSON.stringify(b)); } catch (e) {} };
const jmF = (k,label,ph,extra="") => `<div class="form-group"><label>${label}</label><input type="text" ${extra} value="${safeText(jmDraft[k]||"")}" placeholder="${ph}" oninput="jmDraft.${k}=this.value"></div>`;
function renderSavedAddress() {
  const b = jmLoad(); if (!b.list.length && savedAddress) { b.list=[savedAddress]; b.sel=0; jmSave(b); }
  if (b.list.length) { b.sel=Math.min(b.sel||0,b.list.length-1); savedAddress=b.list[b.sel]; persistJmartState(); }
  const box = $("jmAddrList"); if (!box) return;
  if (!b.list.length) { box.innerHTML='<button type="button" class="place-order" onclick="jmWizard(-1)">+ Add Delivery Address</button>'; return; }
  box.innerHTML = b.list.map((a,i) => `<label class="jm-acard ${i===b.sel?"sel":""}"><input type="radio" name="jmAddrSel" ${i===b.sel?"checked":""} onchange="jmPick(${i})"><div><b>${safeText(a.name)} · ${safeText(a.phone)}</b><br>${safeText(jmFmt(a))}</div></label>`).join("") + `<div class="jm-row"><button type="button" class="place-order jm-ghost" onclick="jmWizard(${b.sel})">✏️ Change</button><button type="button" class="place-order jm-ghost" onclick="jmWizard(-1)">+ Add New</button></div><button type="button" class="place-order jm-blue" onclick="nextToPayment()">Continue to Payment →</button>`;
}
function jmPick(i) { const b=jmLoad(); b.sel=i; jmSave(b); savedAddress=b.list[i]; persistJmartState(); renderSavedAddress(); }
function jmWizard(idx) { const b=jmLoad(); jmEditIdx=idx; jmDraft=idx>=0&&b.list[idx]?Object.assign({},b.list[idx]):{}; jmStep=1; $("jmAddrOverlay").classList.add("show"); jmRenderAddr(); }
function jmCloseAddr() { $("jmAddrOverlay").classList.remove("show"); renderSavedAddress(); renderFkAccountView(); }
function jmBack() { if (jmStep>1) { jmStep--; jmRenderAddr(); } else jmCloseAddr(); }
function jmRenderAddr() {
  $("jmAddrTitle").textContent = jmEditIdx>=0?"Change Address":"Add New Address";
  const bar = `<div class="checkout-steps">${["Contact","Location","Town"].map((s,i)=>`<div class="checkout-step ${jmStep===i+1?"active":""}">${i+1}. ${s}</div>`).join("")}</div>`;
  let f = "";
  if (jmStep===1) f = jmF("name","Full Name","Enter full name") + jmF("phone","Mobile Number","10-digit mobile number",'maxlength="10" inputmode="numeric"');
  if (jmStep===2) f = jmF("house","Flat, House no., Building","e.g. 1/40") + jmF("street","Area, Street, Village","e.g. Vontimitta bus stand") + jmF("landmark","Landmark (Optional)","e.g. Near Ramalayam");
  if (jmStep===3) f = jmF("city","City / Town","e.g. Kadapa") + jmF("pincode","Pincode","e.g. 516213",'maxlength="6" inputmode="numeric"');
  $("jmAddrBody").innerHTML = `${bar}<div class="jm-sec">${f}</div><div class="jm-row"><button class="place-order jm-ghost" onclick="jmBack()">← Back</button><button class="place-order" onclick="jmNext()">${jmStep===3?"Save Address":"Next →"}</button></div>`;
}
function jmNext() {
  const v = k => (jmDraft[k]||"").trim();
  if (jmStep===1) { if (!v("name")) return alert("పేరు ఇవ్వండి."); if (!/^[6-9]\d{9}$/.test(v("phone"))) return alert("దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ ఇవ్వండి."); }
  if (jmStep===2 && (!v("house")||!v("street"))) return alert("ఇల్లు మరియు వీధి వివరాలు ఇవ్వండి.");
  if (jmStep===3) { if (!v("city")||!/^\d{6}$/.test(v("pincode"))) return alert("నగరం మరియు సరైన 6 అంకెల పిన్‌కోడ్ ఇవ్వండి."); const a={name:v("name"),phone:v("phone"),house:v("house"),street:v("street"),landmark:v("landmark"),city:v("city"),pincode:v("pincode")}; const b=jmLoad(); if (jmEditIdx>=0&&b.list[jmEditIdx]){b.list[jmEditIdx]=a;b.sel=jmEditIdx;}else{b.list.push(a);b.sel=b.list.length-1;} jmSave(b); savedAddress=a; persistJmartState(); return jmCloseAddr(); }
  jmStep++; jmRenderAddr();
}

const JM_UNITS = {"Beverages":"ml","Personal Care":"ml","Household Care":"ml","Personal & Home Care":"ml","Tea & Coffee":"g","Rice & Grains":"g","Pickles & Masala":"g","Noodles":"g","Sugar & Salt":"g","Biscuits & Snacks":"g","Fresh Produce":"g"};
const JM_STEPS = [[100,.5],[200,1],[300,1.5]];
let jmP = null, jmV = 1, jmBasePrice = null;
const jmVariants = p => { const u=JM_UNITS[p.category]||"g", base=jmBasePrice!==null?jmBasePrice:p.price; return JM_STEPS.map(([s,m])=>({label:s+" "+u,price:Math.round(base*m)})); };
const jmKeyName = () => `${jmP.name} (${jmVariants(jmP)[jmV].label})`;
const jmCartIdx = () => cart.findIndex(i => i.name === jmKeyName());
function jmOpenProd(p, overridePrice = null) {
  jmP=p; jmV=1; jmBasePrice=overridePrice; const g=getProductGalleryUrls(p);
  $("jmPGal").innerHTML = g.length ? `<div class="jm-gal">${g.map((url,idx)=>`<img src="${safeText(url)}" alt="${safeText(p.name)} - ${idx+1}" loading="lazy" onerror="this.style.display='none'">`).join("")}</div>` : `<div style="padding:32px;text-align:center;font-size:48px;background:#fff">🛒</div>`;
  $("jmProdOverlay").classList.add("show"); jmRenderProd();
}
function jmSize(i) { jmV=i; jmRenderProd(); }
function jmRenderProd() {
  const p=jmP, vs=jmVariants(p), v=vs[jmV]; $("jmPTop").textContent=p.name;
  $("jmPInfo").innerHTML = `<div class="jm-sec"><div class="jm-ptitle">${safeText(p.name)} – ${safeText(v.label)}</div><div class="jm-pprice">₹${v.price}</div></div><div class="jm-sec"><h3>Select Size</h3><div class="jm-chips">${vs.map((x,i)=>`<button type="button" class="jm-chip ${i===jmV?"on":""}" onclick="jmSize(${i})">${safeText(x.label)}<small>₹${x.price}</small></button>`).join("")}</div></div><div class="jm-sec"><h3>Product Details</h3><p class="jm-desc">${safeText(p.description||`${p.name} (${v.label}) — Fresh & genuine ${p.category} product delivered by J-Mart.`)}</p></div>`;
  jmRenderBar();
}
function jmRenderBar() { const q=jmCartIdx()>=0?cart[jmCartIdx()].quantity:0; $("jmPBar").innerHTML=q?`<div class="jm-qty"><button onclick="jmQ(-1)">−</button><span>✓ Added · ${q}</span><button onclick="jmQ(1)">+</button></div>`:'<button class="place-order" onclick="jmQ(1)">Add to Cart</button>'; $("jmPCount").textContent=cart.reduce((s,i)=>s+i.quantity,0); }
function jmQ(d) { const i=jmCartIdx(), v=jmVariants(jmP)[jmV]; if(i<0){if(d>0)cart.push({...jmP,name:jmKeyName(),price:v.price,category:jmP.category,quantity:1});}else{cart[i].quantity+=d;if(cart[i].quantity<=0)cart.splice(i,1);} updateCart(); jmRenderBar(); }
function jmCloseProd() { jmBasePrice=null; $("jmProdOverlay").classList.remove("show"); }

let jmOrders = [];
function openOrders() { if (!loggedInUserEmail) { alert("Your Orders చూడటానికి ముందుగా Login చేయండి."); jmSwitchTab("account"); return; } $("ordersOverlay").classList.add("show"); loadMyOrders(); }
function closeOrders() { $("ordersOverlay").classList.remove("show"); jmSwitchTab("home"); }
async function loadMyOrders() {
  $("ordersEmail").textContent = loggedInUserEmail || ""; $("ordersContent").innerHTML = "<p>Loading orders...</p>";
  try {
    const token = localStorage.getItem("jmart_session_token");
    const res = await fetch(`${BACKEND_URL}/api/orders`, {headers:token?{Authorization:"Bearer "+token}:{}});
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || "Could not load orders");
    jmOrders = data.orders || [];
    if (!jmOrders.length) { $("ordersContent").innerHTML = '<p class="empty-cart">No orders found yet.</p>'; return; }
    $("ordersContent").innerHTML = jmOrders.map((o,n) => { const items=Array.isArray(o.items)?o.items:[]; return `<div class="jm-ocard" onclick="jmShowOrder(${n})"><div class="jm-oinfo"><b>${safeText(items[0]?.name||"Order")}</b><small>${safeText(o.order_status||"Received")} · ₹${o.total_amount}</small></div><span>›</span></div>`; }).join("");
  } catch (e) { $("ordersContent").innerHTML = `<p style="color:#b22">${safeText(e.message)}</p>`; }
}
function jmShowOrder(n) { const o=jmOrders[n]; if(!o)return; const items=Array.isArray(o.items)?o.items:[]; $("jmOrderBody").innerHTML=`<div class="jm-sec"><div class="jm-line"><span>Order ID</span><b>#${safeText(o.order_number||o.id)}</b></div><div class="jm-line"><span>Status</span><b>${safeText(o.order_status||"Received")}</b></div></div><div class="jm-sec"><h3>Items</h3>${items.map(i=>`<div class="jm-item"><div><b>${safeText(i.name)}</b><small>Qty ${i.quantity} × ₹${i.price}</small></div><b>₹${i.price*i.quantity}</b></div>`).join("")}</div><div class="jm-sec"><div class="jm-line t"><span>Total</span><span>₹${o.total_amount}</span></div></div>`; $("jmOrderOverlay").classList.add("show"); }
function jmCloseOrder() { $("jmOrderOverlay").classList.remove("show"); }

let jmA = {view:"login",email:"",name:""};
function jmAuthClose() { $("jmAuth").classList.remove("show"); }
function jmAuthGo(v) { jmA.view=v; jmAuthDraw(); }
const jmI = (id,icon,type,ph,extra="") => `<div class="jm-field"><span class="ic">${icon}</span><input id="${id}" type="${type}" placeholder="${ph}" ${extra}></div>`;
const jmPw = (id,ph) => `<div class="jm-field"><span class="ic">🔒</span><input id="${id}" type="password" placeholder="${ph}"><button type="button" class="jm-eye" onclick="jmEye('${id}')" aria-label="Show password">👁</button></div>`;
function jmEye(id) { const e=$(id); e.type=e.type==="password"?"text":"password"; }
function jmErr(msg) { const e=$("jmAuthErr"); e.textContent=msg; e.classList.add("show"); }
function jmAuthDraw() {
  const v=jmA.view, c=$("jmAuthCard");
  const tabs = `<div class="jm-tabs"><button class="${v==="login"?"on":""}" onclick="jmAuthGo('login')">Login</button><button class="${v.indexOf("signup")===0?"on":""}" onclick="jmAuthGo('signup1')">Sign Up</button></div>`;
  const err = '<div class="jm-err" id="jmAuthErr"></div>';
  if (v==="login") c.innerHTML=`${tabs}<h2>Welcome back 👋</h2>${jmI("jmEmail","✉️","email","Email")}${jmPw("jmPass","Password")}${err}<button class="jm-go" id="jmGo" onclick="jmLogin()">Login →</button><button class="jm-link" onclick="jmAuthGo('forgot1')">Forgot password?</button>`;
  if (v==="signup1") c.innerHTML=`${tabs}<h2>Create account ✨</h2>${jmI("jmName","👤","text","Full name")}${jmI("jmEmail","✉️","email","Email")}${err}<button class="jm-go" id="jmGo" onclick="jmSendOtp(true)">Send OTP →</button>`;
  if (v==="forgot1") c.innerHTML=`<h2>Forgot password 🔑</h2>${jmI("jmEmail","✉️","email","Email")}${err}<button class="jm-go" id="jmGo" onclick="jmSendOtp(false)">Send OTP →</button><button class="jm-link" onclick="jmAuthGo('login')">← Back to Login</button>`;
  if (v==="signup2"||v==="forgot2") c.innerHTML=`<h2>Verify & set password 🔐</h2>${jmI("jmOtp","🔢","text","6-digit OTP",'maxlength="6" class="jm-otp" inputmode="numeric"')}${jmPw("jmPass","New password")}${jmPw("jmPass2","Confirm password")}${err}<button class="jm-go" id="jmGo" onclick="jmSetPassword()">Save →</button>`;
}
async function jmPost(path,body,token) { const h={"Content-Type":"application/json"}; if(token)h.Authorization="Bearer "+token; const res=await fetch(BACKEND_URL+path,{method:"POST",headers:h,body:JSON.stringify(body)}); const data=await res.json().catch(()=>({})); if(!res.ok||data.success===false)throw new Error(data.message||"Request failed"); return data; }
async function jmBusy(fn) { const b=$("jmGo"); if(b)b.disabled=true; try{await fn();}catch(e){jmErr(e.message);}finally{const b2=$("jmGo");if(b2)b2.disabled=false;} }
function jmFinish(email,name,token) { loggedInUserEmail=email; loggedInUserName=name||""; localStorage.setItem("jmart_user_email",email); localStorage.setItem("jmart_user_name",loggedInUserName); localStorage.setItem("jmart_session_token",token); checkLoginState(); renderSavedAddress(); renderFkAccountView(); jmAuthClose(); }
function jmLogin() { const email=$("jmEmail").value.trim(),password=$("jmPass").value; if(!email||!password)return jmErr("Enter email & password."); return jmBusy(async()=>{const d=await jmPost("/api/login",{email,password});jmFinish(email,d.name||d.user?.name||"",d.token);}); }
function jmSendOtp(signup) { const email=$("jmEmail").value.trim(),name=signup?$("jmName").value.trim():""; if(!email)return jmErr("Enter valid email."); return jmBusy(async()=>{await jmPost("/api/send-otp",signup?{email,name}:{email});jmA.email=email;jmA.name=name;jmAuthGo(signup?"signup2":"forgot2");}); }
function jmSetPassword() { const otp=$("jmOtp").value.trim(),p1=$("jmPass").value,p2=$("jmPass2").value; if(p1!==p2||p1.length<6)return jmErr("Passwords must match (min 6 chars)."); return jmBusy(async()=>{const d=await jmPost("/api/verify-otp",{email:jmA.email,otp});await jmPost("/api/set-password",{password:p1},d.token);jmFinish(jmA.email,jmA.name||d.name||"",d.token);}); }

let jmBannerTimer = null;
function jmBuildBanner() {
  const BN = [{k:"b1",bg:"linear-gradient(120deg,#4A148C,#7B1FA2)"},{k:"b2",bg:"linear-gradient(120deg,#311B92,#512DA8)"},{k:"b3",bg:"linear-gradient(120deg,#4A148C,#6A1B9A)"},{k:"b4",bg:"linear-gradient(120deg,#311B92,#7B1FA2)"}];
  const sampleImgs = products.map(getProductImgUrl).filter(Boolean).slice(0, 12);
  const track = $("jmTrack"), dots = $("jmDots");
  track.innerHTML = BN.map((b,sIdx)=>`<div class="jm-slide" style="background:${b.bg}"><h2>${T(b.k)}</h2><div class="imgs">${sampleImgs.slice(sIdx*3,sIdx*3+3).map(u=>`<img src="${safeText(u)}" alt="" loading="lazy" onerror="this.style.display='none'">`).join("")}</div></div>`).join("");
  dots.innerHTML = BN.map((_,i)=>`<i class="${i===0?"on":""}"></i>`).join("");
  track.style.transform = "translateX(0)";
  let idx = 0;
  if (jmBannerTimer) clearInterval(jmBannerTimer);
  jmBannerTimer = setInterval(() => { idx=(idx+1)%BN.length; track.style.transition="transform .5s ease"; track.style.transform=`translateX(-${idx*100}%)`; dots.querySelectorAll("i").forEach((d,i)=>d.className=i===idx?"on":""); }, 3500);
}
function jmApplyLang() {
  document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=T(e.getAttribute("data-i18n")));
  $("searchInput").placeholder = T("ph"); $("jmLangBtn").textContent = jmLang==="te"?"English":"తెలుగు";
  const t = T("ticker"); $("jmTicker").innerHTML = `<span>${t}</span><span>${t}</span>`;
  jmBuildBanner(); renderTopCategoryStrip(); updateCart(); checkLoginState();
  if ($("fkCatOverlay").classList.contains("show")) renderFkSplitCategories();
  if ($("fkAccOverlay").classList.contains("show")) renderFkAccountView();
}
function jmToggleLang() { jmLang = jmLang==="te"?"en":"te"; localStorage.setItem("jmart_lang",jmLang); jmApplyLang(); }

document.addEventListener("DOMContentLoaded", () => {
  $("year").textContent = new Date().getFullYear();
  restoreJmartState(); jmApplyLang();
  setTimeout(() => { const s=$("jmSplash"); if(s){s.classList.add("out");setTimeout(()=>s.remove(),600);} }, 1800);
  $("paymentProofInput").addEventListener("change", function () {
    const file = this.files[0];
    if (file) { $("jmFname").textContent = "✓ "+file.name; $("jmFprev").src = URL.createObjectURL(file); $("jmFprev").style.display = "block"; }
  });
});
