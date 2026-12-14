// products-4.js
const JMART_MEDIA_BASE_4 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_4 = 8;

function getFolderImageUrl4(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_4 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing4(item) {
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

const JMART_PRODUCTS_4 = [
  // ================= DETERGENT FOLDER =================
  {
    id: "dt-1",
    name: "Ariel Perfect Wash Detergent Powder 10 rupees",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 40,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Ariel",
      modelName: "Perfect Wash Detergent Powder",
      weight: "10 rupees pack"
    },
    description: "Effective detergent powder for clean, bright everyday laundry in a convenient 10-rupee pack.",
    images: [
      "Ariel Perfect Wash Detergent Powder 10 rupees-1.jpg"
    ]
  },
  {
    id: "dt-2",
    name: "Ariel Perfect Wash Detergent Powder 1kg",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 130,
    normalRate: 124,
    highlights: {
      packOf: "1",
      brand: "Ariel",
      modelName: "Perfect Wash Detergent Powder",
      weight: "1 kg"
    },
    description: "Powerful stain removal and bright wash results for regular clothes in a 1kg pack.",
    images: [
      "Ariel Perfect Wash Detergent Powder 1kg-01.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-02.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-03.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-04.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-05.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-06.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-07.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-08.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-09.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-10.jpg",
      "Ariel Perfect Wash Detergent Powder 1kg-11.jpg"
    ]
  },
  {
    id: "dt-3",
    name: "Ariel Power Gel Top Load Liquid Detergent 900 g",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 185,
    normalRate: 176,
    highlights: {
      packOf: "1",
      brand: "Ariel",
      modelName: "Power Gel Top Load Liquid Detergent",
      weight: "900 g"
    },
    description: "Concentrated liquid detergent gel formulated for top-load washing machines and tough stains.",
    images: [
      "Ariel Power Gel Top Load Liquid Detergent 900 g-1.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-2.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-3.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-4.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-5.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-6.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-7.jpg",
      "Ariel Power Gel Top Load Liquid Detergent 900 g-8.jpg"
    ]
  },
  {
    id: "dt-4",
    name: "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g",
    folder: "detergent",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1",
      brand: "Closeup",
      modelName: "Everfresh+ Gel Toothpaste (Red Hot)",
      weight: "150 g"
    },
    description: "Red Hot gel toothpaste for long-lasting fresh breath and clean teeth.",
    images: [
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-1.jpg"
    ]
  },
  {
    id: "dt-5",
    name: "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 70,
    normalRate: 67,
    highlights: {
      packOf: "1",
      brand: "Comfort",
      modelName: "After Wash Fabric Conditioner (Lily Fresh)",
      weight: "210 ml"
    },
    description: "Softens clothes and leaves a refreshing lily fragrance after every wash.",
    images: [
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-1.jpg",
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-2.jpg",
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-3.jpg",
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-4.jpg",
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-5.jpg",
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-6.jpg",
      "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-7.jpg"
    ]
  },
  {
    id: "dt-6",
    name: "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 70,
    normalRate: 67,
    highlights: {
      packOf: "1",
      brand: "Comfort",
      modelName: "After Wash Fabric Conditioner - Morning Fresh",
      weight: "210 ml"
    },
    description: "Fabric conditioner with a crisp morning-fresh scent and soft fabric care.",
    images: [
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-1.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-2.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-3.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-4.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-5.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-6.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-7.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-8.jpg"
    ]
  },
  {
    id: "dt-7",
    name: "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 125,
    normalRate: 119,
    highlights: {
      packOf: "1",
      brand: "Comfort",
      modelName: "After Wash Fabric Conditioner - Morning Fresh",
      weight: "430 ml"
    },
    description: "Medium 430ml pack of Morning Fresh fabric conditioner for soft, fragrant laundry.",
    images: [
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-1.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-2.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-3.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-4.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-5.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-6.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-7.jpg",
      "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-8.jpg"
    ]
  },
  {
    id: "dt-8",
    name: "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 140,
    normalRate: 133,
    highlights: {
      packOf: "1",
      brand: "Godrej Fab",
      modelName: "Top Load Liquid Detergent Refill Pouch",
      weight: "800 g"
    },
    description: "Liquid detergent refill pouch designed for top-load washing and effective stain removal.",
    images: [
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-1.jpg",
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-2.jpg",
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-3.jpg",
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-4.jpg",
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-5.jpg",
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-6.jpg",
      "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-7.jpg"
    ]
  },
  {
    id: "dt-9",
    name: "Rin Matic Top Load Liquid Detergent 850 g",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 21,
    mrp: null,
    quoteRate: 150,
    normalRate: 143,
    highlights: {
      packOf: "1",
      brand: "Rin",
      modelName: "Matic Top Load Liquid Detergent",
      weight: "850 g"
    },
    description: "Liquid laundry detergent made for top-load washing machines to keep whites and colors bright.",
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
    id: "dt-10",
    name: "Surf Excel Easy Wash Detergent Powder 1kg",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 135,
    normalRate: 128,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Easy Wash Detergent Powder",
      weight: "1 kg"
    },
    description: "Detergent powder that dissolves easily and tackles tough stains in hand and machine wash.",
    images: [
      "Surf Excel Easy Wash Detergent Powder 1kg-1.jpg",
      "Surf Excel Easy Wash Detergent Powder 1kg-2.jpg",
      "Surf Excel Easy Wash Detergent Powder 1kg-3.jpg",
      "Surf Excel Easy Wash Detergent Powder 1kg-4.jpg",
      "Surf Excel Easy Wash Detergent Powder 1kg-5.jpg",
      "Surf Excel Easy Wash Detergent Powder 1kg-6.jpg"
    ]
  },
  {
    id: "dt-11",
    name: "Surf Excel Quick Wash Detergent Powder 1kg",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 27,
    mrp: null,
    quoteRate: 140,
    normalRate: 133,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Quick Wash Detergent Powder",
      weight: "1 kg"
    },
    description: "Fast-acting detergent powder formulated for quick stain removal and thorough rinsing.",
    images: [
      "Surf Excel Quick Wash Detergent Powder 1kg-1.jpg",
      "Surf Excel Quick Wash Detergent Powder 1kg-2.jpg",
      "Surf Excel Quick Wash Detergent Powder 1kg-3.jpg",
      "Surf Excel Quick Wash Detergent Powder 1kg-4.jpg",
      "Surf Excel Quick Wash Detergent Powder 1kg-5.jpg",
      "Surf Excel Quick Wash Detergent Powder 1kg-6.jpg"
    ]
  },
  {
    id: "dt-12",
    name: "Surf Excel Quick Wash Detergent Powder 10 rupees",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 40,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Quick Wash Detergent Powder",
      weight: "10 rupees pack"
    },
    description: "Compact 10-rupee pack of Surf Excel Quick Wash detergent powder for everyday convenience.",
    images: [
      "Surf Excel Quick Wash Detergent Powder 10 rupees-1.jpg"
    ]
  },
  {
    id: "dt-13",
    name: "Surf Excel Quick Wash Detergent Powder 500 g",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 32,
    mrp: null,
    quoteRate: 75,
    normalRate: 71,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Quick Wash Detergent Powder",
      weight: "500 g"
    },
    description: "500g pack of Surf Excel Quick Wash detergent powder for effective stain removal.",
    images: [
      "Surf Excel Quick Wash Detergent Powder 500 g-1.jpg",
      "Surf Excel Quick Wash Detergent Powder 500 g-2.jpg",
      "Surf Excel Quick Wash Detergent Powder 500 g-3.jpg",
      "Surf Excel Quick Wash Detergent Powder 500 g-4.jpg",
      "Surf Excel Quick Wash Detergent Powder 500 g-5.jpg",
      "Surf Excel Quick Wash Detergent Powder 500 g-6.jpg",
      "Surf Excel Quick Wash Detergent Powder 500 g-7.jpg"
    ]
  },
  {
    id: "dt-14",
    name: "Surf Excel Stain Eraser Detergent Bar 145 g",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 35,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Stain Eraser Detergent Bar",
      weight: "145 g"
    },
    description: "Detergent bar built to target stubborn collar and cuff stains with rich lather.",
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
    id: "dt-15",
    name: "Surf Excel Stain Eraser Detergent Bar 84 g",
    folder: "detergent",
    category: "Detergent & Home Care",
    stock: 38,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Surf Excel",
      modelName: "Stain Eraser Detergent Bar",
      weight: "84 g"
    },
    description: "Handy 84g detergent bar for everyday stain removal and bright washes.",
    images: [
      "Surf Excel Stain Eraser Detergent Bar 84 g-1.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-2.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-3.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-4.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-5.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-6.jpg",
      "Surf Excel Stain Eraser Detergent Bar 84 g-7.jpg"
    ]
  }
];

const products4 = JMART_PRODUCTS_4.map(item => {
  const p = formatProductPricing4(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl4(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products4 = products4;
if (!window.products) {
  window.products = products4;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds4 = new Set();

async function sendLowStockAlertToBackend4(product) {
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

function checkAndNotifyLowStock4(productList = products4) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_4 && !notifiedLowStockIds4.has(product.id)) {
      notifiedLowStockIds4.add(product.id);
      sendLowStockAlertToBackend4(product);
    }
  });
}

function renderSwipeGalleryAndRates4(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_4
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

checkAndNotifyLowStock4(products4);
