// products-2.js
const JMART_MEDIA_BASE_2 = "https://raw.githubusercontent.com/jmartvontimitta/J-supermarket-/main/";
const LOW_STOCK_THRESHOLD_2 = 8;

function getFolderImageUrl2(folder, fileName) {
  const cleanFolder = String(folder || "").replace(/^\/+|\/+$/g, "");
  const cleanFile = String(fileName || "").replace(/^\/+/, "");
  const fullPath = `${cleanFolder}/${cleanFile}`;
  return JMART_MEDIA_BASE_2 + encodeURIComponent(fullPath).replace(/%2F/g, "/");
}

function formatProductPricing2(item) {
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

const JMART_PRODUCTS_2 = [
  // ================= CHIPS FOLDER =================
  {
    id: "ch-1",
    name: "Bingo Cheese Nachos with Free Dip 68g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 30,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Cheese Nachos with Free Dip",
      weight: "68 g"
    },
    description: "Crispy corn nachos paired with a creamy dip for a rich cheesy snacking experience.",
    images: [
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-1.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-2.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-3.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-4.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-5.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-6.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-7.jpg",
      "Bingo_Cheese_Nachos_with_Free_Dip_68g_page-8.jpg"
    ]
  },
  {
    id: "ch-2",
    name: "Bingo Mad Angles Masala Madness Crisps 10 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 35,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Mad Angles Masala Madness",
      weight: "10 rupees pack"
    },
    description: "Crunchy triangular crisps bursting with bold Indian masala flavors.",
    images: [
      "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-1.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-2.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-3.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-4.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-5.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-6.jpg"
    ]
  },
  {
    id: "ch-3",
    name: "Bingo Mad Angles Masala Madness Crisps 5 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: 5,
    quoteRate: 5,
    normalRate: 5,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Mad Angles Masala Madness",
      weight: "5 rupees pack"
    },
    description: "Crunchy triangular crisps bursting with bold Indian masala flavors in a handy snack pack.",
    images: [
      "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-1.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-2.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-3.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-4.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-5.jpg",
      "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-6.jpg"
    ]
  },
  {
    id: "ch-4",
    name: "Bingo Mad Angles Tomato Madness Crisps 10 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 32,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Mad Angles Tomato Madness",
      weight: "10 rupees pack"
    },
    description: "Tangy and spicy tomato-flavored crunchy crisps for anytime munching.",
    images: [
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-1.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-2.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-3.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-4.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-5.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-6.jpg"
    ]
  },
  {
    id: "ch-5",
    name: "Bingo Mad Angles Tomato Madness Crisps 5 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 38,
    mrp: 5,
    quoteRate: 5,
    normalRate: 5,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Mad Angles Tomato Madness",
      weight: "5 rupees pack"
    },
    description: "Tangy and spicy tomato-flavored crunchy crisps in a compact snack pack.",
    images: [
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-1.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-2.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-3.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-4.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-5.jpg",
      "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-6.jpg"
    ]
  },
  {
    id: "ch-6",
    name: "Bingo Original Style Chilli Potato Chips 21g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 34,
    mrp: null,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Original Style Chilli Potato Chips",
      weight: "21 g"
    },
    description: "Crisp potato chips seasoned with zesty chilli spice for a lively crunch.",
    images: [
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-1.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-2.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-3.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-4.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-5.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-6.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_21g_page-7.jpg"
    ]
  },
  {
    id: "ch-7",
    name: "Bingo Original Style Chilli Potato Chips 43g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 28,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Original Style Chilli Potato Chips",
      weight: "43 g"
    },
    description: "Crisp potato chips seasoned with zesty chilli spice for a lively crunch.",
    images: [
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-1.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-2.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-3.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-4.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-5.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-6.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_43g_page-7.jpg"
    ]
  },
  {
    id: "ch-8",
    name: "Bingo Original Style Chilli Potato Chips 75g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 24,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Original Style Chilli Potato Chips",
      weight: "75 g"
    },
    description: "Crisp potato chips seasoned with zesty chilli spice for sharing or tea time.",
    images: [
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-1.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-2.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-3.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-4.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-5.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-6.jpg",
      "Bingo_Original_Style_Chilli_Potato_Chips_75g_page-7.jpg"
    ]
  },
  {
    id: "ch-9",
    name: "Bingo Tedhe Medhe Masala Tadka Crisps 70g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 30,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Bingo",
      modelName: "Tedhe Medhe Masala Tadka",
      weight: "70 g"
    },
    description: "Twisted crunchy snack with a punchy masala tadka flavor.",
    images: [
      "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-1.jpg",
      "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-2.jpg",
      "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-3.jpg",
      "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-4.jpg",
      "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-5.jpg",
      "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-6.jpg"
    ]
  },
  {
    id: "ch-10",
    name: "Kurkure Chilli Chatka Crisps 20 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 32,
    mrp: 20,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Kurkure",
      modelName: "Chilli Chatka",
      weight: "20 rupees pack"
    },
    description: "Spicy and chatpata crunchy puffs crafted for bold snack lovers.",
    images: [
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-1.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-2.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-3.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-4.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-5.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-6.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-7.jpg",
      "Kurkure_Chilli_Chatka_Crisps_20_rupees_page-8.jpg"
    ]
  },
  {
    id: "ch-11",
    name: "Kurkure Green Chutney Crisps 20 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 29,
    mrp: 20,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Kurkure",
      modelName: "Green Chutney",
      weight: "20 rupees pack"
    },
    description: "Crunchy snacks coated with tangy mint and coriander green chutney flavor.",
    images: [
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-1.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-2.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-3.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-4.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-5.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-6.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-7.jpg",
      "Kurkure_Green_Chutney_Crisps_20_rupees_page-8.jpg"
    ]
  },
  {
    id: "ch-12",
    name: "Kurkure Masala Munch Crisps 58g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 36,
    mrp: null,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Kurkure",
      modelName: "Masala Munch",
      weight: "58 g"
    },
    description: "Classic crunchy puffs with savory masala seasoning for everyday snacking.",
    images: [
      "Kurkure_Masala_Munch_Crisps_58g_page-1.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-2.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-3.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-4.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-5.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-6.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-7.jpg",
      "Kurkure_Masala_Munch_Crisps_58g_page-8.jpg"
    ]
  },
  {
    id: "ch-13",
    name: "Kurkure Masala Munch Crisps 75g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 27,
    mrp: null,
    quoteRate: 25,
    normalRate: 24,
    highlights: {
      packOf: "1",
      brand: "Kurkure",
      modelName: "Masala Munch",
      weight: "75 g"
    },
    description: "Classic crunchy puffs with savory masala seasoning in a medium pack.",
    images: [
      "Kurkure_Masala_Munch_Crisps_75g_page-1.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-2.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-3.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-4.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-5.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-6.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-7.jpg",
      "Kurkure_Masala_Munch_Crisps_75g_page-8.jpg"
    ]
  },
  {
    id: "ch-14",
    name: "Kurkure Masala Munch Crisps 84g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 25,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Kurkure",
      modelName: "Masala Munch",
      weight: "84 g"
    },
    description: "Classic crunchy puffs with savory masala seasoning for sharing.",
    images: [
      "Kurkure_Masala_Munch_Crisps_84g_page-1.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-2.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-3.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-4.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-5.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-6.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-7.jpg",
      "Kurkure_Masala_Munch_Crisps_84g_page-8.jpg"
    ]
  },
  {
    id: "ch-15",
    name: "Lay's American Style Cream & Onion Potato Chips 10 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 35,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "American Style Cream & Onion",
      weight: "10 rupees pack"
    },
    description: "Thin, crisp potato chips coated with smooth cream and savory onion seasoning.",
    images: [
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-1.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-2.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-3.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-4.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-5.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-6.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-7.jpg"
    ]
  },
  {
    id: "ch-16",
    name: "Lay's American Style Cream & Onion Potato Chips 20 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 31,
    mrp: 20,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "American Style Cream & Onion",
      weight: "20 rupees pack"
    },
    description: "Thin, crisp potato chips coated with smooth cream and savory onion seasoning.",
    images: [
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-1.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-2.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-3.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-4.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-5.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-6.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-7.jpg"
    ]
  },
  {
    id: "ch-17",
    name: "Lay's American Style Cream & Onion Potato Chips 5 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 40,
    mrp: 5,
    quoteRate: 5,
    normalRate: 5,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "American Style Cream & Onion",
      weight: "5 rupees pack"
    },
    description: "Thin, crisp potato chips with classic cream and onion flavor in a mini pack.",
    images: [
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-1.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-2.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-3.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-4.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-5.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-6.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-7.jpg"
    ]
  },
  {
    id: "ch-18",
    name: "Lay's American Style Cream & Onion Potato Chips 80g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 22,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "American Style Cream & Onion",
      weight: "80 g"
    },
    description: "Generous pack of crisp cream and onion potato chips for movie nights and gatherings.",
    images: [
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-1.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-2.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-3.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-4.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-5.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-6.jpg",
      "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-7.jpg"
    ]
  },
  {
    id: "ch-19",
    name: "Lay's Chile Limon Flavour Potato Chips 10 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 33,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "Chile Limon Flavour",
      weight: "10 rupees pack"
    },
    description: "Zesty lime tang paired with spicy chile heat on crisp golden potato chips.",
    images: [
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-1.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-2.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-3.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-4.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-5.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-6.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-7.jpg"
    ]
  },
  {
    id: "ch-20",
    name: "Lay's Chile Limon Flavour Potato Chips 20 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 28,
    mrp: 20,
    quoteRate: 20,
    normalRate: 19,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "Chile Limon Flavour",
      weight: "20 rupees pack"
    },
    description: "Zesty lime tang paired with spicy chile heat on crisp golden potato chips.",
    images: [
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-1.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-2.jpg",
      "Lay_s_Chile_Limon_Potato_Chips_20_rupees_page-3.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-4.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-5.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-6.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-7.jpg"
    ]
  },
  {
    id: "ch-21",
    name: "Lay's Chile Limon Flavour Potato Chips 5 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 37,
    mrp: 5,
    quoteRate: 5,
    normalRate: 5,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "Chile Limon Flavour",
      weight: "5 rupees pack"
    },
    description: "Zesty lime tang paired with spicy chile heat in a convenient 5-rupee pack.",
    images: [
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-1.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-2.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-3.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-4.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-5.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-6.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-7.jpg"
    ]
  },
  {
    id: "ch-22",
    name: "Lay's Chile Limon Flavour Potato Chips 80g",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 23,
    mrp: null,
    quoteRate: 30,
    normalRate: 28,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "Chile Limon Flavour",
      weight: "80 g"
    },
    description: "Tangy lime and spicy chile potato chips in an 80g share pack.",
    images: [
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-1.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-2.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-3.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-4.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-5.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-6.jpg",
      "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-7.jpg"
    ]
  },
  {
    id: "ch-23",
    name: "Lay's Classic Salted Potato Chips 10 rupees",
    folder: "chips",
    category: "Biscuits & Snacks",
    stock: 36,
    mrp: 10,
    quoteRate: 10,
    normalRate: 9,
    highlights: {
      packOf: "1",
      brand: "Lay's",
      modelName: "Classic Salted",
      weight: "10 rupees pack"
    },
    description: "Lightly salted, crispy golden potato chips made from quality potatoes.",
    images: [
      "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-1.jpg",
      "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-2.jpg",
      "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-3.jpg",
      "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-4.jpg",
      "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-5.jpg",
      "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-6.jpg"
    ]
  }
];

const products2 = JMART_PRODUCTS_2.map(item => {
  const p = formatProductPricing2(item);
  const stock = Number(item.stock) || 0;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    folder: item.folder,
    file: item.images[0],
    gallery: item.images.map(img => getFolderImageUrl2(item.folder, img)),
    stock,
    mrp: item.mrp,
    quoteRate: p.quoteRate,
    normalRate: p.normalRate,
    price: p.finalPrice,
    highlights: item.highlights,
    description: item.description
  };
});

window.products2 = products2;
if (!window.products) {
  window.products = products2;
}

// Admin / Backend low-stock alert helper (stock < 8)
const notifiedLowStockIds2 = new Set();

async function sendLowStockAlertToBackend2(product) {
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

function checkAndNotifyLowStock2(productList = products2) {
  productList.forEach(product => {
    if (product.stock < LOW_STOCK_THRESHOLD_2 && !notifiedLowStockIds2.has(product.id)) {
      notifiedLowStockIds2.add(product.id);
      sendLowStockAlertToBackend2(product);
    }
  });
}

function renderSwipeGalleryAndRates2(product) {
  const gal = document.getElementById("jmPGal");
  if (gal && product.gallery) {
    gal.innerHTML = `<div class="jm-gal">${product.gallery
      .map((url, idx) => `<img src="${url}" alt="${product.name} - ${idx + 1}" loading="lazy">`)
      .join("")}</div>`;
  }

  const mrpTag = product.mrp ? `<s>₹${product.mrp}</s> ` : "";

  // స్టాక్ 8 కంటే తక్కువ ఉన్నప్పుడు మాత్రమే కస్టమర్‌కు కనిపిస్తుంది
  const customerStockNotice = product.stock < LOW_STOCK_THRESHOLD_2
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

checkAndNotifyLowStock2(products2);
