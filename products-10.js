// products-10.js
const JMART_MEDIA_BASE_10 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_10 = 8;

function getFolderImageUrl10(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_10 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing10(item) {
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

const JMART_PRODUCTS_10 = [
  // ================= PASTE FOLDER =================
  {
    id: "ps-1",
    name: "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1",
      brand: "Closeup",
      modelName: "Everfresh+ Gel Toothpaste (Red Hot)",
      weight: "150 g"
    },
    description: "Red Hot gel toothpaste with active zinc mouthwash for up to 12 hours of fresh breath.",
    images: [
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-1.jpg",
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-2.jpg",
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-3.jpg",
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-4.jpg",
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-5.jpg",
      "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-6.jpg"
    ]
  },
  {
    id: "ps-2",
    name: "Closeup Red Hot Gel Toothpaste 10 rupees",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 50,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Closeup",
      modelName: "Red Hot Gel Toothpaste",
      weight: "10 Rupees Pack"
    },
    description: "Compact ₹10 pack of Closeup Red Hot gel toothpaste for fresh breath.",
    images: [
      "Closeup Red Hot Gel Toothpaste 10 rupees-1.jpg",
      "Closeup Red Hot Gel Toothpaste 10 rupees-2.jpg",
      "Closeup Red Hot Gel Toothpaste 10 rupees-3.jpg",
      "Closeup Red Hot Gel Toothpaste 10 rupees-4.jpg"
    ]
  },
  {
    id: "ps-3",
    name: "Closeup Red Hot Gel Toothpaste 40g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 35,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Closeup",
      modelName: "Red Hot Gel Toothpaste",
      weight: "40 g"
    },
    description: "40 g pack of Closeup Red Hot gel toothpaste for long-lasting freshness.",
    images: [
      "Closeup Red Hot Gel Toothpaste 40g-1.jpg",
      "Closeup Red Hot Gel Toothpaste 40g-2.jpg",
      "Closeup Red Hot Gel Toothpaste 40g-3.jpg",
      "Closeup Red Hot Gel Toothpaste 40g-4.jpg"
    ]
  },
  {
    id: "ps-4",
    name: "Closeup Red Hot Gel Toothpaste 80g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 55,
    normalRate: 52,
    highlights: {
      packOf: "1",
      brand: "Closeup",
      modelName: "Red Hot Gel Toothpaste",
      weight: "80 g"
    },
    description: "80 g pack of Closeup Red Hot gel toothpaste for everyday oral freshness.",
    images: [
      "Closeup Red Hot Gel Toothpaste 80g-1.jpg",
      "Closeup Red Hot Gel Toothpaste 80g-2.jpg",
      "Closeup Red Hot Gel Toothpaste 80g-3.jpg",
      "Closeup Red Hot Gel Toothpaste 80g-4.jpg",
      "Closeup Red Hot Gel Toothpaste 80g-5.jpg"
    ]
  },
  {
    id: "ps-5",
    name: "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 125,
    normalRate: 119,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Active Salt Mint Daily Germ Protection Toothpaste",
      weight: "200 g"
    },
    description: "200 g toothpaste with salt and mint for daily germ protection and healthy gums.",
    images: [
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-1.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-2.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-3.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-4.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-5.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-6.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-7.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-8.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (200 g)-9.jpg"
    ]
  },
  {
    id: "ps-6",
    name: "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 45,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Active Salt Mint Daily Germ Protection Toothpaste",
      weight: "20 g"
    },
    description: "20 g pack of Colgate Active Salt Mint toothpaste for daily germ protection.",
    images: [
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-1.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-2.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-3.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-4.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-5.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-6.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (20g)-7.jpg"
    ]
  },
  {
    id: "ps-7",
    name: "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 36,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Active Salt Mint Daily Germ Protection Toothpaste",
      weight: "36 g"
    },
    description: "36 g pack of Colgate Active Salt Mint toothpaste for clean teeth and fresh breath.",
    images: [
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-1.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-2.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-3.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-4.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-5.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-6.jpg",
      "Colgate Active Salt Mint Daily Germ Protection Toothpaste (36g)-7.jpg"
    ]
  },
  {
    id: "ps-8",
    name: "Colgate Active Salt Toothpaste, Daily Germ Protection 100g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 68,
    normalRate: 65,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Active Salt Toothpaste, Daily Germ Protection",
      weight: "100 g"
    },
    description: "100 g Colgate Active Salt toothpaste formulated to help fight germs and support gum health.",
    images: [
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-1.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-2.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-3.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-4.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-5.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-6.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-7.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-8.jpg",
      "Colgate Active Salt Toothpaste, Daily Germ Protection 100g-9.jpg"
    ]
  },
  {
    id: "ps-9",
    name: "Colgate MaxFresh Charcoal Gel Toothpaste 130 g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null
