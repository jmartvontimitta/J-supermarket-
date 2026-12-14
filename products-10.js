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
    mrp: null,
    quoteRate: 105,
    normalRate: 100,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "MaxFresh Charcoal Gel Toothpaste",
      weight: "130 g"
    },
    description: "Charcoal-infused cooling gel toothpaste with cooling crystals for deep freshness.",
    images: [
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-01.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-02.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-03.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-04.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-05.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-06.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-07.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-08.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-09.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-10.jpg",
      "Colgate MaxFresh Charcoal Gel Toothpaste 130 g-11.jpg"
    ]
  },
  {
    id: "ps-10",
    name: "Colgate Strong Teeth Anticavity Toothpaste 100g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 65,
    normalRate: 62,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Strong Teeth Anticavity Toothpaste",
      weight: "100 g"
    },
    description: "100 g anticavity toothpaste with calcium boost to help strengthen teeth and fight cavities.",
    images: [
      "Colgate Strong Teeth Anticavity Toothpaste 100g-01.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-02.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-03.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-04.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-05.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-06.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-07.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-08.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-09.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 100g-10.jpg"
    ]
  },
  {
    id: "ps-11",
    name: "Colgate Strong Teeth Anticavity Toothpaste 150 g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 26,
    mrp: null,
    quoteRate: 95,
    normalRate: 90,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Strong Teeth Anticavity Toothpaste",
      weight: "150 g"
    },
    description: "150 g family pack of Colgate Strong Teeth anticavity toothpaste for daily enamel care.",
    images: [
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-01.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-02.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-03.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-04.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-05.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-06.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-07.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-08.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-09.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-10.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 150 g-11.jpg"
    ]
  },
  {
    id: "ps-12",
    name: "Colgate Strong Teeth Anticavity Toothpaste 200g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 120,
    normalRate: 114,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Strong Teeth Anticavity Toothpaste",
      weight: "200 g"
    },
    description: "200 g value pack of Colgate Strong Teeth anticavity toothpaste for cavity protection.",
    images: [
      "Colgate Strong Teeth Anticavity Toothpaste 200g-01.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-02.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-03.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-04.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-05.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-06.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-07.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-08.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-09.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 200g-10.jpg"
    ]
  },
  {
    id: "ps-13",
    name: "Colgate Strong Teeth Anticavity Toothpaste 38g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 34,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Strong Teeth Anticavity Toothpaste",
      weight: "38 g"
    },
    description: "38 g pack of Colgate Strong Teeth anticavity toothpaste for everyday oral hygiene.",
    images: [
      "Colgate Strong Teeth Anticavity Toothpaste 38g-1.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-2.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-3.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-4.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-5.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-6.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-7.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-8.jpg",
      "Colgate Strong Teeth Anticavity Toothpaste 38g-9.jpg"
    ]
  },
  {
    id: "ps-14",
    name: "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 29,
    mrp: null,
    quoteRate: 60,
    normalRate: 57,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Maxfresh Spicy Fresh (Red Gel)",
      weight: "80 g"
    },
    description: "80 g red gel toothpaste with spicy fresh cooling crystals for intense freshness.",
    images: [
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-01.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-02.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-03.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-04.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-05.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-06.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-07.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-08.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-09.jpg",
      "Colgate Toothpaste Maxfresh Spicy Fresh- 80G (Red Gel)-10.jpg"
    ]
  },
  {
    id: "ps-15",
    name: "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 130,
    normalRate: 124,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Vedshakti Ayurvedic Herbal Toothpaste",
      weight: "200 g"
    },
    description: "200 g Ayurvedic herbal toothpaste formulated with natural ingredients for holistic oral care.",
    images: [
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-1.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-2.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-3.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-4.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-5.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-6.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-7.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 200 g-8.jpg"
    ]
  },
  {
    id: "ps-16",
    name: "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 70,
    normalRate: 66,
    highlights: {
      packOf: "1",
      brand: "Colgate",
      modelName: "Vedshakti Ayurvedic Herbal Toothpaste",
      weight: "100 g"
    },
    description: "100 g Ayurvedic herbal toothpaste with natural extracts for daily dental care.",
    images: [
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-1.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-2.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-3.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-4.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-5.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-6.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-7.jpg",
      "Colgate Vedshakti Ayurvedic Herbal Toothpaste 100 g-8.jpg"
    ]
  },
  {
    id: "ps-17",
    name: "Dabur Red Herbal Toothpaste 100g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 65,
    normalRate: 62,
    highlights: {
      packOf: "1",
      brand: "Dabur",
      modelName: "Red Herbal Toothpaste",
      weight: "100 g"
    },
    description: "100 g herbal toothpaste enriched with Ayurvedic herbs for complete oral care.",
    images: [
      "Dabur Red Herbal Toothpaste 100g-1.jpg",
      "Dabur Red Herbal Toothpaste 100g-2.jpg",
      "Dabur Red Herbal Toothpaste 100g-3.jpg",
      "Dabur Red Herbal Toothpaste 100g-4.jpg",
      "Dabur Red Herbal Toothpaste 100g-5.jpg",
      "Dabur Red Herbal Toothpaste 100g-6.jpg",
      "Dabur Red Herbal Toothpaste 100g-7.jpg"
    ]
  },
  {
    id: "ps-18",
    name: "Dabur Red Herbal Toothpaste 200g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 120,
    normalRate: 114,
    highlights: {
      packOf: "1",
      brand: "Dabur",
      modelName: "Red Herbal Toothpaste",
      weight: "200 g"
    },
    description: "200 g family pack of Dabur Red Herbal toothpaste for everyday dental protection.",
    images: [
      "Dabur Red Herbal Toothpaste 200g-1.jpg",
      "Dabur Red Herbal Toothpaste 200g-2.jpg",
      "Dabur Red Herbal Toothpaste 200g-3.jpg",
      "Dabur Red Herbal Toothpaste 200g-4.jpg",
      "Dabur Red Herbal Toothpaste 200g-5.jpg",
      "Dabur Red Herbal Toothpaste 200g-6.jpg",
      "Dabur Red Herbal Toothpaste 200g-7.jpg",
      "Dabur Red Herbal Toothpaste 200g-8.jpg"
    ]
  },
  {
    id: "ps-19",
    name: "Dabur Red Herbal Toothpaste 20g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 42,
    mrp: null,
    quoteRate: 10,
    normalRate: 10,
    highlights: {
      packOf: "1",
      brand: "Dabur",
      modelName: "Red Herbal Toothpaste",
      weight: "20 g"
    },
    description: "20 g pack of Dabur Red Herbal toothpaste for convenient daily use.",
    images: [
      "Dabur Red Herbal Toothpaste 20g-1.jpg",
      "Dabur Red Herbal Toothpaste 20g-2.jpg",
      "Dabur Red Herbal Toothpaste 20g-3.jpg",
      "Dabur Red Herbal Toothpaste 20g-4.jpg",
      "Dabur Red Herbal Toothpaste 20g-5.jpg",
      "Dabur Red Herbal Toothpaste 20g-6.jpg"
    ]
  },
  {
    id: "ps-20",
    name: "Dabur Red Herbal Toothpaste 300 g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 18,
    mrp: null,
    quoteRate: 165,
    normalRate: 157,
    highlights: {
      packOf: "1",
      brand: "Dabur",
      modelName: "Red Herbal Toothpaste",
      weight: "300 g"
    },
    description: "300 g large value pack of Dabur Red Herbal toothpaste for household oral care.",
    images: [
      "Dabur Red Herbal Toothpaste 300 g-1.jpg",
      "Dabur Red Herbal Toothpaste 300 g-2.jpg",
      "Dabur Red Herbal Toothpaste 300 g-3.jpg",
      "Dabur Red Herbal Toothpaste 300 g-4.jpg",
      "Dabur Red Herbal Toothpaste 300 g-5.jpg",
      "Dabur Red Herbal Toothpaste 300 g-6.jpg",
      "Dabur Red Herbal Toothpaste 300 g-7.jpg",
      "Dabur Red Herbal Toothpaste 300 g-8.jpg"
    ]
  },
  {
    id: "ps-21",
    name: "Dabur Red Herbal Toothpaste 36g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 32,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Dabur",
      modelName: "Red Herbal Toothpaste",
      weight: "36 g"
    },
    description: "36 g pack of Dabur Red Herbal toothpaste for fresh breath and gum care.",
    images: [
      "Dabur Red Herbal Toothpaste 36g-1.jpg",
      "Dabur Red Herbal Toothpaste 36g-2.jpg",
      "Dabur Red Herbal Toothpaste 36g-3.jpg",
      "Dabur Red Herbal Toothpaste 36g-4.jpg",
      "Dabur Red Herbal Toothpaste 36g-5.jpg",
      "Dabur Red Herbal Toothpaste 36g-6.jpg",
      "Dabur Red Herbal Toothpaste 36g-7.jpg"
    ]
  },
  {
    id: "ps-22",
    name: "Sensodyne Rapid Relief Sensitive Toothpaste 40g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Sensodyne",
      modelName: "Rapid Relief Sensitive Toothpaste",
      weight: "40 g"
    },
    description: "40 g toothpaste formulated for fast relief from tooth sensitivity.",
    images: [
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-1.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-2.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-3.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-4.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-5.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-6.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-7.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-8.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 40g-9.jpg"
    ]
  },
  {
    id: "ps-23",
    name: "Sensodyne Rapid Relief Sensitive Toothpaste 80g",
    folder: "paste",
    category: "Personal & Home Care",
    stock: 19,
    mrp: null,
    quoteRate: 210,
    normalRate: 200,
    highlights: {
      packOf: "1",
      brand: "Sensodyne",
      modelName: "Rapid Relief Sensitive Toothpaste",
      weight: "80 g"
    },
    description: "80 g toothpaste designed for targeted sensitivity relief and lasting protection.",
    images: [
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-01.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-02.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-03.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-04.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-05.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-06.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-07.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-08.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-09.jpg",
      "Sensodyne Rapid Relief Sensitive Toothpaste 80g-10.jpg"
    ]
  }
];

const products10 = JMART_PRODUCTS_10.map(item => {
  const p = formatProductPricing10(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl10(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products10 = products10;
if (!window.products) {
  window.products = products10;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds10 = new Set();

async function sendLowStockAlertToBackend10(product) {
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

function checkAndNotifyLowStock10(productList = products10) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_10 && !notifiedLowStockIds10.has(product.id)) {
      notifiedLowStockIds10.add(product.id);
      sendLowStockAlertToBackend10(product);
    }
  });
}

function renderSwipeGalleryAndRates10(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_10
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

checkAndNotifyLowStock10(products10);
