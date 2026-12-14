// products-15.js
const JMART_MEDIA_BASE_15 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_15 = 8;

function getFolderImageUrl15(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_15 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing15(item) {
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

function buildWeightVariants15(base250Price, include250 = true) {
  const rate250 = Number(base250Price) || 25;
  const rate500 = rate250 * 2;
  const rate1kg = (rate250 * 4) - 2; // 1 kg కొంటే ₹2 తగ్గింపు
  const rate2kg = (rate250 * 8) - 5; // 2 kg కొంటే ₹5 తగ్గింపు

  const variants = [];
  if (include250) {
    variants.push({ label: "250 grams", weight: "250 g", quoteRate: rate250, normalRate: rate250 });
  }
  variants.push(
    { label: "500 grams", weight: "500 g", quoteRate: rate500, normalRate: rate500 },
    { label: "1 kg", weight: "1 kg", quoteRate: rate1kg, normalRate: rate1kg },
    { label: "2 kg", weight: "2 kg", quoteRate: rate2kg, normalRate: rate2kg }
  );
  return variants;
}

const JMART_PRODUCTS_15 = [
  // ================= GROCERIES FOLDER =================
  {
    id: "gr-1",
    name: "Black Eyed Peas తెల్ల అలసందలు",
    folder: "groceries",
    category: "Groceries",
    stock: 30,
    mrp: null,
    quoteRate: 30,
    normalRate: 30,
    weightOptions: buildWeightVariants15(30, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Black Eyed Peas (తెల్ల అలసందలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Quality white black-eyed peas (తెల్ల అలసందలు) available in 250g, 500g, 1kg, and 2kg packs.",
    images: [
      "Black Eyed Peas తెల్ల అలసందలు-1.jpg",
      "Black Eyed Peas తెల్ల అలసందలు-2.jpg"
    ]
  },
  {
    id: "gr-2",
    name: "Chana Dal శనగపప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 32,
    mrp: null,
    quoteRate: 26,
    normalRate: 26,
    weightOptions: buildWeightVariants15(26, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Chana Dal (శనగపప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Clean and wholesome chana dal (శనగపప్పు) for everyday cooking, sweets, and snacks.",
    images: [
      "Chana Dal శనగపప్పు-1.jpg",
      "Chana Dal శనగపప్పు-2.jpg"
    ]
  },
  {
    id: "gr-3",
    name: "Coriander Seeds ధనియాలు",
    folder: "groceries",
    category: "Groceries",
    stock: 28,
    mrp: null,
    quoteRate: 35,
    normalRate: 35,
    weightOptions: buildWeightVariants15(35, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Coriander Seeds (ధనియాలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Aromatic whole coriander seeds (ధనియాలు) for masalas, curries, and spice blends.",
    images: [
      "Coriander Seeds ధనియాలు-1.jpg",
      "Coriander Seeds ధనియాలు-2.jpg"
    ]
  },
  {
    id: "gr-4",
    name: "Cowpea Dal అలసంద బేడలు",
    folder: "groceries",
    category: "Groceries",
    stock: 26,
    mrp: null,
    quoteRate: 32,
    normalRate: 32,
    weightOptions: buildWeightVariants15(32, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Cowpea Dal (అలసంద బేడలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Split cowpea dal (అలసంద బేడలు) suitable for traditional curries and daily meals.",
    images: [
      "Cowpea Dal అలసంద బేడలు-1.jpg",
      "Cowpea Dal అలసంద బేడలు-2.jpg"
    ]
  },
  {
    id: "gr-5",
    name: "Dried Red Chillies ఎండు మిరపకాయలు",
    folder: "groceries",
    category: "Groceries",
    stock: 30,
    mrp: null,
    quoteRate: 55,
    normalRate: 55,
    weightOptions: buildWeightVariants15(55, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Dried Red Chillies (ఎండు మిరపకాయలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Flavorful dried red chillies (ఎండు మిరపకాయలు) for tempering, pickles, and chilli powder.",
    images: [
      "Dried Red Chillies ఎండు మిరపకాయలు-1.jpg",
      "Dried Red Chillies ఎండు మిరపకాయలు-2.jpg"
    ]
  },
  {
    id: "gr-6",
    name: "Dried Red Chillies ఎండు మిరపకాయలు (Special)",
    folder: "groceries",
    category: "Groceries",
    stock: 24,
    mrp: null,
    quoteRate: 60,
    normalRate: 60,
    weightOptions: buildWeightVariants15(60, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Dried Red Chillies (ఎండు మిరపకాయలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Selected dried red chillies (ఎండు మిరపకాయలు) packed for rich color and spice.",
    images: [
      "Dried_Red_Chillies_ఎ_ండు_మి_రపక_యల_-1.jpg",
      "Dried_Red_Chillies_ఎ_ండు_మి_రపక_యల_-2.jpg"
    ]
  },
  {
    id: "gr-7",
    name: "Dry Coconut ఎండు కొబ్బరి",
    folder: "groceries",
    category: "Groceries",
    stock: 25,
    mrp: null,
    quoteRate: 45,
    normalRate: 45,
    weightOptions: buildWeightVariants15(45, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Dry Coconut (ఎండు కొబ్బరి)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Whole dry coconut (ఎండు కొబ్బరి) ideal for gravies, podis, sweets, and pooja needs.",
    images: [
      "Dry Coconut ఎండు కొబ్బరి-1.jpg",
      "Dry Coconut ఎండు కొబ్బరి-2.jpg"
    ]
  },
  {
    id: "gr-8",
    name: "Field Beans అనుములు",
    folder: "groceries",
    category: "Groceries",
    stock: 22,
    mrp: null,
    quoteRate: 34,
    normalRate: 34,
    weightOptions: buildWeightVariants15(34, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Field Beans (అనుములు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Nutritious field beans (అనుములు) for traditional meals and healthy home cooking.",
    images: [
      "Field Beans అనుములు-1.jpg",
      "Field Beans అనుములు-2.jpg"
    ]
  },
  {
    id: "gr-9",
    name: "Gram Flour శెనగపిండి (senagapindi)",
    folder: "groceries",
    category: "Groceries",
    stock: 35,
    mrp: null,
    quoteRate: 28,
    normalRate: 28,
    weightOptions: buildWeightVariants15(28, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Gram Flour (శెనగపిండి)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Fine gram flour (శెనగపిండి) for bajji, bonda, laddoo, and everyday kitchen recipes.",
    images: [
      "Gram Flour శెనగపిండి(senagapindi)-1.jpg",
      "Gram Flour శెనగపిండి(senagapindi)-2.jpg"
    ]
  },
  {
    id: "gr-10",
    name: "Jaggery బెల్లం (Bellam)",
    folder: "groceries",
    category: "Groceries",
    stock: 40,
    mrp: null,
    quoteRate: 20,
    normalRate: 20,
    weightOptions: buildWeightVariants15(20, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Jaggery (బెల్లం)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Natural jaggery (బెల్లం) for sweets, payasam, and daily household use.",
    images: [
      "Jaggery బెల్లం (Bellam)-1.jpg",
      "Jaggery బెల్లం (Bellam)-2.jpg"
    ]
  },
  {
    id: "gr-11",
    name: "Moong Dal పెసరపప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 34,
    mrp: null,
    quoteRate: 35,
    normalRate: 35,
    weightOptions: buildWeightVariants15(35, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Moong Dal (పెసరపప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Split yellow moong dal (పెసరపప్పు) great for dal, pongal, and quick recipes.",
    images: [
      "Moong Dal పెసరపప్పు-1.jpg",
      "Moong Dal పెసరపప్పు-2.jpg"
    ]
  },
  {
    id: "gr-12",
    name: "Mung Beans పెసలు",
    folder: "groceries",
    category: "Groceries",
    stock: 32,
    mrp: null,
    quoteRate: 34,
    normalRate: 34,
    weightOptions: buildWeightVariants15(34, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Mung Beans (పెసలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Whole green mung beans (పెసలు) suitable for pesarattu, sprouts, and healthy dishes.",
    images: [
      "Mung Beans పెసలు-1.jpg",
      "Mung Beans పెసలు-2.jpg"
    ]
  },
  {
    id: "gr-13",
    name: "Peanuts పల్లీలు",
    folder: "groceries",
    category: "Groceries",
    stock: 38,
    mrp: null,
    quoteRate: 35,
    normalRate: 35,
    weightOptions: buildWeightVariants15(35, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Peanuts (పల్లీలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Crisp peanuts (పల్లీలు) ideal for chutneys, roasting, and traditional snacks.",
    images: [
      "Peanuts పల్లీలు-1.jpg",
      "Peanuts పల్లీలు-2.jpg"
    ]
  },
  {
    id: "gr-14",
    name: "Red Black Eyed Peas ఎర్ర అలసందలు",
    folder: "groceries",
    category: "Groceries",
    stock: 25,
    mrp: null,
    quoteRate: 32,
    normalRate: 32,
    weightOptions: buildWeightVariants15(32, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Red Black Eyed Peas (ఎర్ర అలసందలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Red black-eyed peas (ఎర్ర అలసందలు) for hearty curries and wholesome meals.",
    images: [
      "Red Black Eyed Peas ఎర్ర అలసందలు-1.jpg",
      "Red Black Eyed Peas ఎర్ర అలసందలు-2.jpg"
    ]
  },
  {
    id: "gr-15",
    name: "Red Chickpeas ఎర్ర శనగలు",
    folder: "groceries",
    category: "Groceries",
    stock: 28,
    mrp: null,
    quoteRate: 28,
    normalRate: 28,
    weightOptions: buildWeightVariants15(28, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Red Chickpeas (ఎర్ర శనగలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Whole red chickpeas (ఎర్ర శనగలు) for boiled snacks, curries, and daily nutrition.",
    images: [
      "Red Chickpeas ఎర్ర శనగలు-1.jpg",
      "Red Chickpeas ఎర్ర శనగలు-2.jpg"
    ]
  },
  {
    id: "gr-16",
    name: "Red Toor Dal ఎర్ర కందిపప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 30,
    mrp: null,
    quoteRate: 42,
    normalRate: 42,
    weightOptions: buildWeightVariants15(42, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Red Toor Dal (ఎర్ర కందిపప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Red toor dal (ఎర్ర కందిపప్పు) for rich, flavorful dals and everyday meals.",
    images: [
      "Red Toor Dal ఎర్ర కందిపప్పు-1.jpg",
      "Red Toor Dal ఎర్ర కందిపప్పు-2.jpg"
    ]
  },
  {
    id: "gr-17",
    name: "Roasted Chana Dal పుట్నాల పప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 32,
    mrp: null,
    quoteRate: 32,
    normalRate: 32,
    weightOptions: buildWeightVariants15(32, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Roasted Chana Dal (పుట్నాల పప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Crunchy roasted chana dal (పుట్నాల పప్పు) for chutneys, mixtures, and snacking.",
    images: [
      "Roasted Chana Dal పుట్నాల పప్పు-1.jpg",
      "Roasted Chana Dal పుట్నాల పప్పు-2.jpg"
    ]
  },
  {
    id: "gr-18",
    name: "Sabudana సగ్గుబియ్యం",
    folder: "groceries",
    category: "Groceries",
    stock: 27,
    mrp: null,
    quoteRate: 25,
    normalRate: 25,
    weightOptions: buildWeightVariants15(25, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Sabudana (సగ్గుబియ్యం)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Quality sabudana (సగ్గుబియ్యం) for payasam, khichdi, and vrat recipes.",
    images: [
      "Sabudana సగ్గుబియ్యం-1.jpg",
      "Sabudana సగ్గుబియ్యం-2.jpg"
    ]
  },
  {
    id: "gr-19",
    name: "Split Green Gram పొట్టు పెసరపప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 26,
    mrp: null,
    quoteRate: 35,
    normalRate: 35,
    weightOptions: buildWeightVariants15(35, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Split Green Gram (పొట్టు పెసరపప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Split green gram with husk (పొట్టు పెసరపప్పు) for traditional and healthy dishes.",
    images: [
      "Split Green Gram పొట్టు పెసరపప్పు-1.jpg",
      "Split Green Gram పొట్టు పెసరపప్పు-2.jpg"
    ]
  },
  {
    id: "gr-20",
    name: "Tamarind చింతపండు (Chintapandu)",
    folder: "groceries",
    category: "Groceries",
    stock: 36,
    mrp: null,
    quoteRate: 40,
    normalRate: 40,
    weightOptions: buildWeightVariants15(40, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Tamarind (చింతపండు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Tangy tamarind (చింతపండు) essential for pulihora, sambar, rasam, and curries.",
    images: [
      "Tamarind - చింతపండు (Chintapandu)-1.jpg",
      "Tamarind - చింతపండు (Chintapandu)-2.jpg"
    ]
  },
  {
    id: "gr-21",
    name: "Toor Dal కందిపప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 40,
    mrp: null,
    quoteRate: 42,
    normalRate: 42,
    weightOptions: buildWeightVariants15(42, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Toor Dal (కందిపప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Everyday toor dal (కందిపప్పు) for pappu, sambar, and daily household meals.",
    images: [
      "Toor Dal కందిపప్పు 250g-1.jpg",
      "Toor Dal కందిపప్పు 250g-2.jpg"
    ]
  },
  {
    id: "gr-22",
    name: "Urad Dal మినపప్పు",
    folder: "groceries",
    category: "Groceries",
    stock: 34,
    mrp: null,
    quoteRate: 38,
    normalRate: 38,
    weightOptions: buildWeightVariants15(38, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Urad Dal (మినపప్పు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Quality urad dal (మినపప్పు) for idli, dosa batter, vada, and traditional dishes.",
    images: [
      "Urad Dal మినపప్పు-1.jpg",
      "Urad Dal మినపప్పు-2.jpg"
    ]
  },
  {
    id: "gr-23",
    name: "WHEAT FLOUR గోధుమపిండి",
    folder: "groceries",
    category: "Groceries",
    stock: 45,
    mrp: null,
    quoteRate: 28,
    normalRate: 28,
    // గోధుమపిండికి 250g తీసేసి 500g, 1kg, 2kg మాత్రమే ఇచ్చాను
    weightOptions: buildWeightVariants15(14, false),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "Wheat Flour (గోధుమపిండి)",
      weight: "500 g / 1 kg / 2 kg"
    },
    description: "Soft wheat flour (గోధుమపిండి) for fluffy chapatis and rotis. Available in 500g, 1kg, and 2kg packs.",
    images: [
      "WHEAT FLOUR గోధుమపిండి-1.jpg",
      "WHEAT FLOUR గోధుమపిండి-2.jpg"
    ]
  },
  {
    id: "gr-24",
    name: "White Peas తెల్ల బఠానీలు",
    folder: "groceries",
    category: "Groceries",
    stock: 28,
    mrp: null,
    quoteRate: 26,
    normalRate: 26,
    weightOptions: buildWeightVariants15(26, true),
    highlights: {
      packOf: "Multiple Packs",
      brand: "J-Mart Fresh",
      modelName: "White Peas (తెల్ల బఠానీలు)",
      weight: "250 g / 500 g / 1 kg / 2 kg"
    },
    description: "Dried white peas (తెల్ల బఠానీలు) ideal for ghugni, chat, curries, and snacks.",
    images: [
      "White Peas తెల్ల బఠానీలు-1.jpg",
      "White Peas తెల్ల బఠానీలు-2.jpg"
    ]
  }
];

const products15 = JMART_PRODUCTS_15.map(item => {
  const p = formatProductPricing15(item);
  const stock = Number(item.stock) || 0;
  const defaultOption = item.weightOptions && item.weightOptions[0] ? item.weightOptions[0] : null;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl15(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: defaultOption ? defaultOption.quoteRate : p.quoteRate,
    normalRate: defaultOption ? defaultOption.normalRate : p.normalRate,
    price: defaultOption ? defaultOption.normalRate : p.finalPrice,
    weightOptions: item.weightOptions || [],
    highlights: item.highlights,
    description: item.description
  };
});

window.products15 = products15;
if (!window.products) {
  window.products = products15;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds15 = new Set();

async function sendLowStockAlertToBackend15(product) {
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

function checkAndNotifyLowStock15(productList = products15) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_15 && !notifiedLowStockIds15.has(product.id)) {
      notifiedLowStockIds15.add(product.id);
      sendLowStockAlertToBackend15(product);
    }
  });
}

function selectProductWeightVariant15(productId, idx) {
  const prod = products15.find(p => p.id === productId);
  if (!prod || !prod.weightOptions || !prod.weightOptions[idx]) return;

  const opt = prod.weightOptions[idx];
  prod.quoteRate = opt.quoteRate;
  prod.normalRate = opt.normalRate;
  prod.price = opt.normalRate;

  const container = document.getElementById(`jmWeightBox-${productId}`);
  if (container) {
    container.outerHTML = renderWeightSelectorHtml15(prod, idx);
  }
}

function renderWeightSelectorHtml15(product, selectedIdx = 0) {
  if (!product.weightOptions || product.weightOptions.length === 0) return "";

  const activeOpt = product.weightOptions[selectedIdx] || product.weightOptions[0];
  const buttonsHtml = product.weightOptions
    .map((opt, i) => {
      const isActive = i === selectedIdx;
      const btnStyle = isActive
        ? "border:1.5px solid #1e60f5;background:#eef4ff;color:#1e60f5;font-weight:700;"
        : "border:1px solid #ccc;background:#fff;color:#333;font-weight:500;";
      return `
        <button type="button"
          onclick="selectProductWeightVariant15('${product.id}', ${i})"
          style="${btnStyle}padding:6px 10px;border-radius:6px;font-size:12px;cursor:pointer;">
          ${opt.label} — ₹${opt.normalRate}
        </button>
      `;
    })
    .join("");

  return `
    <div id="jmWeightBox-${product.id}" style="margin:10px 0;">
      <div style="font-size:12px;font-weight:600;color:#333;margin-bottom:6px;">
        Select Quantity / Weight:
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${buttonsHtml}
      </div>
      <div class="jm-pr" style="margin-top:8px;">
        <b class="price">₹${activeOpt.normalRate}</b>
      </div>
      <div style="font-size:12px;color:#555;margin-top:4px;">
        <span>Quotation Rate: <b>₹${activeOpt.quoteRate}</b></span> ·
        <span>Normal Rate: <b>₹${activeOpt.normalRate}</b></span>
      </div>
    </div>
  `;
}

function renderSwipeGalleryAndRates15(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_15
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

  const weightUi = product.weightOptions && product.weightOptions.length > 0
    ? renderWeightSelectorHtml15(product, 0)
    : `
      <div class="jm-pr">
        <b class="price">₹${product.price}</b> ${mrpTag}
      </div>
      <div style="font-size:12px;color:#555;margin-top:4px">
        <span>Quotation Rate: <b>₹${product.quoteRate}</b></span> ·
        <span>Normal Rate: <b>₹${product.normalRate}</b></span>
      </div>
    `;

  return `
    ${weightUi}
    ${customerStockNotice}
    ${hl}
    ${desc}
  `;
}

checkAndNotifyLowStock15(products15);
