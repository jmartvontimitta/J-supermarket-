// products-5.js
const JMART_MEDIA_BASE_5 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_5 = 8;

function getFolderImageUrl5(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_5 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing5(item) {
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

const JMART_PRODUCTS_5 = [
  // ================= FACECREAM FOLDER =================
  {
    id: "fc-1",
    name: "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 35,
    mrp: null,
    quoteRate: 35,
    normalRate: 33,
    highlights: {
      packOf: "1",
      brand: "Glow & Lovely",
      modelName: "Advanced Multi Vitamin Face Cream",
      weight: "15 g"
    },
    description: "Daily multi-vitamin face cream for bright, even-looking skin in a handy 15g pack.",
    images: [
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-1.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-2.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-3.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-4.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-5.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-6.jpg"
    ]
  },
  {
    id: "fc-2",
    name: "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 40,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Glow & Lovely",
      modelName: "Advanced Multi Vitamin Face Cream",
      weight: "9 g"
    },
    description: "Compact 9g pack of Glow & Lovely Advanced Multi Vitamin face cream for everyday use.",
    images: [
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-1.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-2.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-3.jpg",
      "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-4.jpg"
    ]
  },
  {
    id: "fc-3",
    name: "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 195,
    normalRate: 185,
    highlights: {
      packOf: "1",
      brand: "Glow & Lovely",
      modelName: "Advanced Multi Vitamin Skin Treatment Cream",
      weight: "110 g"
    },
    description: "Value 110g pack of multi-vitamin skin treatment cream for daily brightness and care.",
    images: [
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-01.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-02.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-03.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-04.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-05.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-06.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-07.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-08.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-09.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-10.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-11.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-12.jpg"
    ]
  },
  {
    id: "fc-4",
    name: "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 110,
    normalRate: 105,
    highlights: {
      packOf: "1",
      brand: "Glow & Lovely",
      modelName: "Advanced Multi Vitamin Skin Treatment Cream",
      weight: "50 g"
    },
    description: "50g skin treatment cream enriched with vitamins for a fresh, radiant finish.",
    images: [
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-01.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-02.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-03.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-04.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-05.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-06.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-07.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-09.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-10.jpg",
      "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-11.jpg"
    ]
  },
  {
    id: "fc-5",
    name: "POND'S Bright Beauty with SPF 15 PA++ (35 g)",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 90,
    normalRate: 86,
    highlights: {
      packOf: "1",
      brand: "POND'S",
      modelName: "Bright Beauty with SPF 15 PA++",
      weight: "35 g"
    },
    description: "Day face cream with SPF 15 PA++ for sun protection and natural brightness.",
    images: [
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-1.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-2.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-3.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-4.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-5.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-6.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-7.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (35 g)-8.jpg"
    ]
  },
  {
    id: "fc-6",
    name: "POND'S Bright Beauty with SPF 15 PA++ (50 g)",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 120,
    normalRate: 114,
    highlights: {
      packOf: "1",
      brand: "POND'S",
      modelName: "Bright Beauty with SPF 15 PA++",
      weight: "50 g"
    },
    description: "50g face cream with SPF 15 PA++ designed to brighten skin and guard against daily sun.",
    images: [
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-1.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-2.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-3.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-4.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-5.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-6.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-7.jpg",
      "POND'S Bright Beauty with SPF 15 PA++ (50 g)-8.jpg"
    ]
  },
  {
    id: "fc-7",
    name: "Pond's Bright Beauty Light Creme Body Lotion 90ml",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 85,
    normalRate: 81,
    highlights: {
      packOf: "1",
      brand: "POND'S",
      modelName: "Bright Beauty Light Creme Body Lotion",
      weight: "90 ml"
    },
    description: "Lightweight body lotion for soft, hydrated, and bright-looking skin.",
    images: [
      "Pond's Bright Beauty Light Creme Body Lotion 90ml-1.jpg",
      "Pond's Bright Beauty Light Creme Body Lotion 90ml-2.jpg",
      "Pond's Bright Beauty Light Creme Body Lotion 90ml-3.jpg"
    ]
  },
  {
    id: "fc-8",
    name: "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1",
      brand: "POND'S",
      modelName: "Bright Beauty Spot-Less Glow Face Wash",
      weight: "50 g"
    },
    description: "Refreshing daily face wash that removes impurities and leaves skin glowing.",
    images: [
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-1.jpg",
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-2.jpg",
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-3.jpg",
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-4.jpg",
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-5.jpg",
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-6.jpg",
      "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-7.jpg"
    ]
  },
  {
    id: "fc-9",
    name: "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 21,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "POND'S",
      modelName: "Pure Detox Activated Charcoal Face Wash",
      weight: "100 g"
    },
    description: "Activated charcoal face wash formulated to draw out dirt, oil, and pollution particles.",
    images: [
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-01.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-02.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-03.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-04.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-05.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-06.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-07.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-08.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-09.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-10.jpg"
    ]
  },
  {
    id: "fc-10",
    name: "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 29,
    mrp: null,
    quoteRate: 105,
    normalRate: 100,
    highlights: {
      packOf: "1",
      brand: "POND'S",
      modelName: "Pure Detox Activated Charcoal Face Wash",
      weight: "50 g"
    },
    description: "50g pack of activated charcoal face wash for deep cleansing and fresh skin.",
    images: [
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-1.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-2.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-3.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-4.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-5.jpg",
      "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-6.jpg"
    ]
  },
  {
    id: "fc-11",
    name: "Smart and Handsome Men Bright ChargeFace Cream 60 g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 145,
    normalRate: 138,
    highlights: {
      packOf: "1",
      brand: "Smart and Handsome",
      modelName: "Men Bright Charge Face Cream",
      weight: "60 g"
    },
    description: "Face cream formulated for men to help fight dullness and keep skin looking fresh.",
    images: [
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-01.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-02.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-03.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-04.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-05.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-06.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-07.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-08.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-09.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-10.jpg",
      "Smart and Handsome Men Bright ChargeFace Cream 60 g-11.jpg"
    ]
  },
  {
    id: "fc-12",
    name: "White Tone Soft & Smooth Skin TreatmentCream 50 g",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 27,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1",
      brand: "White Tone",
      modelName: "Soft & Smooth Skin Treatment Cream",
      weight: "50 g"
    },
    description: "Soft and smooth skin treatment cream for everyday moisture and a matte finish.",
    images: [
      "White Tone Soft & Smooth Skin TreatmentCream 50 g-1.jpg",
      "White Tone Soft & Smooth Skin TreatmentCream 50 g-2.jpg",
      "White Tone Soft & Smooth Skin TreatmentCream 50 g-3.jpg",
      "White Tone Soft & Smooth Skin TreatmentCream 50 g-4.jpg",
      "White Tone Soft & Smooth Skin TreatmentCream 50 g-5.jpg"
    ]
  },
  {
    id: "fc-13",
    name: "Glow & Lovely Renew Bright Multivitamin Serum in Cream (25 g)",
    folder: "facecream",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 85,
    normalRate: 81,
    highlights: {
      packOf: "1",
      brand: "Glow & Lovely",
      modelName: "Renew Bright Multivitamin Serum in Cream",
      weight: "25 g"
    },
    description: "Lightweight serum-in-cream enriched with multivitamins to boost skin radiance and smoothness.",
    images: [
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-1.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-2.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-3.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-4.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-5.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-6.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-7.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-8.jpg",
      "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-9.jpg"
    ]
  }
];

const products5 = JMART_PRODUCTS_5.map(item => {
  const p = formatProductPricing5(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl5(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products5 = products5;
if (!window.products) {
  window.products = products5;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds5 = new Set();

async function sendLowStockAlertToBackend5(product) {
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

function checkAndNotifyLowStock5(productList = products5) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_5 && !notifiedLowStockIds5.has(product.id)) {
      notifiedLowStockIds5.add(product.id);
      sendLowStockAlertToBackend5(product);
    }
  });
}

function renderSwipeGalleryAndRates5(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_5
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

checkAndNotifyLowStock5(products5);
