// products-1.js
const JMART_MEDIA_BASE_1 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_1 = 8;

function getFolderImageUrl1(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_1 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing1(item) {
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

const JMART_PRODUCTS_1 = [
  // ================= AGARBATTI FOLDER (agarbatti/) =================
  {
    id: "ag-1",
    name: "Cycle Pure Agarbathies Three in One 50g",
    folder: "agarbatti",
    category: "Agarbatti",
    stock: 25,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Cycle Pure Agarbathies",
      modelName: "Three in One",
      weight: "50 g"
    },
    description: "Experience the pure and divine aroma of Cycle Pure Agarbathies Three in One. Crafted to set a peaceful ambiance for prayer and relaxation.",
    images: [
      "Cycle Pure Agarbathies Three in One 50g-1.jpg",
      "Cycle Pure Agarbathies Three in One 50g-2.jpg",
      "Cycle Pure Agarbathies Three in One 50g-3.jpg",
      "Cycle Pure Agarbathies Three in One 50g-4.jpg",
      "Cycle Pure Agarbathies Three in One 50g-5.jpg",
      "Cycle Pure Agarbathies Three in One 50g-6.jpg",
      "Cycle Pure Agarbathies Three in One 50g-7.jpg"
    ]
  },
  {
    id: "ag-2",
    name: "Cycle Pure Agarbathies Three in One 88g",
    folder: "agarbatti",
    category: "Agarbatti",
    stock: 25,
    mrp: null,
    quoteRate: 50,
    normalRate: 48,
    highlights: {
      packOf: "1",
      brand: "Cycle Pure Agarbathies",
      modelName: "Three in One",
      weight: "88 g"
    },
    description: "Experience the pure and divine aroma of Cycle Pure Agarbathies Three in One. Crafted to set a peaceful ambiance for prayer and relaxation.",
    images: [
      "Cycle Pure Agarbathies Three in One 88g-1.jpg",
      "Cycle Pure Agarbathies Three in One 88g-2.jpg",
      "Cycle Pure Agarbathies Three in One 88g-3.jpg",
      "Cycle Pure Agarbathies Three in One 88g-4.jpg",
      "Cycle Pure Agarbathies Three in One 88g-5.jpg",
      "Cycle Pure Agarbathies Three in One 88g-6.jpg"
    ]
  },
  {
    id: "ag-3",
    name: "Cycle Pure Agarbathies Three in One 95g",
    folder: "agarbatti",
    category: "Agarbatti",
    stock: 25,
    mrp: null,
    quoteRate: 55,
    normalRate: 52,
    highlights: {
      packOf: "1",
      brand: "Cycle Pure Agarbathies",
      modelName: "Three in One",
      weight: "95 g"
    },
    description: "Experience the pure and divine aroma of Cycle Pure Agarbathies Three in One. Crafted to set a peaceful ambiance for prayer and relaxation.",
    images: [
      "Cycle Pure Agarbathies Three in One 95g-1.jpg",
      "Cycle Pure Agarbathies Three in One 95g-2.jpg",
      "Cycle Pure Agarbathies Three in One 95g-3.jpg",
      "Cycle Pure Agarbathies Three in One 95g-4.jpg",
      "Cycle Pure Agarbathies Three in One 95g-5.jpg",
      "Cycle Pure Agarbathies Three in One 95g-6.jpg"
    ]
  },
  {
    id: "ag-4",
    name: "Cycle Pure Agarbathies Three in One 102g",
    folder: "agarbatti",
    category: "Agarbatti",
    stock: 25,
    mrp: null,
    quoteRate: 60,
    normalRate: 57,
    highlights: {
      packOf: "1",
      brand: "Cycle Pure Agarbathies",
      modelName: "Three in One",
      weight: "102 g"
    },
    description: "Experience the pure and divine aroma of Cycle Pure Agarbathies Three in One. Crafted to set a peaceful ambiance for prayer and relaxation.",
    images: [
      "Cycle Pure Agarbathies Three in One 102g-1.jpg",
      "Cycle Pure Agarbathies Three in One 102g-2.jpg",
      "Cycle Pure Agarbathies Three in One 102g-3.jpg",
      "Cycle Pure Agarbathies Three in One 102g-4.jpg",
      "Cycle Pure Agarbathies Three in One 102g-5.jpg",
      "Cycle Pure Agarbathies Three in One 102g-6.jpg"
    ]
  },
  {
    id: "ag-5",
    name: "Cycle Pure Agarbathies Three in One 110g",
    folder: "agarbatti",
    category: "Agarbatti",
    stock: 25,
    mrp: null,
    quoteRate: 65,
    normalRate: 62,
    highlights: {
      packOf: "1",
      brand: "Cycle Pure Agarbathies",
      modelName: "Three in One",
      weight: "110 g"
    },
    description: "Experience the pure and divine aroma of Cycle Pure Agarbathies Three in One. Crafted to set a peaceful ambiance for prayer and relaxation.",
    images: [
      "Cycle Pure Agarbathies Three in One 110g-1.jpg",
      "Cycle Pure Agarbathies Three in One 110g-2.jpg",
      "Cycle Pure Agarbathies Three in One 110g-3.jpg",
      "Cycle Pure Agarbathies Three in One 110g-4.jpg",
      "Cycle Pure Agarbathies Three in One 110g-5.jpg",
      "Cycle Pure Agarbathies Three in One 110g-6.jpg"
    ]
  },
  {
    id: "ag-6",
    name: "Cycle Three in One 250g",
    folder: "agarbatti",
    category: "Agarbatti",
    stock: 25,
    mrp: null,
    quoteRate: 140,
    normalRate: 133,
    highlights: {
      packOf: "1",
      brand: "Cycle Pure Agarbathies",
      modelName: "Three in One",
      weight: "250 g"
    },
    description: "Experience the pure and divine aroma of Cycle Pure Agarbathies Three in One. Crafted to set a peaceful ambiance for prayer and relaxation.",
    images: [
      "Cycle Three in One 250g-1.jpg",
      "Cycle Three in One 250g-2.jpg",
      "Cycle Three in One 250g-3.jpg",
      "Cycle Three in One 250g-4.jpg",
      "Cycle Three in One 250g-5.jpg",
      "Cycle Three in One 250g-6.jpg",
      "Cycle Three in One 250g-7.jpg",
      "Cycle Three in One 250g-8.jpg",
      "Cycle Three in One 250g-9.jpg"
    ]
  },

  // ================= BISCUIT FOLDER (biscuit/) =================
  {
    id: "bs-1",
    name: "BRITANNIA Milk Bikis Plain Biscuit (190.5 g)",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Milk Bikis Plain",
      weight: "190.5 g"
    },
    description: "Crunchy and delicious plain biscuits loaded with the goodness of milk. Perfect for tea time or a quick snack.",
    images: [
      "BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-1.jpg",
      "BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-2.jpg",
      "BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-3.jpg",
      "BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-4.jpg"
    ]
  },
  {
    id: "bs-2",
    name: "BRITANNIA Potazos Spicy Biscuit (71.5 g)",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Potazos Spicy",
      weight: "71.5 g"
    },
    description: "Crispy and tangy baked snacks with a spicy kick for an exciting tea-time treat.",
    images: [
      "BRITANNIA Potazos Spicy Biscuit (71.5 g)-1.jpg",
      "BRITANNIA Potazos Spicy Biscuit (71.5 g)-2.jpg",
      "BRITANNIA Potazos Spicy Biscuit (71.5 g)-3.jpg",
      "BRITANNIA Potazos Spicy Biscuit (71.5 g)-4.jpg"
    ]
  },
  {
    id: "bs-3",
    name: "Britannia Bourbon The Original Biscuit 90g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Bourbon The Original",
      weight: "90 g"
    },
    description: "Rich cocoa biscuits sandwiched with smooth chocolate cream for classic indulgence.",
    images: [
      "Britannia Bourbon The Original Biscuit 90g-1.jpg",
      "Britannia Bourbon The Original Biscuit 90g-2.jpg",
      "Britannia Bourbon The Original Biscuit 90g-3.jpg",
      "Britannia Bourbon The Original Biscuit 90g-4.jpg",
      "Britannia Bourbon The Original Biscuit 90g-5.jpg"
    ]
  },
  {
    id: "bs-4",
    name: "Britannia Bourbon The Original Biscuit 90g (Pack B)",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Bourbon The Original",
      weight: "90 g"
    },
    description: "Rich cocoa biscuits sandwiched with smooth chocolate cream for classic indulgence.",
    images: [
      "Britannia Bourbon The Original Biscuit90g-1.jpg",
      "Britannia Bourbon The Original Biscuit90g-2.jpg",
      "Britannia Bourbon The Original Biscuit90g-3.jpg",
      "Britannia Bourbon The Original Biscuit90g-4.jpg",
      "Britannia Bourbon The Original Biscuit90g-5.jpg"
    ]
  },
  {
    id: "bs-5",
    name: "Britannia Good Day Butter Cookies 34.5g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: null,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Good Day Butter Cookies",
      weight: "34.5 g"
    },
    description: "Golden, crisp butter cookies baked to perfection for everyday snacking.",
    images: [
      "Britannia Good Day Butter Cookies 34.5g-1.jpg",
      "Britannia Good Day Butter Cookies 34.5g-2.jpg",
      "Britannia Good Day Butter Cookies 34.5g-3.jpg",
      "Britannia Good Day Butter Cookies 34.5g-4.jpg"
    ]
  },
  {
    id: "bs-6",
    name: "Britannia Good Day Butter Cookies 60.1g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Good Day Butter Cookies",
      weight: "60.1 g"
    },
    description: "Golden, crisp butter cookies baked to perfection for everyday snacking.",
    images: [
      "Britannia Good Day Butter Cookies 60.1g-1.jpg",
      "Britannia Good Day Butter Cookies 60.1g-2.jpg",
      "Britannia Good Day Butter Cookies 60.1g-3.jpg",
      "Britannia Good Day Butter Cookies 60.1g-4.jpg"
    ]
  },
  {
    id: "bs-7",
    name: "Britannia Good Day Cashew Biscuit 34.5g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: null,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Good Day Cashew",
      weight: "34.5 g"
    },
    description: "Crunchy biscuits generously studded with roasted cashew bits for a rich nutty bite.",
    images: [
      "Britannia Good Day Cashew Biscuit 34.5g-1.jpg",
      "Britannia Good Day Cashew Biscuit 34.5g-2.jpg",
      "Britannia Good Day Cashew Biscuit 34.5g-3.jpg",
      "Britannia Good Day Cashew Biscuit 34.5g-4.jpg"
    ]
  },
  {
    id: "bs-8",
    name: "Britannia Good Day Cashew Biscuit 60.1g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Good Day Cashew",
      weight: "60.1 g"
    },
    description: "Crunchy biscuits generously studded with roasted cashew bits for a rich nutty bite.",
    images: [
      "Britannia Good Day Cashew Biscuit 60.1g-1.jpg",
      "Britannia Good Day Cashew Biscuit 60.1g-2.jpg",
      "Britannia Good Day Cashew Biscuit 60.1g-3.jpg",
      "Britannia Good Day Cashew Biscuit 60.1g-4.jpg"
    ]
  },
  {
    id: "bs-9",
    name: "Britannia Marie Gold Biscuits (32.9 g)",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: null,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Marie Gold",
      weight: "32.9 g"
    },
    description: "Light, crisp tea biscuits that pair effortlessly with hot chai or coffee.",
    images: [
      "Britannia Marie Gold Biscuits (32.9 g)-1.jpg",
      "Britannia Marie Gold Biscuits (32.9 g)-3.jpg",
      "Britannia Marie Gold Biscuits (32.9 g)-4.jpg"
    ]
  },
  {
    id: "bs-10",
    name: "Britannia Marie Gold Marie Biscuits 68.9g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Marie Gold",
      weight: "68.9 g"
    },
    description: "Light, crisp tea biscuits that pair effortlessly with hot chai or coffee.",
    images: [
      "Britannia Marie Gold Marie Biscuits 68.9g-1.jpg",
      "Britannia Marie Gold Marie Biscuits 68.9g-2.jpg",
      "Britannia Marie Gold Marie Biscuits 68.9g-3.jpg",
      "Britannia Marie Gold Marie Biscuits 68.9g-4.jpg",
      "Britannia Marie Gold Marie Biscuits 68.9g-5.jpg"
    ]
  },
  {
    id: "bs-11",
    name: "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: null,
    quoteRate: 35,
    normalRate: 33,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Treat Jim Jam",
      weight: "138 g"
    },
    description: "Crisp biscuits filled with creamy vanilla frosting and a fruity jam center.",
    images: [
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-1.jpg",
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-2.jpg",
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-3.jpg",
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-4.jpg"
    ]
  },
  {
    id: "bs-12",
    name: "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: null,
    quoteRate: 15,
    normalRate: 14,
    highlights: {
      packOf: "1",
      brand: "Britannia",
      modelName: "Treat Jim Jam",
      weight: "57 g"
    },
    description: "Crisp biscuits filled with creamy vanilla frosting and a fruity jam center.",
    images: [
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-1.jpg",
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-2.jpg",
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-3.jpg",
      "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-4.jpg"
    ]
  },
  {
    id: "bs-13",
    name: "Cadbury Dairy Milk Crispello 13g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Cadbury",
      modelName: "Dairy Milk Crispello",
      weight: "13 g"
    },
    description: "Crispy and crunchy wheat crispies coated in smooth, creamy Cadbury Dairy Milk chocolate.",
    images: [
      "Cadbury Dairy Milk Crispello 13g-1.jpg",
      "Cadbury Dairy Milk Crispello 13g-2.jpg",
      "Cadbury Dairy Milk Crispello 13g-3.jpg",
      "Cadbury Dairy Milk Crispello 13g-4.jpg",
      "Cadbury Dairy Milk Crispello 13g-5.jpg"
    ]
  },
  {
    id: "bs-14",
    name: "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: 35,
    quoteRate: 35,
    normalRate: 33,
    highlights: {
      packOf: "1",
      brand: "Cadbury",
      modelName: "Dairy Milk Crispello Bar",
      weight: "35 g"
    },
    description: "Crispy and crunchy wheat crispies coated in smooth, creamy Cadbury Dairy Milk chocolate.",
    images: [
      "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-1.jpg",
      "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-2.jpg",
      "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-3.jpg",
      "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-4.jpg",
      "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-5.jpg",
      "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-6.jpg"
    ]
  },
  {
    id: "bs-15",
    name: "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: 45,
    quoteRate: 45,
    normalRate: 43,
    highlights: {
      packOf: "1",
      brand: "Cadbury",
      modelName: "Dairy Milk Fruit & Nut",
      weight: "36 g"
    },
    description: "Rich milk chocolate packed with juicy raisins and crunchy roasted almonds.",
    images: [
      "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-1.jpg",
      "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-2.jpg",
      "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-3.jpg",
      "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-4.jpg",
      "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-5.jpg"
    ]
  },
  {
    id: "bs-16",
    name: "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: 85,
    quoteRate: 85,
    normalRate: 81,
    highlights: {
      packOf: "1",
      brand: "Cadbury",
      modelName: "Dairy Milk Silk Fruit & Nut",
      weight: "51 g"
    },
    description: "Velvety smooth Cadbury Dairy Milk Silk chocolate blended with raisins and nuts.",
    images: [
      "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-1.jpg",
      "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-2.jpg",
      "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-3.jpg",
      "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-4.jpg",
      "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-5.jpg"
    ]
  },
  {
    id: "bs-17",
    name: "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Cadbury",
      modelName: "Oreo Chocolatey Cream",
      weight: "41.75 g"
    },
    description: "Crunchy chocolate wafer biscuits filled with rich chocolatey creme.",
    images: [
      "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-1.jpg",
      "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-2.jpg",
      "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-4.jpg",
      "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-5.jpg",
      "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-6.jpg",
      "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-7.jpg"
    ]
  },
  {
    id: "bs-18",
    name: "KitKat 4 Finger 38.5g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: 35,
    quoteRate: 35,
    normalRate: 33,
    highlights: {
      packOf: "1",
      brand: "KitKat",
      modelName: "4 Finger",
      weight: "38.5 g"
    },
    description: "Crisp wafer fingers covered in smooth milk chocolate — ideal for a quick break.",
    images: [
      "KitKat 4 Finger 38.5g-1.jpg",
      "KitKat 4 Finger 38.5g-2.jpg",
      "KitKat 4 Finger 38.5g-3.jpg",
      "KitKat 4 Finger 38.5g-4.jpg"
    ]
  },
  {
    id: "bs-19",
    name: "KitKat Chocolate 2 Finger 12.1g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "KitKat",
      modelName: "2 Finger",
      weight: "12.1 g"
    },
    description: "Crisp wafer fingers covered in smooth milk chocolate — ideal for a quick break.",
    images: [
      "KitKat Chocolate 2 Finger 12.1g-1.jpg",
      "KitKat Chocolate 2 Finger 12.1g-2.jpg",
      "KitKat Chocolate 2 Finger 12.1g-3.jpg",
      "KitKat Chocolate 2 Finger 12.1g-4.jpg"
    ]
  },
  {
    id: "bs-20",
    name: "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Sunfeast",
      modelName: "Mom's Magic Shines",
      weight: "126 g"
    },
    description: "Crunchy butter cookies finished with a sparkling sugar glaze for delightful sweetness.",
    images: [
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-1.jpg",
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-2.jpg",
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-3.jpg",
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-4.jpg",
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-5.jpg",
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-6.jpg",
      "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-7.jpg"
    ]
  },
  {
    id: "bs-21",
    name: "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm",
    folder: "biscuit",
    category: "Biscuits & Snacks",
    stock: 39,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Sunfeast",
      modelName: "Nice Biscuit",
      weight: "142 g"
    },
    description: "Light wheat biscuits sprinkled with sweet coconut flakes for a classic tea-time snack.",
    images: [
      "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-1.jpg",
      "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-2.jpg",
      "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-3.jpg",
      "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-4.jpg"
    ]
  }
];

const products1 = JMART_PRODUCTS_1.map(item => {
  const p = formatProductPricing1(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl1(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products1 = products1;
window.products = products1;

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds1 = new Set();

async function sendLowStockAlertToBackend1(product) {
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

function checkAndNotifyLowStock1(productList = products1) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_1 && !notifiedLowStockIds1.has(product.id)) {
      notifiedLowStockIds1.add(product.id);
      sendLowStockAlertToBackend1(product);
    }
  });
}

function renderSwipeGalleryAndRates1(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_1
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

checkAndNotifyLowStock1(products1);
