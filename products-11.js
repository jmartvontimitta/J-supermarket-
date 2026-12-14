// products-11.js
const JMART_MEDIA_BASE_11 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_11 = 8;

function getFolderImageUrl11(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_11 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing11(item) {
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

const JMART_PRODUCTS_11 = [
  // ================= POWDER FOLDER =================
  {
    id: "pw-1",
    name: "Gokul Santol Pure Sandalwood TalcumPowder 140g",
    folder: "powder",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 75,
    normalRate: 71,
    highlights: {
      packOf: "1",
      brand: "Gokul Santol",
      modelName: "Pure Sandalwood Talcum Powder",
      weight: "140 g"
    },
    description: "Refreshing sandalwood-scented talcum powder for cool, dry skin comfort.",
    images: [
      "Gokul Santol Pure Sandalwood TalcumPowder 140g-1.jpg",
      "Gokul Santol Pure Sandalwood TalcumPowder 140g-2.jpg",
      "Gokul Santol Pure Sandalwood TalcumPowder 140g-3.jpg",
      "Gokul Santol Pure Sandalwood TalcumPowder 140g-4.jpg",
      "Gokul Santol Pure Sandalwood TalcumPowder 140g-5.jpg"
    ]
  },
  {
    id: "pw-2",
    name: "NESTLE Milkmaid Partly Skimmed Sweetened Condensed Milk (380 g)",
    folder: "powder",
    category: "Groceries",
    stock: 20,
    mrp: null,
    quoteRate: 145,
    normalRate: 138,
    highlights: {
      packOf: "1",
      brand: "Nestle",
      modelName: "Milkmaid Partly Skimmed Sweetened Condensed Milk",
      weight: "380 g"
    },
    description: "Rich and creamy sweetened condensed milk for desserts, kheer, payasam, and baking.",
    images: [
      "NESTLE Milkmaid Partly Skimmed Sweetened Condensed Milk (380 g)-1.jpg",
      "NESTLE Milkmaid Partly Skimmed Sweetened Condensed Milk (380 g)-2.jpg",
      "NESTLE Milkmaid Partly Skimmed Sweetened Condensed Milk (380 g)-3.jpg",
      "NESTLE Milkmaid Partly Skimmed Sweetened Condensed Milk (380 g)-4.jpg",
      "NESTLE Milkmaid Partly Skimmed Sweetened Condensed Milk (380 g)-5.jpg"
    ]
  },
  {
    id: "pw-3",
    name: "Nestle Everyday Dairy Creamer Milk Powder (200g)",
    folder: "powder",
    category: "Groceries",
    stock: 28,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Nestle",
      modelName: "Everyday Dairy Creamer Milk Powder",
      weight: "200 g"
    },
    description: "200 g dairy creamer milk powder for thick, creamy tea, coffee, and sweets.",
    images: [
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-1.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-2.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-3.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-4.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-5.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-6.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (200g)-7.jpg"
    ]
  },
  {
    id: "pw-4",
    name: "Nestle Everyday Dairy Creamer Milk Powder (400g)",
    folder: "powder",
    category: "Groceries",
    stock: 22,
    mrp: null,
    quoteRate: 215,
    normalRate: 204,
    highlights: {
      packOf: "1",
      brand: "Nestle",
      modelName: "Everyday Dairy Creamer Milk Powder",
      weight: "400 g"
    },
    description: "400 g value pack of dairy creamer milk powder for daily beverages and dessert preparation.",
    images: [
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-1.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-2.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-3.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-4.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-5.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-6.jpg",
      "Nestle Everyday Dairy Creamer Milk Powder (400g)-7.jpg"
    ]
  }
];

const products11 = JMART_PRODUCTS_11.map(item => {
  const p = formatProductPricing11(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl11(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products11 = products11;
if (!window.products) {
  window.products = products11;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds11 = new Set();

async function sendLowStockAlertToBackend11(product) {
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

function checkAndNotifyLowStock11(productList = products11) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_11 && !notifiedLowStockIds11.has(product.id)) {
      notifiedLowStockIds11.add(product.id);
      sendLowStockAlertToBackend11(product);
    }
  });
}

function renderSwipeGalleryAndRates11(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_11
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

checkAndNotifyLowStock11(products11);
