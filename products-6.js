// products-6.js
const JMART_MEDIA_BASE_6 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_6 = 8;

function getFolderImageUrl6(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_6 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing6(item) {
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

const JMART_PRODUCTS_6 = [
  // ================= FASTFOODITEMS FOLDER =================
  {
    id: "ff-1",
    name: "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 28,
    mrp: null,
    quoteRate: 55,
    normalRate: 52,
    highlights: {
      packOf: "1",
      brand: "Ching's Secret",
      modelName: "Dark Soy Sauce Rich, Brown and Zesty",
      weight: "210 g"
    },
    description: "Rich, deep, and zesty dark soy sauce perfect for authentic Indo-Chinese stir-fries, marinades, and dipping.",
    images: [
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-1.jpg",
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-2.jpg",
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-3.jpg",
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-4.jpg",
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-5.jpg",
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-6.jpg",
      "Ching's Secret Dark Soy Sauce Rich, Brown and Zesty 210g-7.jpg"
    ]
  },
  {
    id: "ff-2",
    name: "Ching's Secret Green Chilli Sauce 190 g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 30,
    mrp: null,
    quoteRate: 50,
    normalRate: 47,
    highlights: {
      packOf: "1",
      brand: "Ching's Secret",
      modelName: "Green Chilli Sauce",
      weight: "190 g"
    },
    description: "Zesty and sharp green chilli sauce crafted with fresh green chillies and secret spices to elevate snacks and Chinese dishes.",
    images: [
      "Ching's Secret Green Chilli Sauce 190 g-1.jpg",
      "Ching's Secret Green Chilli Sauce 190 g-2.jpg",
      "Ching's Secret Green Chilli Sauce 190 g-3.jpg",
      "Ching's Secret Green Chilli Sauce 190 g-4.jpg",
      "Ching's Secret Green Chilli Sauce 190 g-5.jpg",
      "Ching's Secret Green Chilli Sauce 190 g-6.jpg",
      "Ching's Secret Green Chilli Sauce 190 g-7.jpg"
    ]
  },
  {
    id: "ff-3",
    name: "Ching's Secret Red Chilli Sauce, Bold, Fiery & Aromatic 200 g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 26,
    mrp: null,
    quoteRate: 50,
    normalRate: 47,
    highlights: {
      packOf: "1",
      brand: "Ching's Secret",
      modelName: "Red Chilli Sauce, Bold, Fiery & Aromatic",
      weight: "200 g"
    },
    description: "Fiery, tangy red chilli sauce packed with bold heat and rich aroma, ideal for noodles, fried rice, and as a spicy dip.",
    images: [
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-1.jpg",
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-2.jpg",
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-3.jpg",
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-4.jpg",
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-5.jpg",
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-6.jpg",
      "Ching's Secret Red Chilli Sauce, Bold, Fiery &Aromatic 200 g-7.jpg"
    ]
  },
  {
    id: "ff-4",
    name: "Ching's Secret Superior Dark Soy Sauce Combo 210 g + 190 g + 200 g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 18,
    mrp: null,
    quoteRate: 140,
    normalRate: 133,
    highlights: {
      packOf: "3-in-1 Combo",
      brand: "Ching's Secret",
      modelName: "Superior Dark Soy Sauce Combo (Soy + Green Chilli + Red Chilli)",
      weight: "210 g + 190 g + 200 g"
    },
    description: "The ultimate Indo-Chinese kitchen trio combo pack containing Dark Soy Sauce, Green Chilli Sauce, and Red Chilli Sauce for restaurant-style dishes at home.",
    images: [
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-01.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-02.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-03.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-04.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-05.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-06.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-07.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-08.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-09.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-10.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-11.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-12.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-13.jpg",
      "Ching's Secret Superior Dark Soy Sauce Combo210 g + 190 g + 200 g-14.jpg"
    ]
  },
  {
    id: "ff-5",
    name: "Hellmann's Real Mayonnaise 250g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 22,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Hellmann's",
      modelName: "Real Mayonnaise",
      weight: "250 g"
    },
    description: "Rich and creamy real mayonnaise ideal for sandwiches, burgers, wraps, salads, and dips.",
    images: [
      "Hellmann's Real Mayonnaise 250g-01.jpg",
      "Hellmann's Real Mayonnaise 250g-02.jpg",
      "Hellmann's Real Mayonnaise 250g-03.jpg",
      "Hellmann's Real Mayonnaise 250g-04.jpg",
      "Hellmann's Real Mayonnaise 250g-05.jpg",
      "Hellmann's Real Mayonnaise 250g-06.jpg",
      "Hellmann's Real Mayonnaise 250g-07.jpg",
      "Hellmann's Real Mayonnaise 250g-08.jpg",
      "Hellmann's Real Mayonnaise 250g-09.jpg",
      "Hellmann's Real Mayonnaise 250g-10.jpg"
    ]
  },
  {
    id: "ff-6",
    name: "Kwality Custard Powder 100 g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 32,
    mrp: null,
    quoteRate: 45,
    normalRate: 43,
    highlights: {
      packOf: "1",
      brand: "Kwality",
      modelName: "Custard Powder",
      weight: "100 g"
    },
    description: "Smooth and flavorful custard powder for preparing classic fruit custards, puddings, and desserts.",
    images: [
      "Kwality Custard Powder 100 g-1.jpg",
      "Kwality Custard Powder 100 g-2.jpg",
      "Kwality Custard Powder 100 g-3.jpg",
      "Kwality Custard Powder 100 g-4.jpg",
      "Kwality Custard Powder 100 g-5.jpg",
      "Kwality Custard Powder 100 g-6.jpg",
      "Kwality Custard Powder 100 g-7.jpg",
      "Kwality Custard Powder 100 g-8.jpg"
    ]
  },
  {
    id: "ff-7",
    name: "Yippee Magic Masala Instant Noodles with Added Veggies 280 g",
    folder: "fastfooditems",
    category: "Groceries",
    stock: 35,
    mrp: null,
    quoteRate: 60,
    normalRate: 57,
    highlights: {
      packOf: "1",
      brand: "Yippee!",
      modelName: "Magic Masala Instant Noodles with Added Veggies",
      weight: "280 g"
    },
    description: "Non-sticky, slurpy instant noodles with magic masala seasoning and real vegetable bits for a quick snack or meal.",
    images: [
      "Yippee Magic Masala Instant Noodles withAdded Veggies 280 g-1.jpg",
      "Yippee Magic Masala Instant Noodles withAdded Veggies 280 g-2.jpg",
      "Yippee Magic Masala Instant Noodles withAdded Veggies 280 g-3.jpg",
      "Yippee Magic Masala Instant Noodles withAdded Veggies 280 g-4.jpg",
      "Yippee Magic Masala Instant Noodles withAdded Veggies 280 g-5.jpg",
      "Yippee Magic Masala Instant Noodles withAdded Veggies 280 g-6.jpg"
    ]
  }
];

const products6 = JMART_PRODUCTS_6.map(item => {
  const p = formatProductPricing6(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl6(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products6 = products6;
if (!window.products) {
  window.products = products6;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds6 = new Set();

async function sendLowStockAlertToBackend6(product) {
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

function checkAndNotifyLowStock6(productList = products6) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_6 && !notifiedLowStockIds6.has(product.id)) {
      notifiedLowStockIds6.add(product.id);
      sendLowStockAlertToBackend6(product);
    }
  });
}

function renderSwipeGalleryAndRates6(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_6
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

checkAndNotifyLowStock6(products6);
