// products-12.js
const JMART_MEDIA_BASE_12 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_12 = 8;

function getFolderImageUrl12(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_12 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing12(item) {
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

const JMART_PRODUCTS_12 = [
  // ================= SHAMPOO FOLDER =================
  {
    id: "sh-1",
    name: "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 25,
    mrp: null,
    quoteRate: 115,
    normalRate: 109,
    highlights: {
      packOf: "1",
      brand: "Clinic Plus",
      modelName: "Strong & Long Shampoo with Milk Proteins",
      weight: "175 ml"
    },
    description: "Nourishing shampoo enriched with milk proteins for strong, long, and healthy-looking hair.",
    images: [
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-1.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-2.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-3.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-4.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-5.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-6.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 175 ml-7.jpg"
    ]
  },
  {
    id: "sh-2",
    name: "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 38,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Clinic Plus",
      modelName: "Strong & Long Shampoo with Milk Proteins",
      weight: "40 ml"
    },
    description: "40 ml pack of Clinic Plus Strong & Long shampoo with milk proteins for daily hair care.",
    images: [
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-1.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-2.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-3.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-4.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-5.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-6.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-7.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-8.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 40 ml-9.jpg"
    ]
  },
  {
    id: "sh-3",
    name: "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 55,
    normalRate: 52,
    highlights: {
      packOf: "1",
      brand: "Clinic Plus",
      modelName: "Strong & Long Shampoo with Milk Proteins",
      weight: "80 ml"
    },
    description: "80 ml bottle of Clinic Plus Strong & Long shampoo formulated to help reduce hair breakage.",
    images: [
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-1.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-2.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-3.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-4.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-5.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-6.jpg",
      "Clinic Plus Strong & Long Shampoo with Milk Proteins 80 ml-7.jpg"
    ]
  },
  {
    id: "sh-4",
    name: "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "Head & Shoulders",
      modelName: "Anti Dandruff Anti Hairfall Shampoo",
      weight: "180 ml"
    },
    description: "Anti-dandruff shampoo designed to fight flakes and strengthen hair against hairfall due to breakage.",
    images: [
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-1.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-2.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-3.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-4.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-5.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-6.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-7.jpg",
      "Head & Shoulders Anti Dandruff Anti Hairfall Shampoo 180 ml-8.jpg"
    ]
  },
  {
    id: "sh-5",
    name: "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "Head & Shoulders",
      modelName: "Cool Menthol Anti Dandruff Shampoo",
      weight: "180 ml"
    },
    description: "Cooling menthol anti-dandruff shampoo for a refreshed scalp and flake-free hair.",
    images: [
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-1.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-2.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-3.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-4.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-5.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-6.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-7.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 180 ml-8.jpg"
    ]
  },
  {
    id: "sh-6",
    name: "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 18,
    mrp: null,
    quoteRate: 310,
    normalRate: 295,
    highlights: {
      packOf: "1",
      brand: "Head & Shoulders",
      modelName: "Cool Menthol Anti Dandruff Shampoo",
      weight: "340 ml"
    },
    description: "340 ml family pack of Cool Menthol anti-dandruff shampoo for lasting scalp freshness.",
    images: [
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-1.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-2.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-3.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-4.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-5.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-6.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-7.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-8.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 340 ml-9.jpg"
    ]
  },
  {
    id: "sh-7",
    name: "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 32,
    mrp: null,
    quoteRate: 75,
    normalRate: 71,
    highlights: {
      packOf: "1",
      brand: "Head & Shoulders",
      modelName: "Cool Menthol Anti Dandruff Shampoo",
      weight: "72 ml"
    },
    description: "72 ml pack of Cool Menthol anti-dandruff shampoo for a cool, clean scalp.",
    images: [
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-1.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-2.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-3.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-4.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-5.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-6.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-7.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-8.jpg",
      "Head & Shoulders Cool Menthol Anti Dandruff Shampoo 72ml-9.jpg"
    ]
  },
  {
    id: "sh-8",
    name: "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 175,
    normalRate: 166,
    highlights: {
      packOf: "1",
      brand: "Head & Shoulders",
      modelName: "Smooth & Silky Anti Dandruff Shampoo",
      weight: "180 ml"
    },
    description: "Anti-dandruff shampoo formulated to leave dry or frizzy hair smooth, silky, and manageable.",
    images: [
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-01.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-02.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-03.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-04.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-05.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-06.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-07.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-08.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-09.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-10.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 180 ml-11.jpg"
    ]
  },
  {
    id: "sh-9",
    name: "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 75,
    normalRate: 71,
    highlights: {
      packOf: "1",
      brand: "Head & Shoulders",
      modelName: "Smooth & Silky Anti Dandruff Shampoo",
      weight: "72 ml"
    },
    description: "72 ml pack of Smooth & Silky anti-dandruff shampoo for soft and flake-free hair.",
    images: [
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-1.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-2.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-3.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-4.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-5.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-6.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-7.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-8.jpg",
      "Head & Shoulders Smooth & Silky Anti Dandruff Shampoo 72 ml-9.jpg"
    ]
  },
  {
    id: "sh-10",
    name: "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 20,
    mrp: null,
    quoteRate: 135,
    normalRate: 128,
    highlights: {
      packOf: "1",
      brand: "Meera",
      modelName: "Anti Dandruff Shampoo with Small Onion & Fenugreek",
      weight: "180 ml"
    },
    description: "Herbal shampoo with small onion and fenugreek to help cleanse scalp and reduce dandruff.",
    images: [
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml-1.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml-2.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml-3.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml-4.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml-5.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 180 ml-6.jpg"
    ]
  },
  {
    id: "sh-11",
    name: "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 36,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Meera",
      modelName: "Anti Dandruff Shampoo with Small Onion & Fenugreek",
      weight: "40 ml"
    },
    description: "40 ml pack of Meera Anti Dandruff shampoo enriched with small onion and fenugreek.",
    images: [
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml-1.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml-2.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml-3.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml-4.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml-5.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 40 ml-6.jpg"
    ]
  },
  {
    id: "sh-12",
    name: "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 80 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 28,
    mrp: null,
    quoteRate: 60,
    normalRate: 57,
    highlights: {
      packOf: "1",
      brand: "Meera",
      modelName: "Anti Dandruff Shampoo with Small Onion & Fenugreek",
      weight: "80 ml"
    },
    description: "80 ml pack of Meera Anti Dandruff shampoo for scalp nourishment and flake control.",
    images: [
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 80 ml-1.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 80 ml-2.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 80 ml-3.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 80 ml-4.jpg",
      "Meera Anti Dandruff Shampoo with Small Onion & Fenugreek 80 ml-5.jpg"
    ]
  },
  {
    id: "sh-13",
    name: "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 22,
    mrp: null,
    quoteRate: 130,
    normalRate: 124,
    highlights: {
      packOf: "1",
      brand: "Meera",
      modelName: "Badam & Shikakai Hairfall Care Shampoo",
      weight: "180 ml"
    },
    description: "Shampoo infused with badam and shikakai to strengthen hair strands and reduce hairfall.",
    images: [
      "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml-1.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml-2.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml-3.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml-4.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml-5.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 180 ml-6.jpg"
    ]
  },
  {
    id: "sh-14",
    name: "Meera Badam & Shikakai Hairfall Care Shampoo 40ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 35,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Meera",
      modelName: "Badam & Shikakai Hairfall Care Shampoo",
      weight: "40 ml"
    },
    description: "40 ml pack of Meera Badam & Shikakai shampoo for gentle cleansing and hairfall care.",
    images: [
      "Meera Badam & Shikakai Hairfall Care Shampoo 40ml-1.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 40ml-2.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 40ml-3.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 40ml-4.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 40ml-5.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 40ml-6.jpg"
    ]
  },
  {
    id: "sh-15",
    name: "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 27,
    mrp: null,
    quoteRate: 58,
    normalRate: 55,
    highlights: {
      packOf: "1",
      brand: "Meera",
      modelName: "Badam & Shikakai Hairfall Care Shampoo",
      weight: "80 ml"
    },
    description: "80 ml pack of Meera Badam & Shikakai shampoo for soft, strong, and nourished hair.",
    images: [
      "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml-1.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml-2.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml-3.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml-4.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml-5.jpg",
      "Meera Badam & Shikakai Hairfall Care Shampoo 80 ml-6.jpg"
    ]
  },
  {
    id: "sh-16",
    name: "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 18,
    mrp: null,
    quoteRate: 165,
    normalRate: 157,
    highlights: {
      packOf: "1",
      brand: "NIVEA",
      modelName: "Nourishing Lotion BodyMilk (5 in 1 Complete Care)",
      weight: "120 ml"
    },
    description: "Nourishing body milk lotion for complete moisture and smooth skin care.",
    images: [
      "NIVEA Nourishing Lotion BodyMilk (5 in 1 Complete Care) 120 ml-1.jpg"
    ]
  },
  {
    id: "sh-17",
    name: "Sunsilk Stunning Black Shine Shampo 80 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 30,
    mrp: null,
    quoteRate: 55,
    normalRate: 52,
    highlights: {
      packOf: "1",
      brand: "Sunsilk",
      modelName: "Stunning Black Shine Shampoo",
      weight: "80 ml"
    },
    description: "80 ml Sunsilk Stunning Black Shine shampoo for glossy, dark, and healthy-looking hair.",
    images: [
      "Sunsilk Stunning Black Shine Shampo 80 ml-1.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-2.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-3.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-4.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-5.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-6.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-7.jpg",
      "Sunsilk Stunning Black Shine Shampo 80 ml-8.jpg"
    ]
  },
  {
    id: "sh-18",
    name: "Sunsilk Stunning Black Shine Shampoo 180 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 24,
    mrp: null,
    quoteRate: 120,
    normalRate: 114,
    highlights: {
      packOf: "1",
      brand: "Sunsilk",
      modelName: "Stunning Black Shine Shampoo",
      weight: "180 ml"
    },
    description: "180 ml Sunsilk Stunning Black Shine shampoo formulated for natural shine and smoothness.",
    images: [
      "Sunsilk Stunning Black Shine Shampoo 180 ml-1.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-2.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-3.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-4.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-5.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-6.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-7.jpg",
      "Sunsilk Stunning Black Shine Shampoo 180 ml-8.jpg"
    ]
  },
  {
    id: "sh-19",
    name: "Sunsilk Stunning Black Shine Shampoo 350 ml",
    folder: "shampoo",
    category: "Personal & Home Care",
    stock: 19,
    mrp: null,
    quoteRate: 215,
    normalRate: 204,
    highlights: {
      packOf: "1",
      brand: "Sunsilk",
      modelName: "Stunning Black Shine Shampoo",
      weight: "350 ml"
    },
    description: "350 ml value pack of Sunsilk Stunning Black Shine shampoo for lustrous, black hair.",
    images: [
      "Sunsilk Stunning Black Shine Shampoo 350 ml-1.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-2.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-3.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-4.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-5.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-6.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-7.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-8.jpg",
      "Sunsilk Stunning Black Shine Shampoo 350 ml-9.jpg"
    ]
  }
];

const products12 = JMART_PRODUCTS_12.map(item => {
  const p = formatProductPricing12(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl12(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products12 = products12;
if (!window.products) {
  window.products = products12;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds12 = new Set();

async function sendLowStockAlertToBackend12(product) {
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

function checkAndNotifyLowStock12(productList = products12) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_12 && !notifiedLowStockIds12.has(product.id)) {
      notifiedLowStockIds12.add(product.id);
      sendLowStockAlertToBackend12(product);
    }
  });
}

function renderSwipeGalleryAndRates12(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_12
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

checkAndNotifyLowStock12(products12);
