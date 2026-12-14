// products-9.js
const JMART_MEDIA_BASE_9 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_9 = 8;

function getFolderImageUrl9(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_9 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing9(item) {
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

const JMART_PRODUCTS_9 = [
  // ================= OILS FOLDER =================
  {
    id: "ol-1",
    name: "NIVEA Nourishing Lotion Body Milk (5 in 1 Complete Care) 75 ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 110,
    normalRate: 105,
    highlights: {
      packOf: "1",
      brand: "NIVEA",
      modelName: "Nourishing Lotion Body Milk (5 in 1 Complete Care)",
      weight: "75 ml"
    },
    description: "Deep moisture serum body lotion for 48-hour nourishment and soft, smooth skin.",
    images: [
      "NIVEA Nourishing Lotion Body Milk (5 in 1 Complete Care) 75 ml-1.jpg",
      "NIVEA Nourishing Lotion Body Milk (5 in 1 Complete Care) 75 ml-2.jpg",
      "NIVEA Nourishing Lotion Body Milk (5 in 1 Complete Care) 75 ml-3.jpg"
    ]
  },
  {
    id: "ol-2",
    name: "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 165,
    normalRate: 157,
    highlights: {
      packOf: "1",
      brand: "NIVEA",
      modelName: "Nourishing Lotion Body Milk (5 in 1 Complete Care)",
      weight: "120 ml"
    },
    description: "120 ml nourishing body lotion enriched with deep moisture serum for dry skin care.",
    images: [
      "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml-1.jpg",
      "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml-2.jpg",
      "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml-3.jpg",
      "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml-4.jpg",
      "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml-5.jpg"
    ]
  },
  {
    id: "ol-3",
    name: "Parachute 100% Pure Coconut Oil 100ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 45,
    normalRate: 43,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "100% Pure Coconut Oil",
      weight: "100 ml"
    },
    description: "100% pure coconut oil suitable for daily hair nourishment and skin care.",
    images: [
      "Parachute 100% Pure Coconut Oil 100ml-1.jpg",
      "Parachute 100% Pure Coconut Oil 100ml-2.jpg",
      "Parachute 100% Pure Coconut Oil 100ml-3.jpg",
      "Parachute 100% Pure Coconut Oil 100ml-4.jpg",
      "Parachute 100% Pure Coconut Oil 100ml-5.jpg",
      "Parachute 100% Pure Coconut Oil 100ml-6.jpg"
    ]
  },
  {
    id: "ol-4",
    name: "Parachute 100% Pure Coconut Oil 175ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 75,
    normalRate: 71,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "100% Pure Coconut Oil",
      weight: "175 ml"
    },
    description: "175 ml pack of pure coconut oil for strong, nourished hair and everyday care.",
    images: [
      "Parachute 100% Pure Coconut Oil 175ml-1.jpg",
      "Parachute 100% Pure Coconut Oil 175ml-2.jpg",
      "Parachute 100% Pure Coconut Oil 175ml-3.jpg",
      "Parachute 100% Pure Coconut Oil 175ml-4.jpg",
      "Parachute 100% Pure Coconut Oil 175ml-5.jpg",
      "Parachute 100% Pure Coconut Oil 175ml-6.jpg"
    ]
  },
  {
    id: "ol-5",
    name: "Parachute 100% Pure Coconut Oil 20ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 45,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "100% Pure Coconut Oil",
      weight: "20 ml"
    },
    description: "Pocket-friendly 20 ml pack of 100% pure coconut oil for travel and daily use.",
    images: [
      "Parachute 100% Pure Coconut Oil 20ml-1.jpg",
      "Parachute 100% Pure Coconut Oil 20ml-2.jpg",
      "Parachute 100% Pure Coconut Oil 20ml-3.jpg",
      "Parachute 100% Pure Coconut Oil 20ml-4.jpg"
    ]
  },
  {
    id: "ol-6",
    name: "Parachute 100% Pure Coconut Oil 250ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 105,
    normalRate: 100,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "100% Pure Coconut Oil",
      weight: "250 ml"
    },
    description: "250 ml bottle of pure coconut oil for regular hair and skin nourishment.",
    images: [
      "Parachute 100% Pure Coconut Oil 250ml-1.jpg",
      "Parachute 100% Pure Coconut Oil 250ml-2.jpg",
      "Parachute 100% Pure Coconut Oil 250ml-3.jpg",
      "Parachute 100% Pure Coconut Oil 250ml-4.jpg",
      "Parachute 100% Pure Coconut Oil 250ml-5.jpg",
      "Parachute 100% Pure Coconut Oil 250ml-6.jpg"
    ]
  },
  {
    id: "ol-7",
    name: "Parachute 100% Pure Coconut Oil 40ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 38,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "100% Pure Coconut Oil",
      weight: "40 ml"
    },
    description: "40 ml pack of 100% pure coconut oil for convenient daily hair care.",
    images: [
      "Parachute 100% Pure Coconut Oil 40ml-1.jpg",
      "Parachute 100% Pure Coconut Oil 40ml-2.jpg",
      "Parachute 100% Pure Coconut Oil 40ml-3.jpg",
      "Parachute 100% Pure Coconut Oil 40ml-4.jpg"
    ]
  },
  {
    id: "ol-8",
    name: "Parachute 100% Pure Coconut Oil 500ml",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 18,
    mrp: null,
    quoteRate: 205,
    normalRate: 195,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "100% Pure Coconut Oil",
      weight: "500 ml"
    },
    description: "500 ml family pack of 100% pure coconut oil for long-lasting hair and skin care.",
    images: [
      "Parachute 100% Pure Coconut Oil 500ml-1.jpg",
      "Parachute 100% Pure Coconut Oil 500ml-2.jpg",
      "Parachute 100% Pure Coconut Oil 500ml-3.jpg",
      "Parachute 100% Pure Coconut Oil 500ml-4.jpg",
      "Parachute 100% Pure Coconut Oil 500ml-5.jpg",
      "Parachute 100% Pure Coconut Oil 500ml-6.jpg"
    ]
  },
  {
    id: "ol-9",
    name: "Parachute Pure Coconut Oil 1 ltr",
    folder: "oils",
    category: "Personal & Home Care",
    stock: 15,
    mrp: null,
    quoteRate: 395,
    normalRate: 375,
    highlights: {
      packOf: "1",
      brand: "Parachute",
      modelName: "Pure Coconut Oil",
      weight: "1 L"
    },
    description: "1 litre value pack of Parachute Pure Coconut Oil for household hair and skin care.",
    images: [
      "Parachute Pure Coconut Oil 1 ltr-1.jpg",
      "Parachute Pure Coconut Oil 1 ltr-2.jpg",
      "Parachute Pure Coconut Oil 1 ltr-3.jpg",
      "Parachute Pure Coconut Oil 1 ltr-4.jpg",
      "Parachute Pure Coconut Oil 1 ltr-5.jpg",
      "Parachute Pure Coconut Oil 1 ltr-6.jpg",
      "Parachute Pure Coconut Oil 1 ltr-7.jpg",
      "Parachute Pure Coconut Oil 1 ltr-8.jpg",
      "Parachute Pure Coconut Oil 1 ltr-9.jpg"
    ]
  },
  {
    id: "ol-10",
    name: "Vim Dishwash Bar (100 g)",
    folder: "oils",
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
    description: "Effective dishwash bar with lemon power to cut through tough grease and food residue.",
    images: [
      "Vim Dishwash Bar (100 g)-1.jpg",
      "Vim Dishwash Bar (100 g)-2.jpg",
      "Vim Dishwash Bar (100 g)-3.jpg",
      "Vim Dishwash Bar (100 g)-4.jpg",
      "Vim Dishwash Bar (100 g)-5.jpg",
      "Vim Dishwash Bar (10
