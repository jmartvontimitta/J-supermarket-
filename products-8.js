// products-8.js
const JMART_MEDIA_BASE_8 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_8 = 8;

function getFolderImageUrl8(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_8 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing8(item) {
  const quoteRate = Number(item.quoteRate) || 0;
  const normalRate = Number(item.normalRate) || 0;
  const mrp = item.mrp ? Number(item.mrp) : null;
  const finalPrice = mrp ? Math.round(mrp * 0.95) : normalRate;

  return {
    mrpHtml: mrp ? `<s>₹${mrp}</s>` : "",
    finalPrice,
    quoteRate,
    normalRate
  };
}

const JMART_PRODUCTS_8 = [
  // ================= MASALA FOLDER =================
  {
    id: "ms-1",
    name: "Aachi Chicken Masala 18g",
    folder: "masala",
    category: "Groceries",
    stock: 35,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Aachi",
      modelName: "Chicken Masala",
      weight: "18 g"
    },
    description: "Aromatic spice blend crafted for flavorful chicken curries, gravies, and roasts.",
    images: [
      "Aachi Chicken Masala 18g-1.jpg",
      "Aachi Chicken Masala 18g-2.jpg",
      "Aachi Chicken Masala 18g-3.jpg",
      "Aachi Chicken Masala 18g-4.jpg"
    ]
  },
  {
    id: "ms-2",
    name: "Aachi Garam Masala - 15g",
    folder: "masala",
    category: "Groceries",
    stock: 32,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Aachi",
      modelName: "Garam Masala",
      weight: "15 g"
    },
    description: "Traditional roasted spice blend that adds warmth, aroma, and rich taste to curries and rice dishes.",
    images: [
      "Aachi Garam Masala - 15g-1.jpg",
      "Aachi Garam Masala - 15g-2.jpg"
    ]
  }
];

const products8 = JMART_PRODUCTS_8.map(item => {
  const p = formatProductPricing8(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl8(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products8 = products8;
if (!window.products) {
  window.products = products8;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds8 = new Set();

async function sendLowStockAlertToBackend8(product) {
  const BACKEND_ALERT_URL = "/api/low-stock-alert";
  const payload = {
    id: product.id,
    name: product.name,
    category: product.category,
    stock: product.stock,
    message: `Low stock alert: ${product.name} has only ${product.stock} left. Hurry up!`
  };

  console.warn(payload.message);

  try {
    await fetch(BACKEND_ALERT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.debug("Backend alert pending connection:", err);
  }
}

function checkAndNotifyLowStock8(productList = products8) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_8 && !notifiedLowStockIds8.has(product.id)) {
      notifiedLowStockIds8.add(product.id);
      sendLowStockAlertToBackend8(product);
    }
  });
}

function renderSwipeGalleryAndRates8(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_8
    ? `<div style="color:#d9381e;font-weight:600;font-size:12px;margin-top:6px;">
        Only ${product.stock} left! Hurry up
      </div>`
    : "";

  const hl = product.highlights ? `
    <div style="background:#f9f9f9;padding:10px;border-radius:8px;margin:10px 0;font-size:12px;">
      <h4 style="margin-bottom:6px;color:#333;">Product Highlights</h4>
      <div>Pack of: <b>${product.highlights.packOf}</b></div>
      <div>Brand: <b>${product.highlights.brand}</b></div>
      <div>Model Name: <b>${product.highlights.modelName}</b></div>
      <div>Weight: <b>${product.highlights.weight}</b></div>
    </div>
  ` : "";

  const desc = product.description ? `
    <div style="font-size:12px;color:#666;margin-top:10px;line-height:1.4;">
      ${product.description}
    </div>
  ` : "";

  return `
    <div class="jm-pr">
      <b class="price">₹${product.price}</b> ${mrpTag}
    </div>
    <div style="font-size:12px;color:#555;margin-top:4px">
      <span>Quotation Rate: <b>₹${product.quoteRate}</b></span> ·
      <span>Normal Rate: <b>₹${product.normalRate}</b></span>
    </div>
    ${customerStockNotice}
    ${hl}
    ${desc}
  `;
}

checkAndNotifyLowStock8(products8);
