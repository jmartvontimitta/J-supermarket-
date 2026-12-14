// products-3.js
const JMART_MEDIA_BASE_3 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_3 = 8;

function getFolderImageUrl3(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_3 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing3(item) {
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

const JMART_PRODUCTS_3 = [
  // ================= COOLDRINKS FOLDER =================
  {
    id: "cd-1",
    name: "Appy Fizz Sparkling Drink Apple Flavoured 175ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 30,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Appy Fizz",
      modelName: "Sparkling Drink Apple Flavoured",
      weight: "175 ml"
    },
    description: "Refreshing sparkling apple-flavored drink with a crisp fizz.",
    images: [
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-1.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-2.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-3.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-4.jpg"
    ]
  },
  {
    id: "cd-2",
    name: "Appy Fizz Sparkling Drink Apple Flavoured 250ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 28,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Appy Fizz",
      modelName: "Sparkling Drink Apple Flavoured",
      weight: "250 ml"
    },
    description: "Refreshing sparkling apple-flavored drink in a 250ml bottle.",
    images: [
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-1.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-2.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-3.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-4.jpg",
      "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-5.jpg"
    ]
  },
  {
    id: "cd-3",
    name: "Bindu Fizz Jeera Carbonated Masala Soda 300ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 32,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Bindu Fizz",
      modelName: "Jeera Carbonated Masala Soda",
      weight: "300 ml"
    },
    description: "Zesty jeera and masala-spiced carbonated soda for a cooling refreshment.",
    images: [
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-1.jpg",
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-2.jpg",
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-3.jpg",
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-4.jpg",
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-5.jpg",
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-6.jpg",
      "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-7.jpg"
    ]
  },
  {
    id: "cd-4",
    name: "Coca Cola Soft Drink 250ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 36,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Coca-Cola",
      modelName: "Soft Drink",
      weight: "250 ml"
    },
    description: "Classic chilled cola soft drink with signature fizz.",
    images: [
      "Coca_Cola_Soft_Drink_250ml_page-1.jpg",
      "Coca_Cola_Soft_Drink_250ml_page-2.jpg",
      "Coca_Cola_Soft_Drink_250ml_page-3.jpg",
      "Coca_Cola_Soft_Drink_250ml_page-4.jpg",
      "Coca_Cola_Soft_Drink_250ml_page-5.jpg",
      "Coca_Cola_Soft_Drink_250ml_page-6.jpg"
    ]
  },
  {
    id: "cd-5",
    name: "Fanta Orange Soft Drink 250ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 34,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Fanta",
      modelName: "Orange Soft Drink",
      weight: "250 ml"
    },
    description: "Bright, bubbly orange-flavored soft drink for sunny days and meals.",
    images: [
      "Fanta_Orange_Soft_Drink_250ml_page-1.jpg",
      "Fanta_Orange_Soft_Drink_250ml_page-2.jpg",
      "Fanta_Orange_Soft_Drink_250ml_page-3.jpg",
      "Fanta_Orange_Soft_Drink_250ml_page-4.jpg",
      "Fanta_Orange_Soft_Drink_250ml_page-5.jpg",
      "Fanta_Orange_Soft_Drink_250ml_page-6.jpg"
    ]
  },
  {
    id: "cd-6",
    name: "Frooti Mango Drink 10 rupees",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 40,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Frooti",
      modelName: "Mango Drink",
      weight: "10 rupees pack"
    },
    description: "Sweet, rich mango fruit drink in a convenient 10-rupee pack.",
    images: [
      "Frooti_Mango_Drink_10_rupees_page-1.jpg",
      "Frooti_Mango_Drink_10_rupees_page-2.jpg",
      "Frooti_Mango_Drink_10_rupees_page-3.jpg"
    ]
  },
  {
    id: "cd-7",
    name: "Frooti Mango Drink 160ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 35,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Frooti",
      modelName: "Mango Drink",
      weight: "160 ml"
    },
    description: "Delicious mango drink in a handy 160ml pack.",
    images: [
      "Frooti_Mango_Drink_160ml_page-1.jpg",
      "Frooti_Mango_Drink_160ml_page-2.jpg",
      "Frooti_Mango_Drink_160ml_page-3.jpg"
    ]
  },
  {
    id: "cd-8",
    name: "Frooti Mango Drink 2 Ltr",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 18,
    mrp: null,
    quoteRate: 100,
    normalRate: 95,
    highlights: {
      packOf: "1",
      brand: "Frooti",
      modelName: "Mango Drink",
      weight: "2 Ltr"
    },
    description: "Family-size 2-litre mango fruit drink pack for gatherings.",
    images: [
      "Frooti_Mango_Drink_2_Ltr_page-1.jpg",
      "Frooti_Mango_Drink_2_Ltr_page-2.jpg",
      "Frooti_Mango_Drink_2_Ltr_page-3.jpg",
      "Frooti_Mango_Drink_2_Ltr_page-4.jpg",
      "Frooti_Mango_Drink_2_Ltr_page-5.jpg"
    ]
  },
  {
    id: "cd-9",
    name: "Kinley Strong Soda Water 750 ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 26,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Kinley",
      modelName: "Strong Soda Water",
      weight: "750 ml"
    },
    description: "Crisp, strongly carbonated soda water for everyday use and mixing.",
    images: [
      "Kinley_Strong_Soda_Water_750_ml_page-1.jpg",
      "Kinley_Strong_Soda_Water_750_ml_page-2.jpg",
      "Kinley_Strong_Soda_Water_750_ml_page-3.jpg",
      "Kinley_Strong_Soda_Water_750_ml_page-4.jpg"
    ]
  },
  {
    id: "cd-10",
    name: "Limca Lemon N Lime Soft Drink 1 litre",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 24,
    mrp: null,
    quoteRate: 50,
    normalRate: 48,
    highlights: {
      packOf: "1",
      brand: "Limca",
      modelName: "Lemon N Lime Soft Drink",
      weight: "1 litre"
    },
    description: "Tangy lemon-lime carbonated soft drink with a crisp citrus twist.",
    images: [
      "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-1.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-2.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-3.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-4.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-5.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-6.jpg"
    ]
  },
  {
    id: "cd-11",
    name: "Limca Lemon N Lime Soft Drink 250ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 34,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Limca",
      modelName: "Lemon N Lime Soft Drink",
      weight: "250 ml"
    },
    description: "Tangy lemon-lime carbonated soft drink in a single-serve 250ml bottle.",
    images: [
      "Limca_Lemon_N_Lime_Soft_Drink_250ml_page-1.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_250ml_page-2.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_250ml_page-3.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_250ml_page-4.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_250ml_page-5.jpg",
      "Limca_Lemon_N_Lime_Soft_Drink_250ml_page-6.jpg"
    ]
  },
  {
    id: "cd-12",
    name: "Maaza Mango Drink 1.75 ltr",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 20,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1",
      brand: "Maaza",
      modelName: "Mango Drink",
      weight: "1.75 ltr"
    },
    description: "Rich, thick mango drink in a 1.75-litre pack for family occasions.",
    images: [
      "Maaza_Mango_Drink_1_75_ltr_page-1.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-2.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-3.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-4.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-5.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-6.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-7.jpg",
      "Maaza_Mango_Drink_1_75_ltr_page-8.jpg"
    ]
  },
  {
    id: "cd-13",
    name: "Maaza Mango Drink 150ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 38,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Maaza",
      modelName: "Mango Drink",
      weight: "150 ml"
    },
    description: "Smooth mango drink in a compact 150ml pack.",
    images: [
      "Maaza_Mango_Drink_150ml_page-1.jpg",
      "Maaza_Mango_Drink_150ml_page-2.jpg",
      "Maaza_Mango_Drink_150ml_page-3.jpg",
      "Maaza_Mango_Drink_150ml_page-4.jpg",
      "Maaza_Mango_Drink_150ml_page-5.jpg",
      "Maaza_Mango_Drink_150ml_page-6.jpg",
      "Maaza_Mango_Drink_150ml_page-7.jpg",
      "Maaza_Mango_Drink_150ml_page-8.jpg"
    ]
  },
  {
    id: "cd-14",
    name: "Maaza Mango Drink 250ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 35,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Maaza",
      modelName: "Mango Drink",
      weight: "250 ml"
    },
    description: "Rich mango drink in a 250ml bottle for instant refreshment.",
    images: [
      "Maaza_Mango_Drink_250ml_page-1.jpg",
      "Maaza_Mango_Drink_250ml_page-2.jpg",
      "Maaza_Mango_Drink_250ml_page-3.jpg",
      "Maaza_Mango_Drink_250ml_page-4.jpg",
      "Maaza_Mango_Drink_250ml_page-5.jpg",
      "Maaza_Mango_Drink_250ml_page-6.jpg"
    ]
  },
  {
    id: "cd-15",
    name: "Maaza Mango Drink 600 ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 27,
    mrp: null,
    quoteRate: 40,
    normalRate: 38,
    highlights: {
      packOf: "1",
      brand: "Maaza",
      modelName: "Mango Drink",
      weight: "600 ml"
    },
    description: "Thick, flavorful mango drink in a 600ml bottle.",
    images: [
      "Maaza_Mango_Drink_600_ml_page-1.jpg",
      "Maaza_Mango_Drink_600_ml_page-2.jpg",
      "Maaza_Mango_Drink_600_ml_page-3.jpg",
      "Maaza_Mango_Drink_600_ml_page-4.jpg",
      "Maaza_Mango_Drink_600_ml_page-5.jpg",
      "Maaza_Mango_Drink_600_ml_page-6.jpg",
      "Maaza_Mango_Drink_600_ml_page-7.jpg",
      "Maaza_Mango_Drink_600_ml_page-8.jpg"
    ]
  },
  {
    id: "cd-16",
    name: "Minute Maid Pulpy Orange 250ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 30,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Minute Maid",
      modelName: "Pulpy Orange",
      weight: "250 ml"
    },
    description: "Orange juice drink with real fruit pulp for a citrusy burst.",
    images: [
      "Minute_Maid_Pulpy_Orange_250ml_page-1.jpg",
      "Minute_Maid_Pulpy_Orange_250ml_page-2.jpg",
      "Minute_Maid_Pulpy_Orange_250ml_page-3.jpg",
      "Minute_Maid_Pulpy_Orange_250ml_page-4.jpg"
    ]
  },
  {
    id: "cd-17",
    name: "Monster Drink 350ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 22,
    mrp: null,
    quoteRate: 110,
    normalRate: 105,
    highlights: {
      packOf: "1",
      brand: "Monster",
      modelName: "Energy Drink",
      weight: "350 ml"
    },
    description: "Carbonated energy drink in a 350ml can for an active boost.",
    images: [
      "Monster_Drink_350ml_page-1.jpg",
      "Monster_Drink_350ml_page-2.jpg",
      "Monster_Drink_350ml_page-3.jpg",
      "Monster_Drink_350ml_page-4.jpg",
      "Monster_Drink_350ml_page-5.jpg",
      "Monster_Drink_350ml_page-6.jpg",
      "Monster_Drink_350ml_page-7.jpg"
    ]
  },
  {
    id: "cd-18",
    name: "Red Bull Drink 250 ml",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 25,
    mrp: null,
    quoteRate: 125,
    normalRate: 119,
    highlights: {
      packOf: "1",
      brand: "Red Bull",
      modelName: "Energy Drink",
      weight: "250 ml"
    },
    description: "Vitalizing energy drink in a 250ml can for focus and stamina.",
    images: [
      "Red_Bull_Drink_250_ml_page-1.jpg",
      "Red_Bull_Drink_250_ml_page-2.jpg",
      "Red_Bull_Drink_250_ml_page-3.jpg",
      "Red_Bull_Drink_250_ml_page-4.jpg",
      "Red_Bull_Drink_250_ml_page-5.jpg",
      "Red_Bull_Drink_250_ml_page-6.jpg",
      "Red_Bull_Drink_250_ml_page-7.jpg"
    ]
  },
  {
    id: "cd-19",
    name: "Smoodh Chocolate (150 ml)",
    folder: "cooldrinks",
    category: "Cold Drinks",
    stock: 32,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Smoodh",
      modelName: "Chocolate Flavoured Milk",
      weight: "150 ml"
    },
    description: "Smooth, creamy chocolate-flavored milk drink in a 150ml pack.",
    images: [
      "Smoodh Chocolate (150 ml)-1.jpg",
      "Smoodh Chocolate (150 ml)-2.jpg",
      "Smoodh Chocolate (150 ml)-3.jpg",
      "Smoodh Chocolate (150 ml)-4.jpg",
      "Smoodh Chocolate (150 ml)-5.jpg",
      "Smoodh Chocolate (150 ml)-6.jpg"
    ]
  }
];

const products3 = JMART_PRODUCTS_3.map(item => {
  const p = formatProductPricing3(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl3(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products3 = products3;
if (!window.products) {
  window.products = products3;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds3 = new Set();

async function sendLowStockAlertToBackend3(product) {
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

function checkAndNotifyLowStock3(productList = products3) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_3 && !notifiedLowStockIds3.has(product.id)) {
      notifiedLowStockIds3.add(product.id);
      sendLowStockAlertToBackend3(product);
    }
  });
}

function renderSwipeGalleryAndRates3(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_3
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

checkAndNotifyLowStock3(products3);
