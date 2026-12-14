// products-7.js
const JMART_MEDIA_BASE_7 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_7 = 8;

function getFolderImageUrl7(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_7 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing7(item) {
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

const JMART_PRODUCTS_7 = [
  // ================= HOUSEHOLDITEMS FOLDER =================
  {
    id: "hh-1",
    name: "All Out Mosquito Fast Card",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 40,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "All Out",
      modelName: "Mosquito Fast Card",
      weight: "1 Card"
    },
    description: "Convenient mosquito repellent card for quick indoor protection.",
    images: [
      "All Out Mosquito Fast Card-1.jpg",
      "All Out Mosquito Fast Card-2.jpg",
      "All Out Mosquito Fast Card-3.jpg"
    ]
  },
  {
    id: "hh-2",
    name: "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1 Machine + 1 Refill",
      brand: "All Out",
      modelName: "Ultra Liquid Vaporizer Mosquito Killer Machine",
      weight: "1 Pack"
    },
    description: "Liquid vaporizer mosquito repellent machine bundled with 1 refill pack for continuous home protection.",
    images: [
      "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack-1.jpg",
      "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack-2.jpg",
      "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack-4.jpg",
      "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack-5.jpg",
      "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack-6.jpg",
      "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill 1 pack-7.jpg"
    ]
  },
  {
    id: "hh-3",
    name: "All Out Ultra Liquid Vaporizer Mosquito Repellent Refill 2 x 45 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 145,
    normalRate: 138,
    highlights: {
      packOf: "2 Refills",
      brand: "All Out",
      modelName: "Ultra Liquid Vaporizer Mosquito Repellent Refill",
      weight: "2 x 45 ml"
    },
    description: "Twin pack of 45 ml liquid vaporizer refills for reliable overnight mosquito protection.",
    images: [
      "All Out Ultra Liquid Vaporizer MosquitoRepellent Refill 2 x 45 ml-1.jpg",
      "All Out Ultra Liquid Vaporizer MosquitoRepellent Refill 2 x 45 ml-2.jpg",
      "All Out Ultra Liquid Vaporizer MosquitoRepellent Refill 2 x 45 ml-3.jpg",
      "All Out Ultra Liquid Vaporizer MosquitoRepellent Refill 2 x 45 ml-4.jpg",
      "All Out Ultra Liquid Vaporizer MosquitoRepellent Refill 2 x 45 ml-5.jpg",
      "All Out Ultra Liquid Vaporizer MosquitoRepellent Refill 2 x 45 ml-6.jpg"
    ]
  },
  {
    id: "hh-4",
    name: "Colin Glass Cleaner 500ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 105,
    normalRate: 100,
    highlights: {
      packOf: "1",
      brand: "Colin",
      modelName: "Glass & Surface Cleaner",
      weight: "500 ml"
    },
    description: "Streak-free glass and shiny surface cleaner for mirrors, windows, appliances, and tabletops.",
    images: [
      "Colin Glass Cleaner 500ml-1.jpg",
      "Colin Glass Cleaner 500ml-2.jpg",
      "Colin Glass Cleaner 500ml-3.jpg",
      "Colin Glass Cleaner 500ml-4.jpg",
      "Colin Glass Cleaner 500ml-5.jpg",
      "Colin Glass Cleaner 500ml-7.jpg",
      "Colin Glass Cleaner 500ml-8.jpg",
      "Colin Glass Cleaner 500ml-9.jpg"
    ]
  },
  {
    id: "hh-5",
    name: "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 65,
    normalRate: 62,
    highlights: {
      packOf: "1",
      brand: "Comfort",
      modelName: "After Wash Fabric Conditioner - Morning Fresh",
      weight: "210 ml"
    },
    description: "Fabric conditioner that leaves clothes soft, fresh-smelling, and easy to iron.",
    images: [
      "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-1.jpg"
    ]
  },
  {
    id: "hh-6",
    name: "Good Knight Flash Liquid Mosquito Repellent Machine",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 75,
    normalRate: 71,
    highlights: {
      packOf: "1",
      brand: "Good Knight",
      modelName: "Flash Liquid Mosquito Repellent Machine",
      weight: "1 Machine"
    },
    description: "Fast-acting liquid vaporizer machine designed to keep rooms protected from mosquitoes.",
    images: [
      "Good Knight Flash Liquid Mosquito Repellent Machine-1.jpg",
      "Good Knight Flash Liquid Mosquito Repellent Machine-2.jpg",
      "Good Knight Flash Liquid Mosquito Repellent Machine-3.jpg",
      "Good Knight Flash Liquid Mosquito Repellent Machine-4.jpg",
      "Good Knight Flash Liquid Mosquito Repellent Machine-5.jpg",
      "Good Knight Flash Liquid Mosquito Repellent Machine-6.jpg"
    ]
  },
  {
    id: "hh-7",
    name: "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 18,
    mrp: null,
    quoteRate: 180,
    normalRate: 171,
    highlights: {
      packOf: "1 Machine + 2 Refills",
      brand: "Good Knight",
      modelName: "Flash Liquid Vaporiser Mosquito Repellent Machine",
      weight: "Combo Pack"
    },
    description: "Value combo pack with Good Knight Flash vaporizer machine and two refills for long-lasting protection.",
    images: [
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-1.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-2.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-3.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-4.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-5.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-6.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Machine with 2 Refills-7.jpg"
    ]
  },
  {
    id: "hh-8",
    name: "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 145,
    normalRate: 138,
    highlights: {
      packOf: "2 Refills",
      brand: "Good Knight",
      modelName: "Flash Liquid Vaporiser Mosquito Repellent Refill",
      weight: "2 x 45 ml"
    },
    description: "Twin pack of 45 ml vaporiser refills for effective mosquito control indoors.",
    images: [
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-1.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-2.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-3.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-4.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-5.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-6.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-7.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-8.jpg",
      "Good Knight Flash Liquid Vaporiser Mosquito Repellent Refill (2 x 45 ml)-9.jpg"
    ]
  },
  {
    id: "hh-9",
    name: "Good Knight Maha Jumbo Mosquito Coil 10 pcs",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 55,
    normalRate: 52,
    highlights: {
      packOf: "10 Coils",
      brand: "Good Knight",
      modelName: "Maha Jumbo Mosquito Coil",
      weight: "10 pcs"
    },
    description: "Long-burning jumbo mosquito coils suitable for larger spaces and semi-open areas.",
    images: [
      "Good Knight Maha Jumbo Mosquito Coil 10 pcs-1.jpg",
      "Good Knight Maha Jumbo Mosquito Coil 10 pcs-2.jpg",
      "Good Knight Maha Jumbo Mosquito Coil 10 pcs-3.jpg",
      "Good Knight Maha Jumbo Mosquito Coil 10 pcs-4.jpg"
    ]
  },
  {
    id: "hh-10",
    name: "Good Knight Mosquito Fast Card",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 38,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Good Knight",
      modelName: "Mosquito Fast Card",
      weight: "1 Card"
    },
    description: "Easy-to-use mosquito repellent card for quick relief in rooms.",
    images: [
      "Good Knight Mosquito Fast Card-1.jpg",
      "Good Knight Mosquito Fast Card-2.jpg",
      "Good Knight Mosquito Fast Card-3.jpg"
    ]
  },
  {
    id: "hh-11",
    name: "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 65,
    normalRate: 62,
    highlights: {
      packOf: "1",
      brand: "Harpic",
      modelName: "Disinfectant Bathroom Cleaner (Floral)",
      weight: "250 ml"
    },
    description: "Bathroom cleaner with a floral fragrance that tackles tough stains, soap scum, and germs.",
    images: [
      "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml-1.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml-2.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml-3.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml-4.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml-6.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 250ml-7.jpg"
    ]
  },
  {
    id: "hh-12",
    name: "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Harpic",
      modelName: "Disinfectant Bathroom Cleaner (Floral)",
      weight: "500 ml"
    },
    description: "500 ml floral bathroom cleaner for sparkling tiles, fittings, and hygienic surfaces.",
    images: [
      "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml-1.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml-2.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml-3.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml-4.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml-5.jpg",
      "Harpic Disinfectant Bathroom Cleaner (Floral) 500ml-7.jpg"
    ]
  },
  {
    id: "hh-13",
    name: "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 27,
    mrp: null,
    quoteRate: 110,
    normalRate: 105,
    highlights: {
      packOf: "1",
      brand: "Harpic",
      modelName: "Disinfectant Liquid Toilet Cleaner - Original",
      weight: "500 ml"
    },
    description: "Thick liquid toilet cleaner formulated to remove tough stains and disinfect thoroughly.",
    images: [
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-1.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-2.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-3.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-4.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-5.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-6.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 500ml-7.jpg"
    ]
  },
  {
    id: "hh-14",
    name: "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 48,
    normalRate: 46,
    highlights: {
      packOf: "1",
      brand: "Harpic",
      modelName: "Disinfectant Liquid Toilet Cleaner - Original",
      weight: "200 ml"
    },
    description: "Compact 200 ml original liquid toilet cleaner for clean and hygienic toilet bowls.",
    images: [
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-1.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-2.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-3.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-4.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-5.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-6.jpg",
      "Harpic Disinfectant Liquid Toilet Cleaner - Original 200ml-7.jpg"
    ]
  },
  {
    id: "hh-15",
    name: "Himalaya Face Aloe Vera Gel 100 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 90,
    normalRate: 86,
    highlights: {
      packOf: "1",
      brand: "Himalaya",
      modelName: "Face Aloe Vera Gel",
      weight: "100 ml"
    },
    description: "Soothing aloe vera gel to hydrate, nourish, and refresh skin daily.",
    images: [
      "Himalaya Face Aloe Vera Gel 100 ml-1.jpg",
      "Himalaya Face Aloe Vera Gel 100 ml-2.jpg",
      "Himalaya Face Aloe Vera Gel 100 ml-3.jpg"
    ]
  },
  {
    id: "hh-16",
    name: "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Lizol",
      modelName: "Disinfectant Surface & Floor Cleaner (Lavender)",
      weight: "500 ml"
    },
    description: "Lavender-scented floor and surface cleaner that disinfects and leaves a pleasant fragrance.",
    images: [
      "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml-1.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml-2.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml-3.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml-4.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml-5.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner (Lavender) 500 ml-6.jpg"
    ]
  },
  {
    id: "hh-17",
    name: "Lizol Disinfectant Surface & Floor Cleaner 200 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 29,
    mrp: null,
    quoteRate: 50,
    normalRate: 47,
    highlights: {
      packOf: "1",
      brand: "Lizol",
      modelName: "Disinfectant Surface & Floor Cleaner",
      weight: "200 ml"
    },
    description: "Everyday floor and surface disinfectant cleaner in a handy 200 ml pack.",
    images: [
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-1.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-2.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-3.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-4.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-5.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-6.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-7.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 200 ml-8.jpg"
    ]
  },
  {
    id: "hh-18",
    name: "Lizol Disinfectant Surface & Floor Cleaner 625 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 135,
    normalRate: 128,
    highlights: {
      packOf: "1",
      brand: "Lizol",
      modelName: "Disinfectant Surface & Floor Cleaner",
      weight: "625 ml"
    },
    description: "625 ml disinfectant floor and surface cleaner for clean, fresh-smelling home floors.",
    images: [
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-1.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-2.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-3.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-4.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-5.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-6.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-7.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-8.jpg",
      "Lizol Disinfectant Surface & Floor Cleaner 625 ml-9.jpg"
    ]
  },
  {
    id: "hh-19",
    name: "Pitambari Copper & Brass Metal Dishwash Powder (200 g)",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 65,
    normalRate: 62,
    highlights: {
      packOf: "1",
      brand: "Pitambari",
      modelName: "Copper & Brass Metal Dishwash Powder",
      weight: "200 g"
    },
    description: "Specialized metal cleaning powder to restore shine on copper, brass, and bronze utensils.",
    images: [
      "Pitambari Copper & Brass Metal Dishwash Powder (200 g)-1.jpg",
      "Pitambari Copper & Brass Metal Dishwash Powder (200 g)-2.jpg",
      "Pitambari Copper & Brass Metal Dishwash Powder (200 g)-3.jpg",
      "Pitambari Copper & Brass Metal Dishwash Powder (200 g)-4.jpg"
    ]
  },
  {
    id: "hh-20",
    name: "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 32,
    mrp: null,
    quoteRate: 70,
    normalRate: 66,
    highlights: {
      packOf: "1",
      brand: "Vicks",
      modelName: "Original Inhaler Keychain",
      weight: "1 Inhaler"
    },
    description: "Portable nasal inhaler with keychain for quick, refreshing relief from a blocked nose.",
    images: [
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-1.jpg",
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-2.jpg",
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-3.jpg",
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-4.jpg",
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-5.jpg",
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-6.jpg",
      "Vicks Original Inhaler Keychain (Instant Relief From Blocked Nose)-7.jpg"
    ]
  },
  {
    id: "hh-21",
    name: "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Vicks",
      modelName: "Vaporub Xtra Strong Chest Rub & Balm",
      weight: "25 ml"
    },
    description: "Extra strong chest rub and balm for soothing cold, cough, and nasal congestion relief.",
    images: [
      "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml-1.jpg",
      "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml-2.jpg",
      "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml-3.jpg",
      "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml-4.jpg",
      "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml-5.jpg",
      "Vicks Vaporub Xtra Strong Chest Rub & Balm 25 ml-6.jpg"
    ]
  },
  {
    id: "hh-22",
    name: "Zandu Ultra Power Balm for Headache & PainRelief 8 ml",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 34,
    mrp: null,
    quoteRate: 45,
    normalRate: 43,
    highlights: {
      packOf: "1",
      brand: "Zandu",
      modelName: "Ultra Power Balm",
      weight: "8 ml"
    },
    description: "Pain relief balm for fast comfort from headaches, body aches, and strain.",
    images: [
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-01.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-02.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-03.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-04.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-05.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-06.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-07.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-08.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-09.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-10.jpg",
      "Zandu Ultra Power Balm for Headache & PainRelief 8 ml-11.jpg"
    ]
  },
  {
    id: "hh-23",
    name: "Zandu Balm",
    folder: "householditems",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 50,
    normalRate: 47,
    highlights: {
      packOf: "1",
      brand: "Zandu",
      modelName: "Zandu Balm",
      weight: "Standard Pack"
    },
    description: "Classic topical balm for everyday relief from headache, body ache, and cold discomfort.",
    images: [
      "zandu Balm-01.jpg",
      "zandu Balm-02.jpg",
      "zandu Balm-03.jpg",
      "zandu Balm-04.jpg",
      "zandu Balm-05.jpg",
      "zandu Balm-06.jpg",
      "zandu Balm-07.jpg",
      "zandu Balm-08.jpg",
      "zandu Balm-09.jpg",
      "zandu Balm-10.jpg",
      "zandu Balm-11.jpg"
    ]
  }
];

const products7 = JMART_PRODUCTS_7.map(item => {
  const p = formatProductPricing7(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl7(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products7 = products7;
if (!window.products) {
  window.products = products7;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds7 = new Set();

async function sendLowStockAlertToBackend7(product) {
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

function checkAndNotifyLowStock7(productList = products7) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_7 && !notifiedLowStockIds7.has(product.id)) {
      notifiedLowStockIds7.add(product.id);
      sendLowStockAlertToBackend7(product);
    }
  });
}

function renderSwipeGalleryAndRates7(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_7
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

checkAndNotifyLowStock7(products7);
