// products-14.js
const JMART_MEDIA_BASE_14 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_14 = 8;

function getFolderImageUrl14(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_14 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing14(item) {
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

const JMART_PRODUCTS_14 = [
  // ================= SPRAY FOLDER =================
  {
    id: "sp-1",
    name: "Denver Caliber Deodorant 150 ml",
    folder: "spray",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "Denver",
      modelName: "Caliber Deodorant",
      weight: "150 ml"
    },
    description: "Long-lasting body deodorant spray designed for everyday freshness and confidence.",
    images: [
      "Denver Caliber Deodorant 150 ml-1.jpg",
      "Denver Caliber Deodorant 150 ml-2.jpg",
      "Denver Caliber Deodorant 150 ml-3.jpg",
      "Denver Caliber Deodorant 150 ml-4.jpg",
      "Denver Caliber Deodorant 150 ml-5.jpg",
      "Denver Caliber Deodorant 150 ml-6.jpg",
      "Denver Caliber Deodorant 150 ml-7.jpg",
      "Denver Caliber Deodorant 150 ml-8.jpg"
    ]
  },
  {
    id: "sp-2",
    name: "Denver Hamilton Men's Deodorant 150 ml",
    folder: "spray",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "Denver",
      modelName: "Hamilton Men's Deodorant",
      weight: "150 ml"
    },
    description: "Refreshing men's deodorant spray formulated to keep body odour away throughout the day.",
    images: [
      "Denver Hamilton Men's Deodorant 150 ml-1.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-2.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-3.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-4.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-5.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-6.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-7.jpg",
      "Denver Hamilton Men's Deodorant 150 ml-8.jpg"
    ]
  },
  {
    id: "sp-3",
    name: "Denver Sporting Club Victor Deodorant Body Spray for men 180ml",
    folder: "spray",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 195,
    normalRate: 185,
    highlights: {
      packOf: "1",
      brand: "Denver",
      modelName: "Sporting Club Victor Deodorant Body Spray for Men",
      weight: "180 ml"
    },
    description: "Energetic deodorant body spray for men crafted for active days and lasting freshness.",
    images: [
      "Denver Sporting Club Victor Deodorant Body Spray for men 180ml-1.jpg",
      "Denver Sporting Club Victor Deodorant Body Spray for men 180ml-2.jpg",
      "Denver Sporting Club Victor Deodorant Body Spray for men 180ml-3.jpg",
      "Denver Sporting Club Victor Deodorant Body Spray for men 180ml-4.jpg",
      "Denver Sporting Club Victor Deodorant Body Spray for men 180ml-5.jpg"
    ]
  },
  {
    id: "sp-4",
    name: "Fogg Absolute Men's Deodorant 150 ml",
    folder: "spray",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 185,
    normalRate: 176,
    highlights: {
      packOf: "1",
      brand: "Fogg",
      modelName: "Absolute Men's Deodorant",
      weight: "150 ml"
    },
    description: "No-gas deodorant body spray for men offering bold fragrance and long-lasting odour protection.",
    images: [
      "Fogg Absolute Men's Deodorant 150 ml-1.jpg",
      "Fogg Absolute Men's Deodorant 150 ml-2.jpg",
      "Fogg Absolute Men's Deodorant 150 ml-3.jpg",
      "Fogg Absolute Men's Deodorant 150 ml-4.jpg"
    ]
  },
  {
    id: "sp-5",
    name: "Fogg Dynamic Men's Deodorant 150 ml",
    folder: "spray",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 185,
    normalRate: 176,
    highlights: {
      packOf: "1",
      brand: "Fogg",
      modelName: "Dynamic Men's Deodorant",
      weight: "150 ml"
    },
    description: "Crisp, dynamic deodorant spray for men designed for everyday wear and freshness.",
    images: [
      "Fogg Dynamic Men's Deodorant 150 ml-1.jpg",
      "Fogg Dynamic Men's Deodorant 150 ml-2.jpg",
      "Fogg Dynamic Men's Deodorant 150 ml-3.jpg",
      "Fogg Dynamic Men's Deodorant 150 ml-4.jpg",
      "Fogg Dynamic Men's Deodorant 150 ml-5.jpg",
      "Fogg Dynamic Men's Deodorant 150 ml-6.jpg",
      "Fogg Dynamic Men's Deodorant 150 ml-7.jpg"
    ]
  },
  {
    id: "sp-6",
    name: "Fogg Napoleon Men's Deodorant 150ml",
    folder: "spray",
    category: "Personal & Home Care",
    stock: 19,
    mrp: null,
    quoteRate: 185,
    normalRate: 176,
    highlights: {
      packOf: "1",
      brand: "Fogg",
      modelName: "Napoleon Men's Deodorant",
      weight: "150 ml"
    },
    description: "Distinctive men's deodorant spray with a refined scent for all-day freshness.",
    images: [
      "Fogg Napoleon Men's Deodorant 150ml-1.jpg",
      "Fogg Napoleon Men's Deodorant 150ml-3.jpg",
      "Fogg Napoleon Men's Deodorant 150ml-4.jpg",
      "Fogg Napoleon Men's Deodorant 150ml-6.jpg",
      "Fogg Napoleon Men's Deodorant 150ml-7.jpg"
    ]
  }
];

const products14 = JMART_PRODUCTS_14.map(item => {
  const p = formatProductPricing14(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl14(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products14 = products14;
if (!window.products) {
  window.products = products14;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds14 = new Set();

async function sendLowStockAlertToBackend14(product) {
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

function checkAndNotifyLowStock14(productList = products14) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_14 && !notifiedLowStockIds14.has(product.id)) {
      notifiedLowStockIds14.add(product.id);
      sendLowStockAlertToBackend14(product);
    }
  });
}

function renderSwipeGalleryAndRates14(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_14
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

checkAndNotifyLowStock14(products14);
