// products-13.js
const JMART_MEDIA_BASE_13 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_13 = 8;

function getFolderImageUrl13(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_13 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing13(item) {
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

const JMART_PRODUCTS_13 = [
  // ================= SOAP FOLDER =================
  {
    id: "sp-1",
    name: "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 40,
    normalRate: 38,
    highlights: {
      packOf: "4 Bars",
      brand: "Exo",
      modelName: "Ginger Dishwash Bar with Power Of Bio-Enzymes",
      weight: "4 x 90 g"
    },
    description: "Multipack of 4 ginger dishwash bars with bio-enzymes to remove tough grease and odours.",
    images: [
      "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g-1.jpg",
      "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g-2.jpg",
      "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g-3.jpg",
      "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g-4.jpg",
      "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g-5.jpg",
      "Exo Ginger Dishwash Bar with Power Of Bio-Enzymes 4 x 90 g-6.jpg"
    ]
  },
  {
    id: "sp-2",
    name: "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 110,
    normalRate: 105,
    highlights: {
      packOf: "1",
      brand: "Exo",
      modelName: "Ginger Dishwashing Tub with Power Of Bio-Enzymes",
      weight: "500 g"
    },
    description: "500 g Exo ginger dishwashing tub formulated for deep cleaning of cookware and utensils.",
    images: [
      "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g-1.jpg",
      "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g-2.jpg",
      "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g-3.jpg",
      "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g-4.jpg",
      "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g-5.jpg",
      "Exo Ginger Dishwashing Tub with Power Of Bio-Enzymes 500 g-6.jpg"
    ]
  },
  {
    id: "sp-3",
    name: "Exo Steel Scrubber 1 pc",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 45,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Exo",
      modelName: "Steel Scrubber",
      weight: "1 pc"
    },
    description: "Durable steel scrubber for removing burnt food and tough stains from vessels.",
    images: [
      "Exo Steel Scrubber 1 pc-1.jpg",
      "Exo Steel Scrubber 1 pc-2.jpg",
      "Exo Steel Scrubber 1 pc-3.jpg",
      "Exo Steel Scrubber 1 pc-4.jpg",
      "Exo Steel Scrubber 1 pc-5.jpg"
    ]
  },
  {
    id: "sp-4",
    name: "Mysore Sandal 3 Soap",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 135,
    normalRate: 128,
    highlights: {
      packOf: "3 Soaps",
      brand: "Mysore Sandal",
      modelName: "Mysore Sandal Soap Pack of 3",
      weight: "3 Soaps"
    },
    description: "Pack of 3 classic Mysore Sandal bath soaps with natural sandalwood fragrance.",
    images: [
      "Mysore Sandal 3 Soap-1.jpg",
      "Mysore Sandal 3 Soap-2.jpg",
      "Mysore Sandal 3 Soap-3.jpg",
      "Mysore Sandal 3 Soap-4.jpg"
    ]
  },
  {
    id: "sp-5",
    name: "Mysore sandal soap",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 32,
    mrp: null,
    quoteRate: 48,
    normalRate: 46,
    highlights: {
      packOf: "1",
      brand: "Mysore Sandal",
      modelName: "Mysore Sandal Soap",
      weight: "Standard Pack"
    },
    description: "Traditional sandalwood bath soap for refreshing daily skincare and lasting fragrance.",
    images: [
      "Mysore sandal soap-1.jpg",
      "Mysore sandal soap-2.jpg",
      "Mysore sandal soap-3.jpg",
      "Mysore sandal soap-4.jpg",
      "Mysore sandal soap-5.jpg",
      "Mysore sandal soap-6.jpg"
    ]
  },
  {
    id: "sp-6",
    name: "Nature Power Papaya Beauty Soap",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 45,
    normalRate: 43,
    highlights: {
      packOf: "1",
      brand: "Nature Power",
      modelName: "Papaya Beauty Soap",
      weight: "Standard Pack"
    },
    description: "Papaya beauty bath soap formulated for fresh, glowing, and well-cared skin.",
    images: [
      "Nature Power Papaya Beauty Soap-1.jpg",
      "Nature Power Papaya Beauty Soap-2.jpg",
      "Nature Power Papaya Beauty Soap-3.jpg"
    ]
  },
  {
    id: "sp-7",
    name: "Rin Detergent Bar 120g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 35,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Rin",
      modelName: "Detergent Bar",
      weight: "120 g"
    },
    description: "120 g Rin detergent bar designed for bright whites and effective stain removal.",
    images: [
      "Rin Detergent Bar 120g-1.jpg",
      "Rin Detergent Bar 120g-2.jpg",
      "Rin Detergent Bar 120g-4.jpg",
      "Rin Detergent Bar 120g-5.jpg",
      "Rin Detergent Bar 120g-6.jpg",
      "Rin Detergent Bar 120g-7.jpg",
      "Rin Detergent Bar 120g-8.jpg"
    ]
  },
  {
    id: "sp-8",
    name: "Rin Detergent Bar 230g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 28,
    normalRate: 27,
    highlights: {
      packOf: "1",
      brand: "Rin",
      modelName: "Detergent Bar",
      weight: "230 g"
    },
    description: "230 g Rin detergent bar for everyday laundry brightness and stain cleaning.",
    images: [
      "Rin Detergent Bar 230g-1.jpg",
      "Rin Detergent Bar 230g-2.jpg",
      "Rin Detergent Bar 230g-3.jpg",
      "Rin Detergent Bar 230g-4.jpg",
      "Rin Detergent Bar 230g-5.jpg",
      "Rin Detergent Bar 230g-6.jpg",
      "Rin Detergent Bar 230g-7.jpg"
    ]
  },
  {
    id: "sp-9",
    name: "Rin Matic Top Load Liquid Detergent 850 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 18,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "Rin",
      modelName: "Rin Matic Top Load Liquid Detergent",
      weight: "850 g"
    },
    description: "850 g liquid detergent formulated for top-load washing machines to tackle tough stains.",
    images: [
      "Rin Matic Top Load Liquid Detergent 850 g-1.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-2.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-3.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-4.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-5.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-6.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-7.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-8.jpg",
      "Rin Matic Top Load Liquid Detergent 850 g-9.jpg"
    ]
  },
  {
    id: "sp-10",
    name: "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 210,
    normalRate: 200,
    highlights: {
      packOf: "6 Soaps",
      brand: "Santoor",
      modelName: "Fresh Skin Aloe Vera & Lime Soap",
      weight: "6 x 125 g"
    },
    description: "Value pack of 6 Santoor Aloe Vera & Lime soaps for refreshing, soft skin.",
    images: [
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-1.jpg",
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-2.jpg",
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-3.jpg",
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-4.jpg",
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-5.jpg",
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-6.jpg",
      "Santoor Fresh Skin Aloe Vera & Lime Soap 6 x 125 g-7.jpg"
    ]
  },
  {
    id: "sp-11",
    name: "Santoor Skin Softening Sandal & Almond Milk Soap 5 x 125 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 185,
    normalRate: 176,
    highlights: {
      packOf: "5 Soaps",
      brand: "Santoor",
      modelName: "Skin Softening Sandal & Almond Milk Soap",
      weight: "5 x 125 g"
    },
    description: "Multipack of 5 Santoor Sandal & Almond Milk soaps for soft, nourished skin.",
    images: [
      "Santoor Skin Softening Sandal & Almond Milk Soap 5 x 125 g-1.jpg",
      "Santoor Skin Softening Sandal & Almond Milk Soap 5 x 125 g-2.jpg",
      "Santoor Skin Softening Sandal & Almond Milk Soap 5 x 125 g-3.jpg",
      "Santoor Skin Softening Sandal & Almond Milk Soap 5 x 125 g-4.jpg",
      "Santoor Skin Softening Sandal & Almond Milk Soap 5 x 125 g-5.jpg"
    ]
  },
  {
    id: "sp-12",
    name: "Surf Excel Stain Eraser Detergent Bar 145 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Stain Eraser Detergent Bar",
      weight: "145 g"
    },
    description: "145 g Surf Excel Stain Eraser bar formulated to remove tough food and dirt stains.",
    images: [
      "Surf Excel Stain Eraser Detergent Bar 145 g-1.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-2.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-3.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-4.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-5.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-6.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-7.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-8.jpg",
      "Surf Excel Stain Eraser Detergent Bar 145 g-9.jpg"
    ]
  },
  {
    id: "sp-13",
    name: "Surf Excel Stain Eraser Detergent Bar 84 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 34,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Stain Eraser Detergent Bar",
      weight: "84 g"
    },
    description: "84 g Surf Excel Stain Eraser bar for quick stain removal on collars, cuffs, and garments.",
    images: [
      "Surf Excel Stain Eraser Detergent Bar 84 g-1.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-2.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-3.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-4.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-5.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-6.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-7.jpg"
    ]
  },
  {
    id: "sp-14",
    name: "Vim Dishwash Bar (100 g)",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 40,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Vim",
      modelName: "Dishwash Bar",
      weight: "100 g"
    },
    description: "100 g Vim dishwash bar for sparkling clean utensils and grease removal.",
    images: [
      "Vim Dishwash Bar (100 g)-1.jpg",
      "Vim Dishwash Bar (100 g)-2.jpg",
      "Vim Dishwash Bar (100 g)-3.jpg",
      "Vim Dishwash Bar (100 g)-4.jpg",
      "Vim Dishwash Bar (100 g)-5.jpg",
      "Vim Dishwash Bar (100 g)-6.jpg"
    ]
  },
  {
    id: "sp-15",
    name: "Vim Lemon Dishwash Bar (275 g)",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Vim",
      modelName: "Lemon Dishwash Bar",
      weight: "275 g"
    },
    description: "275 g lemon dishwash bar for tough oil and food residue on dishes.",
    images: [
      "Vim Lemon Dishwash Bar (275 g)-1.jpg",
      "Vim Lemon Dishwash Bar (275 g)-2.jpg",
      "Vim Lemon Dishwash Bar (275 g)-3.jpg",
      "Vim Lemon Dishwash Bar (275 g)-4.jpg",
      "Vim Lemon Dishwash Bar (275 g)-5.jpg",
      "Vim Lemon Dishwash Bar (275 g)-6.jpg",
      "Vim Lemon Dishwash Bar (275 g)-7.jpg"
    ]
  },
  {
    id: "sp-16",
    name: "Vim Lemon Tub Dishwashing Tub 480 g",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Vim",
      modelName: "Lemon Dishwashing Tub",
      weight: "480 g"
    },
    description: "480 g lemon dishwashing tub for everyday dish cleaning with a fresh lemon scent.",
    images: [
      "Vim Lemon Tub Dishwashing Tub 480 g-1.jpg",
      "Vim Lemon Tub Dishwashing Tub 480 g-2.jpg",
      "Vim Lemon Tub Dishwashing Tub 480 g-3.jpg",
      "Vim Lemon Tub Dishwashing Tub 480 g-4.jpg",
      "Vim Lemon Tub Dishwashing Tub 480 g-5.jpg",
      "Vim Lemon Tub Dishwashing Tub 480 g-6.jpg",
      "Vim Lemon Tub Dishwashing Tub 480 g-7.jpg"
    ]
  },
  {
    id: "sp-17",
    name: "santoor orange Soap",
    folder: "soap",
    category: "Personal & Home Care",
    stock: 32,
    mrp: null,
    quoteRate: 38,
    normalRate: 36,
    highlights: {
      packOf: "1",
      brand: "Santoor",
      modelName: "Santoor Orange Soap",
      weight: "Standard Pack"
    },
    description: "Refreshing Santoor soap for smooth, radiant, and everyday clean skin.",
    images: [
      "santoor orange Soap-1.jpg",
      "santoor orange Soap-2.jpg",
      "santoor orange Soap-3.jpg",
      "santoor orange Soap-4.jpg",
      "santoor orange Soap-5.jpg"
    ]
  }
];

const products13 = JMART_PRODUCTS_13.map(item => {
  const p = formatProductPricing13(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl13(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products13 = products13;
if (!window.products) {
  window.products = products13;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds13 = new Set();

async function sendLowStockAlertToBackend13(product) {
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

function checkAndNotifyLowStock13(productList = products13) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_13 && !notifiedLowStockIds13.has(product.id)) {
      notifiedLowStockIds13.add(product.id);
      sendLowStockAlertToBackend13(product);
    }
  });
}

function renderSwipeGalleryAndRates13(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_13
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

checkAndNotifyLowStock13(products13);
