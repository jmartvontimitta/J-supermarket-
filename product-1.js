// product-1.js
// Generated from Book1.xlsx (Left Side Items)
// Each category starts S.No (sno) independently from 1.

function cleanCatalogText(value, category) {
  const cleaned = String(value || "")
    .replace(/_page\b/gi, "")
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return "";
  if (category === "cooldrinks" && cleaned.toLowerCase().startsWith("campa ")) {
    return cleaned.replace(/^campa\b/i, "Campa");
  }
  return cleaned;
}

function normalizeProductItem(item) {
  const category = item.category;
  const brand = cleanCatalogText(item.brand, category);
  const name = cleanCatalogText(item.name, category);
  const imageCount = Array.isArray(item.images) ? item.images.length : 0;

  return {
    ...item,
    brand,
    name,
    highlights: [
      `Brand: ${brand}`,
      `Category: ${category}`,
      `Available Images: ${imageCount}`
    ],
    description: `${name} — Quality product available in ${category} category.`
  };
}

// ==========================================
// CATEGORY: agarbatti (Total Products: 6, S.No starts from 1)
// ==========================================
const AGARBATTI_ITEMS = [
  {
    "id": "agarbatti-cycle-pure-agarbathies-three-in-one-102g",
    "sno": 1,
    "category": "agarbatti",
    "brand": "Cycle",
    "name": "Cycle Pure Agarbathies Three in One 102g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "agarbatti/Cycle Pure Agarbathies Three in One 102g-1.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 102g-2.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 102g-3.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 102g-4.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 102g-5.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 102g-6.jpg"
    ],
    "highlights": [
      "Brand: Cycle",
      "Category: agarbatti",
      "Available Images: 6"
    ],
    "description": "Cycle Pure Agarbathies Three in One 102g — Quality product available in agarbatti category."
  },
  {
    "id": "agarbatti-cycle-pure-agarbathies-three-in-one-110g",
    "sno": 2,
    "category": "agarbatti",
    "brand": "Cycle",
    "name": "Cycle Pure Agarbathies Three in One 110g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "agarbatti/Cycle Pure Agarbathies Three in One 110g-1.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 110g-2.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 110g-3.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 110g-4.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 110g-5.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 110g-6.jpg"
    ],
    "highlights": [
      "Brand: Cycle",
      "Category: agarbatti",
      "Available Images: 6"
    ],
    "description": "Cycle Pure Agarbathies Three in One 110g — Quality product available in agarbatti category."
  },
  {
    "id": "agarbatti-cycle-pure-agarbathies-three-in-one-50g",
    "sno": 3,
    "category": "agarbatti",
    "brand": "Cycle",
    "name": "Cycle Pure Agarbathies Three in One 50g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-1.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-2.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-3.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-4.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-5.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-6.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 50g-7.jpg"
    ],
    "highlights": [
      "Brand: Cycle",
      "Category: agarbatti",
      "Available Images: 7"
    ],
    "description": "Cycle Pure Agarbathies Three in One 50g — Quality product available in agarbatti category."
  },
  {
    "id": "agarbatti-cycle-pure-agarbathies-three-in-one-88g",
    "sno": 4,
    "category": "agarbatti",
    "brand": "Cycle",
    "name": "Cycle Pure Agarbathies Three in One 88g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "agarbatti/Cycle Pure Agarbathies Three in One 88g-1.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 88g-2.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 88g-3.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 88g-4.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 88g-5.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 88g-6.jpg"
    ],
    "highlights": [
      "Brand: Cycle",
      "Category: agarbatti",
      "Available Images: 6"
    ],
    "description": "Cycle Pure Agarbathies Three in One 88g — Quality product available in agarbatti category."
  },
  {
    "id": "agarbatti-cycle-pure-agarbathies-three-in-one-95g",
    "sno": 5,
    "category": "agarbatti",
    "brand": "Cycle",
    "name": "Cycle Pure Agarbathies Three in One 95g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "agarbatti/Cycle Pure Agarbathies Three in One 95g-1.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 95g-2.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 95g-3.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 95g-4.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 95g-5.jpg",
      "agarbatti/Cycle Pure Agarbathies Three in One 95g-6.jpg"
    ],
    "highlights": [
      "Brand: Cycle",
      "Category: agarbatti",
      "Available Images: 6"
    ],
    "description": "Cycle Pure Agarbathies Three in One 95g — Quality product available in agarbatti category."
  },
  {
    "id": "agarbatti-cycle-three-in-one-250g",
    "sno": 6,
    "category": "agarbatti",
    "brand": "Cycle",
    "name": "Cycle Three in One 250g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "agarbatti/Cycle Three in One 250g-1.jpg",
      "agarbatti/Cycle Three in One 250g-2.jpg",
      "agarbatti/Cycle Three in One 250g-3.jpg",
      "agarbatti/Cycle Three in One 250g-4.jpg",
      "agarbatti/Cycle Three in One 250g-5.jpg",
      "agarbatti/Cycle Three in One 250g-6.jpg",
      "agarbatti/Cycle Three in One 250g-7.jpg",
      "agarbatti/Cycle Three in One 250g-8.jpg",
      "agarbatti/Cycle Three in One 250g-9.jpg"
    ],
    "highlights": [
      "Brand: Cycle",
      "Category: agarbatti",
      "Available Images: 9"
    ],
    "description": "Cycle Three in One 250g — Quality product available in agarbatti category."
  }
].map(normalizeProductItem);

// ==========================================
// CATEGORY: biscuit (Total Products: 55, S.No starts from 1)
// ==========================================
const BISCUIT_ITEMS = [
  {
    "id": "biscuit-britannia-bourbon-the-original-biscuit-90g",
    "sno": 1,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Bourbon The Original Biscuit 90g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Bourbon The Original Biscuit 90g-1.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit 90g-2.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit 90g-3.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit 90g-4.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit 90g-5.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 5"
    ],
    "description": "Britannia Bourbon The Original Biscuit 90g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-bourbon-the-original-biscuit90g",
    "sno": 2,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Bourbon The Original Biscuit90g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Bourbon The Original Biscuit90g-1.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit90g-2.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit90g-3.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit90g-4.jpg",
      "biscuit/Britannia Bourbon The Original Biscuit90g-5.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 5"
    ],
    "description": "Britannia Bourbon The Original Biscuit90g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-good-day-butter-cookies-34-5g",
    "sno": 3,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Good Day Butter Cookies 34.5g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Good Day Butter Cookies 34.5g-1.jpg",
      "biscuit/Britannia Good Day Butter Cookies 34.5g-2.jpg",
      "biscuit/Britannia Good Day Butter Cookies 34.5g-3.jpg",
      "biscuit/Britannia Good Day Butter Cookies 34.5g-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Britannia Good Day Butter Cookies 34.5g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-good-day-butter-cookies-60-1g",
    "sno": 4,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Good Day Butter Cookies 60.1g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Good Day Butter Cookies 60.1g-1.jpg",
      "biscuit/Britannia Good Day Butter Cookies 60.1g-2.jpg",
      "biscuit/Britannia Good Day Butter Cookies 60.1g-3.jpg",
      "biscuit/Britannia Good Day Butter Cookies 60.1g-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Britannia Good Day Butter Cookies 60.1g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-good-day-cashew-biscuit-34-5g",
    "sno": 5,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Good Day Cashew Biscuit 34.5g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Good Day Cashew Biscuit 34.5g-1.jpg",
      "biscuit/Britannia Good Day Cashew Biscuit 34.5g-2.jpg",
      "biscuit/Britannia Good Day Cashew Biscuit 34.5g-3.jpg",
      "biscuit/Britannia Good Day Cashew Biscuit 34.5g-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Britannia Good Day Cashew Biscuit 34.5g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-good-day-cashew-biscuit-60-1g",
    "sno": 6,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Good Day Cashew Biscuit 60.1g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Good Day Cashew Biscuit 60.1g-1.jpg",
      "biscuit/Britannia Good Day Cashew Biscuit 60.1g-2.jpg",
      "biscuit/Britannia Good Day Cashew Biscuit 60.1g-3.jpg",
      "biscuit/Britannia Good Day Cashew Biscuit 60.1g-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Britannia Good Day Cashew Biscuit 60.1g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-marie-gold-biscuits-32-9-g",
    "sno": 7,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Marie Gold Biscuits (32.9 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Marie Gold Biscuits (32.9 g)-1.jpg",
      "biscuit/Britannia Marie Gold Biscuits (32.9 g)-3.jpg",
      "biscuit/Britannia Marie Gold Biscuits (32.9 g)-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 3"
    ],
    "description": "Britannia Marie Gold Biscuits (32.9 g) — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-marie-gold-marie-biscuits-68-9g",
    "sno": 8,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Marie Gold Marie Biscuits 68.9g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Marie Gold Marie Biscuits 68.9g-1.jpg",
      "biscuit/Britannia Marie Gold Marie Biscuits 68.9g-2.jpg",
      "biscuit/Britannia Marie Gold Marie Biscuits 68.9g-3.jpg",
      "biscuit/Britannia Marie Gold Marie Biscuits 68.9g-4.jpg",
      "biscuit/Britannia Marie Gold Marie Biscuits 68.9g-5.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 5"
    ],
    "description": "Britannia Marie Gold Marie Biscuits 68.9g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-milk-bikis-plain-biscuit-190-5-g",
    "sno": 9,
    "category": "biscuit",
    "brand": "BRITANNIA",
    "name": "BRITANNIA Milk Bikis Plain Biscuit (190.5 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-1.jpg",
      "biscuit/BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-2.jpg",
      "biscuit/BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-3.jpg",
      "biscuit/BRITANNIA Milk Bikis Plain Biscuit (190.5 g)-4.jpg"
    ],
    "highlights": [
      "Brand: BRITANNIA",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "BRITANNIA Milk Bikis Plain Biscuit (190.5 g) — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-potazos-spicy-biscuit-71-5-g",
    "sno": 10,
    "category": "biscuit",
    "brand": "BRITANNIA",
    "name": "BRITANNIA Potazos Spicy Biscuit (71.5 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/BRITANNIA Potazos Spicy Biscuit (71.5 g)-1.jpg",
      "biscuit/BRITANNIA Potazos Spicy Biscuit (71.5 g)-2.jpg",
      "biscuit/BRITANNIA Potazos Spicy Biscuit (71.5 g)-3.jpg",
      "biscuit/BRITANNIA Potazos Spicy Biscuit (71.5 g)-4.jpg"
    ],
    "highlights": [
      "Brand: BRITANNIA",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "BRITANNIA Potazos Spicy Biscuit (71.5 g) — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-treat-jim-jam-sandwich-cr-mebiscuits-138-g",
    "sno": 11,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-1.jpg",
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-2.jpg",
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-3.jpg",
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 138 g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-britannia-treat-jim-jam-sandwich-cr-mebiscuits-57g",
    "sno": 12,
    "category": "biscuit",
    "brand": "Britannia",
    "name": "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-1.jpg",
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-2.jpg",
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-3.jpg",
      "biscuit/Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g-4.jpg"
    ],
    "highlights": [
      "Brand: Britannia",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Britannia Treat Jim Jam Sandwich CrèmeBiscuits 57g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-cadbury-dairy-milk-crispello-13g",
    "sno": 13,
    "category": "biscuit",
    "brand": "Cadbury",
    "name": "Cadbury Dairy Milk Crispello 13g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Cadbury Dairy Milk Crispello 13g-1.jpg",
      "biscuit/Cadbury Dairy Milk Crispello 13g-2.jpg",
      "biscuit/Cadbury Dairy Milk Crispello 13g-3.jpg",
      "biscuit/Cadbury Dairy Milk Crispello 13g-4.jpg",
      "biscuit/Cadbury Dairy Milk Crispello 13g-5.jpg"
    ],
    "highlights": [
      "Brand: Cadbury",
      "Category: biscuit",
      "Available Images: 5"
    ],
    "description": "Cadbury Dairy Milk Crispello 13g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-cadbury-dairy-milk-crispello-milk-chocolate-bar-35g",
    "sno": 14,
    "category": "biscuit",
    "brand": "Cadbury",
    "name": "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-1.jpg",
      "biscuit/Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-2.jpg",
      "biscuit/Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-3.jpg",
      "biscuit/Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-4.jpg",
      "biscuit/Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-5.jpg",
      "biscuit/Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g-6.jpg"
    ],
    "highlights": [
      "Brand: Cadbury",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Cadbury Dairy Milk Crispello Milk Chocolate Bar 35g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-cadbury-dairy-milk-fruit-nut-chocolate-bar-36-g",
    "sno": 15,
    "category": "biscuit",
    "brand": "Cadbury",
    "name": "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-1.jpg",
      "biscuit/Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-2.jpg",
      "biscuit/Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-3.jpg",
      "biscuit/Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-4.jpg",
      "biscuit/Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g-5.jpg"
    ],
    "highlights": [
      "Brand: Cadbury",
      "Category: biscuit",
      "Available Images: 5"
    ],
    "description": "Cadbury Dairy Milk Fruit & Nut Chocolate Bar 36 g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-cadbury-dairy-milk-silk-fruit-nut-small-milk-chocolate-bar-51g",
    "sno": 16,
    "category": "biscuit",
    "brand": "Cadbury",
    "name": "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-1.jpg",
      "biscuit/Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-2.jpg",
      "biscuit/Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-3.jpg",
      "biscuit/Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-4.jpg",
      "biscuit/Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g-5.jpg"
    ],
    "highlights": [
      "Brand: Cadbury",
      "Category: biscuit",
      "Available Images: 5"
    ],
    "description": "Cadbury Dairy Milk Silk Fruit & Nut Small Milk Chocolate Bar 51g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-cadbury-oreo-chocolatey-cream-sandwich-biscuit-41-75-g",
    "sno": 17,
    "category": "biscuit",
    "brand": "Cadbury",
    "name": "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-1.jpg",
      "biscuit/Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-2.jpg",
      "biscuit/Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-4.jpg",
      "biscuit/Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-5.jpg",
      "biscuit/Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-6.jpg",
      "biscuit/Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g)-7.jpg"
    ],
    "highlights": [
      "Brand: Cadbury",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Cadbury Oreo Chocolatey Cream Sandwich Biscuit (41.75 g) — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kitkat-4-finger-38-5g",
    "sno": 18,
    "category": "biscuit",
    "brand": "KitKat",
    "name": "KitKat 4 Finger 38.5g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/KitKat 4 Finger 38.5g-1.jpg",
      "biscuit/KitKat 4 Finger 38.5g-2.jpg",
      "biscuit/KitKat 4 Finger 38.5g-3.jpg",
      "biscuit/KitKat 4 Finger 38.5g-4.jpg"
    ],
    "highlights": [
      "Brand: KitKat",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "KitKat 4 Finger 38.5g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kitkat-chocolate-2-finger-12-1g",
    "sno": 19,
    "category": "biscuit",
    "brand": "KitKat",
    "name": "KitKat Chocolate 2 Finger  12.1g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/KitKat Chocolate 2 Finger  12.1g-1.jpg",
      "biscuit/KitKat Chocolate 2 Finger  12.1g-2.jpg",
      "biscuit/KitKat Chocolate 2 Finger  12.1g-3.jpg",
      "biscuit/KitKat Chocolate 2 Finger  12.1g-4.jpg"
    ],
    "highlights": [
      "Brand: KitKat",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "KitKat Chocolate 2 Finger  12.1g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-sunfeast-mom-s-magic-shines-crunchy-butter-cookies-with-sugar-glaze-126-g",
    "sno": 20,
    "category": "biscuit",
    "brand": "Sunfeast",
    "name": "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-1.jpg",
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-2.jpg",
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-3.jpg",
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-4.jpg",
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-5.jpg",
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-6.jpg",
      "biscuit/Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g-7.jpg"
    ],
    "highlights": [
      "Brand: Sunfeast",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Sunfeast Mom's Magic Shines, Crunchy Butter Cookies with Sugar Glaze, 126 g — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-sunfeast-nice-biscuit-weight-may-vary-wheat-coconut-142-gm",
    "sno": 21,
    "category": "biscuit",
    "brand": "Sunfeast",
    "name": "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-1.jpg",
      "biscuit/Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-2.jpg",
      "biscuit/Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-3.jpg",
      "biscuit/Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm-4.jpg"
    ],
    "highlights": [
      "Brand: Sunfeast",
      "Category: biscuit",
      "Available Images: 4"
    ],
    "description": "Sunfeast Nice Biscuit, (Weight May Vary), Wheat, Coconut, 142 Gm — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-chips",
    "sno": 22,
    "category": "biscuit",
    "brand": "chips",
    "name": "chips",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/chips"
    ],
    "highlights": [
      "Brand: chips",
      "Category: biscuit",
      "Available Images: 1"
    ],
    "description": "chips — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-cheese-nachos-with-free-dip-68g-page",
    "sno": 23,
    "category": "biscuit",
    "brand": "Bingo_Cheese_Nachos_with_Free_Dip_68g_page",
    "name": "Bingo_Cheese_Nachos_with_Free_Dip_68g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-1.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-2.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-3.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-4.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-5.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-6.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-7.jpg",
      "biscuit/Bingo_Cheese_Nachos_with_Free_Dip_68g_page-8.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Cheese_Nachos_with_Free_Dip_68g_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Bingo_Cheese_Nachos_with_Free_Dip_68g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-mad-angles-masala-madness-crisps-10-rupees-page",
    "sno": 24,
    "category": "biscuit",
    "brand": "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page",
    "name": "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-1.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-2.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-3.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-4.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-5.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Bingo_Mad_Angles_Masala_Madness_Crisps_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-mad-angles-masala-madness-crisps-5-rupees-page",
    "sno": 25,
    "category": "biscuit",
    "brand": "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page",
    "name": "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-1.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-2.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-3.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-4.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-5.jpg",
      "biscuit/Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Bingo_Mad_Angles_Masala_Madness_Crisps_5_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-mad-angles-tomato-madness-crisps-10-rupees-page",
    "sno": 26,
    "category": "biscuit",
    "brand": "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page",
    "name": "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-1.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-2.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-3.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-4.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-5.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Bingo_Mad_Angles_Tomato_Madness_Crisps_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-mad-angles-tomato-madness-crisps-5-rupees-page",
    "sno": 27,
    "category": "biscuit",
    "brand": "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page",
    "name": "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-1.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-2.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-3.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-4.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-5.jpg",
      "biscuit/Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Bingo_Mad_Angles_Tomato_Madness_Crisps_5_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-original-style-chilli-potato-chips-21g-page",
    "sno": 28,
    "category": "biscuit",
    "brand": "Bingo_Original_Style_Chilli_Potato_Chips_21g_page",
    "name": "Bingo_Original_Style_Chilli_Potato_Chips_21g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-1.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-2.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-3.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-4.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-5.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-6.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_21g_page-7.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Original_Style_Chilli_Potato_Chips_21g_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Bingo_Original_Style_Chilli_Potato_Chips_21g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-original-style-chilli-potato-chips-43g-page",
    "sno": 29,
    "category": "biscuit",
    "brand": "Bingo_Original_Style_Chilli_Potato_Chips_43g_page",
    "name": "Bingo_Original_Style_Chilli_Potato_Chips_43g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-1.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-2.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-3.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-4.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-5.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-6.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_43g_page-7.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Original_Style_Chilli_Potato_Chips_43g_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Bingo_Original_Style_Chilli_Potato_Chips_43g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-original-style-chilli-potato-chips-75g-page",
    "sno": 30,
    "category": "biscuit",
    "brand": "Bingo_Original_Style_Chilli_Potato_Chips_75g_page",
    "name": "Bingo_Original_Style_Chilli_Potato_Chips_75g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-1.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-2.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-3.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-4.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-5.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-6.jpg",
      "biscuit/Bingo_Original_Style_Chilli_Potato_Chips_75g_page-7.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Original_Style_Chilli_Potato_Chips_75g_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Bingo_Original_Style_Chilli_Potato_Chips_75g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-bingo-tedhe-medhe-masala-tadka-crisps-70g-page",
    "sno": 31,
    "category": "biscuit",
    "brand": "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page",
    "name": "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-1.jpg",
      "biscuit/Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-2.jpg",
      "biscuit/Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-3.jpg",
      "biscuit/Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-4.jpg",
      "biscuit/Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-5.jpg",
      "biscuit/Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page-6.jpg"
    ],
    "highlights": [
      "Brand: Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Bingo_Tedhe_Medhe_Masala_Tadka_Crisps_70g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kurkure-chilli-chatka-crisps-20-rupees-page",
    "sno": 32,
    "category": "biscuit",
    "brand": "Kurkure_Chilli_Chatka_Crisps_20_rupees_page",
    "name": "Kurkure_Chilli_Chatka_Crisps_20_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-1.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-2.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-3.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-4.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-5.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-6.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-7.jpg",
      "biscuit/Kurkure_Chilli_Chatka_Crisps_20_rupees_page-8.jpg"
    ],
    "highlights": [
      "Brand: Kurkure_Chilli_Chatka_Crisps_20_rupees_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Kurkure_Chilli_Chatka_Crisps_20_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kurkure-green-chutney-crisps-20-rupees-page",
    "sno": 33,
    "category": "biscuit",
    "brand": "Kurkure_Green_Chutney_Crisps_20_rupees_page",
    "name": "Kurkure_Green_Chutney_Crisps_20_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-1.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-2.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-3.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-4.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-5.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-6.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-7.jpg",
      "biscuit/Kurkure_Green_Chutney_Crisps_20_rupees_page-8.jpg"
    ],
    "highlights": [
      "Brand: Kurkure_Green_Chutney_Crisps_20_rupees_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Kurkure_Green_Chutney_Crisps_20_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kurkure-masala-munch-crisps-58g-page",
    "sno": 34,
    "category": "biscuit",
    "brand": "Kurkure_Masala_Munch_Crisps_58g_page",
    "name": "Kurkure_Masala_Munch_Crisps_58g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-1.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-2.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-3.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-4.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-5.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-6.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-7.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_58g_page-8.jpg"
    ],
    "highlights": [
      "Brand: Kurkure_Masala_Munch_Crisps_58g_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Kurkure_Masala_Munch_Crisps_58g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kurkure-masala-munch-crisps-75g-page",
    "sno": 35,
    "category": "biscuit",
    "brand": "Kurkure_Masala_Munch_Crisps_75g_page",
    "name": "Kurkure_Masala_Munch_Crisps_75g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-1.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-2.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-3.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-4.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-5.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-6.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-7.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_75g_page-8.jpg"
    ],
    "highlights": [
      "Brand: Kurkure_Masala_Munch_Crisps_75g_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Kurkure_Masala_Munch_Crisps_75g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-kurkure-masala-munch-crisps-84g-page",
    "sno": 36,
    "category": "biscuit",
    "brand": "Kurkure_Masala_Munch_Crisps_84g_page",
    "name": "Kurkure_Masala_Munch_Crisps_84g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-1.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-2.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-3.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-4.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-5.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-6.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-7.jpg",
      "biscuit/Kurkure_Masala_Munch_Crisps_84g_page-8.jpg"
    ],
    "highlights": [
      "Brand: Kurkure_Masala_Munch_Crisps_84g_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Kurkure_Masala_Munch_Crisps_84g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-american-style-cream-onion-potato-chips-10-rupees-page",
    "sno": 37,
    "category": "biscuit",
    "brand": "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page",
    "name": "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-1.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-2.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-3.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-4.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-5.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-6.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_American_Style_Cream_Onion_Potato_Chips_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-american-style-cream-onion-potato-chips-20-rupees-page",
    "sno": 38,
    "category": "biscuit",
    "brand": "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page",
    "name": "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-1.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-2.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-3.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-4.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-5.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-6.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_American_Style_Cream_Onion_Potato_Chips_20_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-american-style-cream-onion-potato-chips-5-rupees-page",
    "sno": 39,
    "category": "biscuit",
    "brand": "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page",
    "name": "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-1.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-2.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-3.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-4.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-5.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-6.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_American_Style_Cream_Onion_Potato_Chips_5_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-american-style-cream-onion-potato-chips-80g-page",
    "sno": 40,
    "category": "biscuit",
    "brand": "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page",
    "name": "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-1.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-2.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-3.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-4.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-5.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-6.jpg",
      "biscuit/Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_American_Style_Cream_Onion_Potato_Chips_80g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-chile-limon-flavour-potato-chips-10-rupees-page",
    "sno": 41,
    "category": "biscuit",
    "brand": "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page",
    "name": "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-1.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-2.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-3.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-4.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-5.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-6.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_Chile_Limon_Flavour_Potato_Chips_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-chile-limon-flavour-potato-chips-20-rupees-page",
    "sno": 42,
    "category": "biscuit",
    "brand": "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page",
    "name": "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-1.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-2.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-3.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-4.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-5.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-6.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_Chile_Limon_Flavour_Potato_Chips_20_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-chile-limon-flavour-potato-chips-5-rupees-page",
    "sno": 43,
    "category": "biscuit",
    "brand": "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page",
    "name": "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-1.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-2.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-3.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-4.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-5.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-6.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_Chile_Limon_Flavour_Potato_Chips_5_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-chile-limon-flavour-potato-chips-80g-page",
    "sno": 44,
    "category": "biscuit",
    "brand": "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page",
    "name": "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-1.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-2.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-3.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-4.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-5.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-6.jpg",
      "biscuit/Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page-7.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page",
      "Category: biscuit",
      "Available Images: 7"
    ],
    "description": "Lay_s_Chile_Limon_Flavour_Potato_Chips_80g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-classic-salted-potato-chips-10-rupees-page",
    "sno": 45,
    "category": "biscuit",
    "brand": "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page",
    "name": "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-1.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-2.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-3.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-4.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-5.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_10_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Classic_Salted_Potato_Chips_10_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_Classic_Salted_Potato_Chips_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-classic-salted-potato-chips-20-rupees-page",
    "sno": 46,
    "category": "biscuit",
    "brand": "Lay_s_Classic_Salted_Potato_Chips_20_rupees_page",
    "name": "Lay_s_Classic_Salted_Potato_Chips_20_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_20_rupees_page-1.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_20_rupees_page-2.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_20_rupees_page-3.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_20_rupees_page-4.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_20_rupees_page-5.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_20_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Classic_Salted_Potato_Chips_20_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_Classic_Salted_Potato_Chips_20_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-classic-salted-potato-chips-5-rupees-page",
    "sno": 47,
    "category": "biscuit",
    "brand": "Lay_s_Classic_Salted_Potato_Chips_5_rupees_page",
    "name": "Lay_s_Classic_Salted_Potato_Chips_5_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_5_rupees_page-1.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_5_rupees_page-2.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_5_rupees_page-3.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_5_rupees_page-4.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_5_rupees_page-5.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_5_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Classic_Salted_Potato_Chips_5_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_Classic_Salted_Potato_Chips_5_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-classic-salted-potato-chips-80g-page",
    "sno": 48,
    "category": "biscuit",
    "brand": "Lay_s_Classic_Salted_Potato_Chips_80g_page",
    "name": "Lay_s_Classic_Salted_Potato_Chips_80g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_80g_page-1.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_80g_page-2.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_80g_page-3.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_80g_page-4.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_80g_page-5.jpg",
      "biscuit/Lay_s_Classic_Salted_Potato_Chips_80g_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_Classic_Salted_Potato_Chips_80g_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_Classic_Salted_Potato_Chips_80g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-india-s-magic-masala-potato-chips-10-rupees-page",
    "sno": 49,
    "category": "biscuit",
    "brand": "Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page",
    "name": "Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-1.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-2.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-3.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-4.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-5.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-6.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-7.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page-8.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Lay_s_India_s_Magic_Masala_Potato_Chips_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-india-s-magic-masala-potato-chips-20-rupees-page",
    "sno": 50,
    "category": "biscuit",
    "brand": "Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page",
    "name": "Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-1.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-2.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-3.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-4.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-5.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-6.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-7.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page-8.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Lay_s_India_s_Magic_Masala_Potato_Chips_20_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-india-s-magic-masala-potato-chips-5-rupees-page",
    "sno": 51,
    "category": "biscuit",
    "brand": "Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page",
    "name": "Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-1.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-2.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-3.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-4.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-5.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-6.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-7.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page-8.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Lay_s_India_s_Magic_Masala_Potato_Chips_5_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-india-s-magic-masala-potato-chips-80g-page",
    "sno": 52,
    "category": "biscuit",
    "brand": "Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page",
    "name": "Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-1.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-2.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-3.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-4.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-5.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-6.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-7.jpg",
      "biscuit/Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page-8.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page",
      "Category: biscuit",
      "Available Images: 8"
    ],
    "description": "Lay_s_India_s_Magic_Masala_Potato_Chips_80g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-west-indies-hot-n-sweet-chilli-flavourpotato-chips-58-g-page",
    "sno": 53,
    "category": "biscuit",
    "brand": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page",
    "name": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page-1.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page-2.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page-3.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page-4.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page-5.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_FlavourPotato_Chips_58_g_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-west-indies-hot-n-sweet-chilli-flavour-potato-chips-10-rupees-page",
    "sno": 54,
    "category": "biscuit",
    "brand": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page",
    "name": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page-1.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page-2.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page-3.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page-4.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page-5.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_10_rupees_page — Quality product available in biscuit category."
  },
  {
    "id": "biscuit-lay-s-west-indies-hot-n-sweet-chilli-flavour-potato-chips-80g-page",
    "sno": 55,
    "category": "biscuit",
    "brand": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page",
    "name": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page-1.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page-2.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page-3.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page-4.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page-5.jpg",
      "biscuit/Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page-6.jpg"
    ],
    "highlights": [
      "Brand: Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page",
      "Category: biscuit",
      "Available Images: 6"
    ],
    "description": "Lay_s_West_Indies_Hot_n_Sweet_Chilli_Flavour_Potato_Chips_80g_page — Quality product available in biscuit category."
  }
].map(normalizeProductItem);

// ==========================================
// CATEGORY: cooldrinks (Total Products: 34, S.No starts from 1)
// ==========================================
const COOLDRINKS_ITEMS = [
  {
    "id": "cooldrinks-appy-fizz-sparkling-drink-apple-flavoured-175ml-page",
    "sno": 1,
    "category": "cooldrinks",
    "brand": "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page",
    "name": "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-1.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-2.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-3.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page-4.jpg"
    ],
    "highlights": [
      "Brand: Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page",
      "Category: cooldrinks",
      "Available Images: 4"
    ],
    "description": "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_175ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-appy-fizz-sparkling-drink-apple-flavoured-250ml-page",
    "sno": 2,
    "category": "cooldrinks",
    "brand": "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page",
    "name": "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-1.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-2.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-3.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-4.jpg",
      "cooldrinks/Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page-5.jpg"
    ],
    "highlights": [
      "Brand: Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page",
      "Category: cooldrinks",
      "Available Images: 5"
    ],
    "description": "Appy_Fizz_Sparkling_Drink_Apple_Flavoured_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-bindu-fizz-jeera-carbonated-masala-soda-300ml-page",
    "sno": 3,
    "category": "cooldrinks",
    "brand": "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page",
    "name": "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-1.jpg",
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-2.jpg",
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-3.jpg",
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-4.jpg",
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-5.jpg",
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-6.jpg",
      "cooldrinks/Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page-7.jpg"
    ],
    "highlights": [
      "Brand: Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page",
      "Category: cooldrinks",
      "Available Images: 7"
    ],
    "description": "Bindu_Fizz_Jeera_Carbonated_Masala_Soda_300ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-campa-cola-soft-drink-250ml-page",
    "sno": 4,
    "category": "cooldrinks",
    "brand": "campa_cola_soft_drink_250ml_page",
    "name": "campa_cola_soft_drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/campa_cola_soft_drink_250ml_page-1.jpg",
      "cooldrinks/campa_cola_soft_drink_250ml_page-2.jpg",
      "cooldrinks/campa_cola_soft_drink_250ml_page-3.jpg"
    ],
    "highlights": [
      "Brand: campa_cola_soft_drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 3"
    ],
    "description": "campa_cola_soft_drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-campa-lime-soft-drink-250ml-page",
    "sno": 5,
    "category": "cooldrinks",
    "brand": "campa_lime_soft_drink_250ml_page",
    "name": "campa_lime_soft_drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/campa_lime_soft_drink_250ml_page-1.jpg",
      "cooldrinks/campa_lime_soft_drink_250ml_page-2.jpg",
      "cooldrinks/campa_lime_soft_drink_250ml_page-3.jpg"
    ],
    "highlights": [
      "Brand: campa_lime_soft_drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 3"
    ],
    "description": "campa_lime_soft_drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-campa-orange-soft-drink-250ml-page",
    "sno": 6,
    "category": "cooldrinks",
    "brand": "campa_orange_soft_drink_250ml_page",
    "name": "campa_orange_soft_drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/campa_orange_soft_drink_250ml_page-1.jpg",
      "cooldrinks/campa_orange_soft_drink_250ml_page-2.jpg",
      "cooldrinks/campa_orange_soft_drink_250ml_page-3.jpg"
    ],
    "highlights": [
      "Brand: campa_orange_soft_drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 3"
    ],
    "description": "campa_orange_soft_drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-coca-cola-soft-drink-250ml-page",
    "sno": 7,
    "category": "cooldrinks",
    "brand": "Coca_Cola_Soft_Drink_250ml_page",
    "name": "Coca_Cola_Soft_Drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Coca_Cola_Soft_Drink_250ml_page-1.jpg",
      "cooldrinks/Coca_Cola_Soft_Drink_250ml_page-2.jpg",
      "cooldrinks/Coca_Cola_Soft_Drink_250ml_page-3.jpg",
      "cooldrinks/Coca_Cola_Soft_Drink_250ml_page-4.jpg",
      "cooldrinks/Coca_Cola_Soft_Drink_250ml_page-5.jpg",
      "cooldrinks/Coca_Cola_Soft_Drink_250ml_page-6.jpg"
    ],
    "highlights": [
      "Brand: Coca_Cola_Soft_Drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Coca_Cola_Soft_Drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-fanta-orange-soft-drink-250ml-page",
    "sno": 8,
    "category": "cooldrinks",
    "brand": "Fanta_Orange_Soft_Drink_250ml_page",
    "name": "Fanta_Orange_Soft_Drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Fanta_Orange_Soft_Drink_250ml_page-1.jpg",
      "cooldrinks/Fanta_Orange_Soft_Drink_250ml_page-2.jpg",
      "cooldrinks/Fanta_Orange_Soft_Drink_250ml_page-3.jpg",
      "cooldrinks/Fanta_Orange_Soft_Drink_250ml_page-4.jpg",
      "cooldrinks/Fanta_Orange_Soft_Drink_250ml_page-5.jpg",
      "cooldrinks/Fanta_Orange_Soft_Drink_250ml_page-6.jpg"
    ],
    "highlights": [
      "Brand: Fanta_Orange_Soft_Drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Fanta_Orange_Soft_Drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-frooti-mango-drink-10-rupees-page",
    "sno": 9,
    "category": "cooldrinks",
    "brand": "Frooti_Mango_Drink_10_rupees_page",
    "name": "Frooti_Mango_Drink_10_rupees_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Frooti_Mango_Drink_10_rupees_page-1.jpg",
      "cooldrinks/Frooti_Mango_Drink_10_rupees_page-2.jpg",
      "cooldrinks/Frooti_Mango_Drink_10_rupees_page-3.jpg"
    ],
    "highlights": [
      "Brand: Frooti_Mango_Drink_10_rupees_page",
      "Category: cooldrinks",
      "Available Images: 3"
    ],
    "description": "Frooti_Mango_Drink_10_rupees_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-frooti-mango-drink-160ml-page",
    "sno": 10,
    "category": "cooldrinks",
    "brand": "Frooti_Mango_Drink_160ml_page",
    "name": "Frooti_Mango_Drink_160ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Frooti_Mango_Drink_160ml_page-1.jpg",
      "cooldrinks/Frooti_Mango_Drink_160ml_page-2.jpg",
      "cooldrinks/Frooti_Mango_Drink_160ml_page-3.jpg"
    ],
    "highlights": [
      "Brand: Frooti_Mango_Drink_160ml_page",
      "Category: cooldrinks",
      "Available Images: 3"
    ],
    "description": "Frooti_Mango_Drink_160ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-frooti-mango-drink-2-ltr-page",
    "sno": 11,
    "category": "cooldrinks",
    "brand": "Frooti_Mango_Drink_2_Ltr_page",
    "name": "Frooti_Mango_Drink_2_Ltr_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Frooti_Mango_Drink_2_Ltr_page-1.jpg",
      "cooldrinks/Frooti_Mango_Drink_2_Ltr_page-2.jpg",
      "cooldrinks/Frooti_Mango_Drink_2_Ltr_page-3.jpg",
      "cooldrinks/Frooti_Mango_Drink_2_Ltr_page-4.jpg",
      "cooldrinks/Frooti_Mango_Drink_2_Ltr_page-5.jpg"
    ],
    "highlights": [
      "Brand: Frooti_Mango_Drink_2_Ltr_page",
      "Category: cooldrinks",
      "Available Images: 5"
    ],
    "description": "Frooti_Mango_Drink_2_Ltr_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-kinley-strong-soda-water-750-ml-page",
    "sno": 12,
    "category": "cooldrinks",
    "brand": "Kinley_Strong_Soda_Water_750_ml_page",
    "name": "Kinley_Strong_Soda_Water_750_ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Kinley_Strong_Soda_Water_750_ml_page-1.jpg",
      "cooldrinks/Kinley_Strong_Soda_Water_750_ml_page-2.jpg",
      "cooldrinks/Kinley_Strong_Soda_Water_750_ml_page-3.jpg",
      "cooldrinks/Kinley_Strong_Soda_Water_750_ml_page-4.jpg"
    ],
    "highlights": [
      "Brand: Kinley_Strong_Soda_Water_750_ml_page",
      "Category: cooldrinks",
      "Available Images: 4"
    ],
    "description": "Kinley_Strong_Soda_Water_750_ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-limca-lemon-n-lime-soft-drink-1-litre-page",
    "sno": 13,
    "category": "cooldrinks",
    "brand": "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page",
    "name": "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-1.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-2.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-3.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-4.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-5.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_1_litre_page-6.jpg"
    ],
    "highlights": [
      "Brand: Limca_Lemon_N_Lime_Soft_Drink_1_litre_page",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Limca_Lemon_N_Lime_Soft_Drink_1_litre_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-limca-lemon-n-lime-soft-drink-250ml-page",
    "sno": 14,
    "category": "cooldrinks",
    "brand": "Limca_Lemon_N_Lime_Soft_Drink_250ml_page",
    "name": "Limca_Lemon_N_Lime_Soft_Drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_250ml_page-1.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_250ml_page-2.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_250ml_page-3.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_250ml_page-4.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_250ml_page-5.jpg",
      "cooldrinks/Limca_Lemon_N_Lime_Soft_Drink_250ml_page-6.jpg"
    ],
    "highlights": [
      "Brand: Limca_Lemon_N_Lime_Soft_Drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Limca_Lemon_N_Lime_Soft_Drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-maaza-mango-drink1-75-itr-page",
    "sno": 15,
    "category": "cooldrinks",
    "brand": "Maaza_Mango_Drink1_75_Itr_page",
    "name": "Maaza_Mango_Drink1_75_Itr_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-1.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-2.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-3.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-4.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-5.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-6.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-7.jpg",
      "cooldrinks/Maaza_Mango_Drink1_75_Itr_page-8.jpg"
    ],
    "highlights": [
      "Brand: Maaza_Mango_Drink1_75_Itr_page",
      "Category: cooldrinks",
      "Available Images: 8"
    ],
    "description": "Maaza_Mango_Drink1_75_Itr_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-maaza-mango-drink-150ml-page",
    "sno": 16,
    "category": "cooldrinks",
    "brand": "Maaza_Mango_Drink_150ml_page",
    "name": "Maaza_Mango_Drink_150ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Maaza_Mango_Drink_150ml_page-1.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-2.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-3.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-4.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-5.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-6.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-7.jpg",
      "cooldrinks/Maaza_Mango_Drink_150ml_page-8.jpg"
    ],
    "highlights": [
      "Brand: Maaza_Mango_Drink_150ml_page",
      "Category: cooldrinks",
      "Available Images: 8"
    ],
    "description": "Maaza_Mango_Drink_150ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-maaza-mango-drink-250ml-page",
    "sno": 17,
    "category": "cooldrinks",
    "brand": "Maaza_Mango_Drink_250ml_page",
    "name": "Maaza_Mango_Drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Maaza_Mango_Drink_250ml_page-1.jpg",
      "cooldrinks/Maaza_Mango_Drink_250ml_page-2.jpg",
      "cooldrinks/Maaza_Mango_Drink_250ml_page-3.jpg",
      "cooldrinks/Maaza_Mango_Drink_250ml_page-4.jpg",
      "cooldrinks/Maaza_Mango_Drink_250ml_page-5.jpg",
      "cooldrinks/Maaza_Mango_Drink_250ml_page-6.jpg"
    ],
    "highlights": [
      "Brand: Maaza_Mango_Drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Maaza_Mango_Drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-maaza-mango-drink-600-ml-page",
    "sno": 18,
    "category": "cooldrinks",
    "brand": "Maaza_Mango_Drink_600_ml_page",
    "name": "Maaza_Mango_Drink_600_ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-1.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-2.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-3.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-4.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-5.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-6.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-7.jpg",
      "cooldrinks/Maaza_Mango_Drink_600_ml_page-8.jpg"
    ],
    "highlights": [
      "Brand: Maaza_Mango_Drink_600_ml_page",
      "Category: cooldrinks",
      "Available Images: 8"
    ],
    "description": "Maaza_Mango_Drink_600_ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-minute-maid-pulpy-orange-250ml-page",
    "sno": 19,
    "category": "cooldrinks",
    "brand": "Minute_Maid_Pulpy_Orange_250ml_page",
    "name": "Minute_Maid_Pulpy_Orange_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Minute_Maid_Pulpy_Orange_250ml_page-1.jpg",
      "cooldrinks/Minute_Maid_Pulpy_Orange_250ml_page-2.jpg",
      "cooldrinks/Minute_Maid_Pulpy_Orange_250ml_page-3.jpg",
      "cooldrinks/Minute_Maid_Pulpy_Orange_250ml_page-4.jpg"
    ],
    "highlights": [
      "Brand: Minute_Maid_Pulpy_Orange_250ml_page",
      "Category: cooldrinks",
      "Available Images: 4"
    ],
    "description": "Minute_Maid_Pulpy_Orange_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-monster-drink-350ml-page",
    "sno": 20,
    "category": "cooldrinks",
    "brand": "Monster_Drink_350ml_page",
    "name": "Monster_Drink_350ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Monster_Drink_350ml_page-1.jpg",
      "cooldrinks/Monster_Drink_350ml_page-2.jpg",
      "cooldrinks/Monster_Drink_350ml_page-3.jpg",
      "cooldrinks/Monster_Drink_350ml_page-4.jpg",
      "cooldrinks/Monster_Drink_350ml_page-5.jpg",
      "cooldrinks/Monster_Drink_350ml_page-6.jpg",
      "cooldrinks/Monster_Drink_350ml_page-7.jpg"
    ],
    "highlights": [
      "Brand: Monster_Drink_350ml_page",
      "Category: cooldrinks",
      "Available Images: 7"
    ],
    "description": "Monster_Drink_350ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-red-bull-drink-250-ml-page",
    "sno": 21,
    "category": "cooldrinks",
    "brand": "Red_Bull_Drink_250_ml_page",
    "name": "Red_Bull_Drink_250_ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Red_Bull_Drink_250_ml_page-1.jpg",
      "cooldrinks/Red_Bull_Drink_250_ml_page-2.jpg",
      "cooldrinks/Red_Bull_Drink_250_ml_page-3.jpg",
      "cooldrinks/Red_Bull_Drink_250_ml_page-4.jpg",
      "cooldrinks/Red_Bull_Drink_250_ml_page-5.jpg",
      "cooldrinks/Red_Bull_Drink_250_ml_page-6.jpg",
      "cooldrinks/Red_Bull_Drink_250_ml_page-7.jpg"
    ],
    "highlights": [
      "Brand: Red_Bull_Drink_250_ml_page",
      "Category: cooldrinks",
      "Available Images: 7"
    ],
    "description": "Red_Bull_Drink_250_ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-smoodh-chocolate-150-ml",
    "sno": 22,
    "category": "cooldrinks",
    "brand": "Smoodh",
    "name": "Smoodh Chocolate (150 ml)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Smoodh Chocolate (150 ml)-1.jpg",
      "cooldrinks/Smoodh Chocolate (150 ml)-2.jpg",
      "cooldrinks/Smoodh Chocolate (150 ml)-3.jpg",
      "cooldrinks/Smoodh Chocolate (150 ml)-4.jpg",
      "cooldrinks/Smoodh Chocolate (150 ml)-5.jpg",
      "cooldrinks/Smoodh Chocolate (150 ml)-6.jpg"
    ],
    "highlights": [
      "Brand: Smoodh",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Smoodh Chocolate (150 ml) — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-smoodh-chocolate-flavoured-milk-80-ml",
    "sno": 23,
    "category": "cooldrinks",
    "brand": "Smoodh",
    "name": "Smoodh Chocolate Flavoured Milk (80 ml)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Smoodh Chocolate Flavoured Milk (80 ml)-1.jpg",
      "cooldrinks/Smoodh Chocolate Flavoured Milk (80 ml)-2.jpg"
    ],
    "highlights": [
      "Brand: Smoodh",
      "Category: cooldrinks",
      "Available Images: 2"
    ],
    "description": "Smoodh Chocolate Flavoured Milk (80 ml) — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-smoodh-chocolate-hazelnut-150-ml",
    "sno": 24,
    "category": "cooldrinks",
    "brand": "Smoodh",
    "name": "Smoodh Chocolate Hazelnut (150 ml)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Smoodh Chocolate Hazelnut (150 ml)-1.jpg",
      "cooldrinks/Smoodh Chocolate Hazelnut (150 ml)-2.jpg",
      "cooldrinks/Smoodh Chocolate Hazelnut (150 ml)-3.jpg",
      "cooldrinks/Smoodh Chocolate Hazelnut (150 ml)-4.jpg",
      "cooldrinks/Smoodh Chocolate Hazelnut (150 ml)-5.jpg",
      "cooldrinks/Smoodh Chocolate Hazelnut (150 ml)-6.jpg"
    ],
    "highlights": [
      "Brand: Smoodh",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Smoodh Chocolate Hazelnut (150 ml) — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-smoodh-kesar-badam-flavored-milk-150-ml",
    "sno": 25,
    "category": "cooldrinks",
    "brand": "Smoodh",
    "name": "Smoodh Kesar Badam Flavored Milk (150 ml)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Smoodh Kesar Badam Flavored Milk (150 ml)-1.jpg",
      "cooldrinks/Smoodh Kesar Badam Flavored Milk (150 ml)-2.jpg",
      "cooldrinks/Smoodh Kesar Badam Flavored Milk (150 ml)-3.jpg",
      "cooldrinks/Smoodh Kesar Badam Flavored Milk (150 ml)-4.jpg"
    ],
    "highlights": [
      "Brand: Smoodh",
      "Category: cooldrinks",
      "Available Images: 4"
    ],
    "description": "Smoodh Kesar Badam Flavored Milk (150 ml) — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-sprite-lime-soft-drink-1litre-page",
    "sno": 26,
    "category": "cooldrinks",
    "brand": "Sprite_Lime_Soft_Drink_1litre_page",
    "name": "Sprite_Lime_Soft_Drink_1litre_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Sprite_Lime_Soft_Drink_1litre_page-1.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_1litre_page-2.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_1litre_page-3.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_1litre_page-4.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_1litre_page-5.jpg"
    ],
    "highlights": [
      "Brand: Sprite_Lime_Soft_Drink_1litre_page",
      "Category: cooldrinks",
      "Available Images: 5"
    ],
    "description": "Sprite_Lime_Soft_Drink_1litre_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-sprite-lime-soft-drink-250ml-page",
    "sno": 27,
    "category": "cooldrinks",
    "brand": "Sprite_Lime_Soft_Drink_250ml_page",
    "name": "Sprite_Lime_Soft_Drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Sprite_Lime_Soft_Drink_250ml_page-1.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_250ml_page-2.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_250ml_page-3.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_250ml_page-4.jpg"
    ],
    "highlights": [
      "Brand: Sprite_Lime_Soft_Drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 4"
    ],
    "description": "Sprite_Lime_Soft_Drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-sprite-lime-soft-drink-2-25-litre-page",
    "sno": 28,
    "category": "cooldrinks",
    "brand": "Sprite_Lime_Soft_Drink_2_25_litre_page",
    "name": "Sprite_Lime_Soft_Drink_2_25_litre_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Sprite_Lime_Soft_Drink_2_25_litre_page-1.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_2_25_litre_page-2.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_2_25_litre_page-3.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_2_25_litre_page-4.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_2_25_litre_page-5.jpg"
    ],
    "highlights": [
      "Brand: Sprite_Lime_Soft_Drink_2_25_litre_page",
      "Category: cooldrinks",
      "Available Images: 5"
    ],
    "description": "Sprite_Lime_Soft_Drink_2_25_litre_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-sprite-lime-soft-drink-750ml-page",
    "sno": 29,
    "category": "cooldrinks",
    "brand": "Sprite_Lime_Soft_Drink_750ml_page",
    "name": "Sprite_Lime_Soft_Drink_750ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-1.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-2.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-3.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-4.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-5.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-6.jpg",
      "cooldrinks/Sprite_Lime_Soft_Drink_750ml_page-7.jpg"
    ],
    "highlights": [
      "Brand: Sprite_Lime_Soft_Drink_750ml_page",
      "Category: cooldrinks",
      "Available Images: 7"
    ],
    "description": "Sprite_Lime_Soft_Drink_750ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-sting-drink-250-ml-page",
    "sno": 30,
    "category": "cooldrinks",
    "brand": "Sting_Drink_250_ml_page",
    "name": "Sting_Drink_250_ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Sting_Drink_250_ml_page-1.jpg",
      "cooldrinks/Sting_Drink_250_ml_page-2.jpg",
      "cooldrinks/Sting_Drink_250_ml_page-3.jpg",
      "cooldrinks/Sting_Drink_250_ml_page-4.jpg",
      "cooldrinks/Sting_Drink_250_ml_page-5.jpg"
    ],
    "highlights": [
      "Brand: Sting_Drink_250_ml_page",
      "Category: cooldrinks",
      "Available Images: 5"
    ],
    "description": "Sting_Drink_250_ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-thums-up-cola-soft-drink-1litre-page",
    "sno": 31,
    "category": "cooldrinks",
    "brand": "Thums_Up_Cola_Soft_Drink_1litre_page",
    "name": "Thums_Up_Cola_Soft_Drink_1litre_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Thums_Up_Cola_Soft_Drink_1litre_page-1.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_1litre_page-2.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_1litre_page-3.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_1litre_page-4.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_1litre_page-5.jpg"
    ],
    "highlights": [
      "Brand: Thums_Up_Cola_Soft_Drink_1litre_page",
      "Category: cooldrinks",
      "Available Images: 5"
    ],
    "description": "Thums_Up_Cola_Soft_Drink_1litre_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-thums-up-cola-soft-drink-250ml-page",
    "sno": 32,
    "category": "cooldrinks",
    "brand": "Thums_Up_Cola_Soft_Drink_250ml_page",
    "name": "Thums_Up_Cola_Soft_Drink_250ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-1.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-2.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-3.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-4.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-5.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-6.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_250ml_page-7.jpg"
    ],
    "highlights": [
      "Brand: Thums_Up_Cola_Soft_Drink_250ml_page",
      "Category: cooldrinks",
      "Available Images: 7"
    ],
    "description": "Thums_Up_Cola_Soft_Drink_250ml_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-thums-up-cola-soft-drink-2-25litre-page",
    "sno": 33,
    "category": "cooldrinks",
    "brand": "Thums_Up_Cola_Soft_Drink_2_25litre_page",
    "name": "Thums_Up_Cola_Soft_Drink_2_25litre_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Thums_Up_Cola_Soft_Drink_2_25litre_page-1.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_2_25litre_page-2.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_2_25litre_page-3.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_2_25litre_page-4.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_2_25litre_page-5.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_2_25litre_page-6.jpg"
    ],
    "highlights": [
      "Brand: Thums_Up_Cola_Soft_Drink_2_25litre_page",
      "Category: cooldrinks",
      "Available Images: 6"
    ],
    "description": "Thums_Up_Cola_Soft_Drink_2_25litre_page — Quality product available in cooldrinks category."
  },
  {
    "id": "cooldrinks-thums-up-cola-soft-drink-750ml-page",
    "sno": 34,
    "category": "cooldrinks",
    "brand": "Thums_Up_Cola_Soft_Drink_750ml_page",
    "name": "Thums_Up_Cola_Soft_Drink_750ml_page",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-1.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-2.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-3.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-4.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-5.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-6.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-7.jpg",
      "cooldrinks/Thums_Up_Cola_Soft_Drink_750ml_page-8.jpg"
    ],
    "highlights": [
      "Brand: Thums_Up_Cola_Soft_Drink_750ml_page",
      "Category: cooldrinks",
      "Available Images: 8"
    ],
    "description": "Thums_Up_Cola_Soft_Drink_750ml_page — Quality product available in cooldrinks category."
  }
].map(normalizeProductItem);

// ==========================================
// CATEGORY: detergent (Total Products: 22, S.No starts from 1)
// ==========================================
const DETERGENT_ITEMS = [
  {
    "id": "detergent-ariel-perfect-wash-detergent-powder-10-rupees",
    "sno": 1,
    "category": "detergent",
    "brand": "Ariel",
    "name": "Ariel Perfect Wash Detergent Powder 10 rupees",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Ariel Perfect Wash Detergent Powder 10 rupees-1.jpg"
    ],
    "highlights": [
      "Brand: Ariel",
      "Category: detergent",
      "Available Images: 1"
    ],
    "description": "Ariel Perfect Wash Detergent Powder 10 rupees — Quality product available in detergent category."
  },
  {
    "id": "detergent-ariel-perfect-wash-detergent-powder-1kg",
    "sno": 2,
    "category": "detergent",
    "brand": "Ariel",
    "name": "Ariel Perfect Wash Detergent Powder 1kg",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-01.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-02.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-03.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-04.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-05.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-06.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-07.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-08.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-09.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-10.jpg",
      "detergent/Ariel Perfect Wash Detergent Powder 1kg-11.jpg"
    ],
    "highlights": [
      "Brand: Ariel",
      "Category: detergent",
      "Available Images: 11"
    ],
    "description": "Ariel Perfect Wash Detergent Powder 1kg — Quality product available in detergent category."
  },
  {
    "id": "detergent-ariel-power-gel-top-load-liquid-detergent-900-g",
    "sno": 3,
    "category": "detergent",
    "brand": "Ariel",
    "name": "Ariel Power Gel Top Load Liquid Detergent 900 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-1.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-2.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-3.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-4.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-5.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-6.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-7.jpg",
      "detergent/Ariel Power Gel Top Load Liquid Detergent 900 g-8.jpg"
    ],
    "highlights": [
      "Brand: Ariel",
      "Category: detergent",
      "Available Images: 8"
    ],
    "description": "Ariel Power Gel Top Load Liquid Detergent 900 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-closeup-everfresh-gel-toothpaste-red-hot-150-g",
    "sno": 4,
    "category": "detergent",
    "brand": "Closeup",
    "name": "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g-1.jpg"
    ],
    "highlights": [
      "Brand: Closeup",
      "Category: detergent",
      "Available Images: 1"
    ],
    "description": "Closeup Everfresh+ Gel Toothpaste (Red Hot) 150 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-comfort-after-wash-fabric-conditioner-lily-fresh-210-ml",
    "sno": 5,
    "category": "detergent",
    "brand": "Comfort",
    "name": "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-1.jpg",
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-2.jpg",
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-3.jpg",
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-4.jpg",
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-5.jpg",
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-6.jpg",
      "detergent/Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml-7.jpg"
    ],
    "highlights": [
      "Brand: Comfort",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Comfort After Wash Fabric Conditioner (Lily Fresh) 210 ml — Quality product available in detergent category."
  },
  {
    "id": "detergent-comfort-after-wash-fabric-conditioner-morning-fresh-210-ml",
    "sno": 6,
    "category": "detergent",
    "brand": "Comfort",
    "name": "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-1.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-2.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-3.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-4.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-5.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-6.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-7.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml-8.jpg"
    ],
    "highlights": [
      "Brand: Comfort",
      "Category: detergent",
      "Available Images: 8"
    ],
    "description": "Comfort After Wash Fabric Conditioner - Morning Fresh 210 ml — Quality product available in detergent category."
  },
  {
    "id": "detergent-comfort-after-wash-fabric-conditioner-morning-fresh-430-ml",
    "sno": 7,
    "category": "detergent",
    "brand": "Comfort",
    "name": "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-1.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-2.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-3.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-4.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-5.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-6.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-7.jpg",
      "detergent/Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml-8.jpg"
    ],
    "highlights": [
      "Brand: Comfort",
      "Category: detergent",
      "Available Images: 8"
    ],
    "description": "Comfort After Wash Fabric Conditioner - Morning Fresh 430 ml — Quality product available in detergent category."
  },
  {
    "id": "detergent-godrej-fab-top-load-liquid-detergent-refill-pouch-800g",
    "sno": 8,
    "category": "detergent",
    "brand": "Godrej",
    "name": "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-1.jpg",
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-2.jpg",
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-3.jpg",
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-4.jpg",
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-5.jpg",
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-6.jpg",
      "detergent/Godrej Fab Top Load Liquid Detergent Refill Pouch 800g-7.jpg"
    ],
    "highlights": [
      "Brand: Godrej",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Godrej Fab Top Load Liquid Detergent Refill Pouch 800g — Quality product available in detergent category."
  },
  {
    "id": "detergent-rin-matic-top-load-liquid-detergent-850-g",
    "sno": 9,
    "category": "detergent",
    "brand": "Rin",
    "name": "Rin Matic Top Load Liquid Detergent 850 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-1.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-2.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-3.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-4.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-5.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-6.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-7.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-8.jpg",
      "detergent/Rin Matic Top Load Liquid Detergent 850 g-9.jpg"
    ],
    "highlights": [
      "Brand: Rin",
      "Category: detergent",
      "Available Images: 9"
    ],
    "description": "Rin Matic Top Load Liquid Detergent 850 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-easy-wash-detergent-powder-1kg",
    "sno": 10,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Easy Wash Detergent Powder 1kg",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Easy Wash Detergent Powder 1kg-1.jpg",
      "detergent/Surf Excel Easy Wash Detergent Powder 1kg-2.jpg",
      "detergent/Surf Excel Easy Wash Detergent Powder 1kg-3.jpg",
      "detergent/Surf Excel Easy Wash Detergent Powder 1kg-4.jpg",
      "detergent/Surf Excel Easy Wash Detergent Powder 1kg-5.jpg",
      "detergent/Surf Excel Easy Wash Detergent Powder 1kg-6.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 6"
    ],
    "description": "Surf Excel Easy Wash Detergent Powder 1kg — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-quick-wash-detergent-powder-1kg",
    "sno": 11,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Quick Wash Detergent Powder  1kg",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Quick Wash Detergent Powder  1kg-1.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder  1kg-2.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder  1kg-3.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder  1kg-4.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder  1kg-5.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder  1kg-6.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 6"
    ],
    "description": "Surf Excel Quick Wash Detergent Powder  1kg — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-quick-wash-detergent-powder-10-rupees",
    "sno": 12,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Quick Wash Detergent Powder 10 rupees",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Quick Wash Detergent Powder 10 rupees-1.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 1"
    ],
    "description": "Surf Excel Quick Wash Detergent Powder 10 rupees — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-quick-wash-detergent-powder-500-g",
    "sno": 13,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Quick Wash Detergent Powder 500 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-1.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-2.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-3.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-4.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-5.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-6.jpg",
      "detergent/Surf Excel Quick Wash Detergent Powder 500 g-7.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Surf Excel Quick Wash Detergent Powder 500 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-stain-eraser-detergent-bar-145-g",
    "sno": 14,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Stain Eraser Detergent Bar 145 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-1.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-2.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-3.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-4.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-5.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-6.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-7.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-8.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 145 g-9.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 9"
    ],
    "description": "Surf Excel Stain Eraser Detergent Bar 145 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-stain-eraser-detergent-bar-84-g",
    "sno": 15,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Stain Eraser Detergent Bar 84 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-1.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-2.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-3.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-4.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-5.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-6.jpg",
      "detergent/Surf Excel Stain Eraser Detergent Bar 84 g-7.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Surf Excel Stain Eraser Detergent Bar 84 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-top-load-liquid-detergent-1-itr",
    "sno": 16,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Top Load Liquid Detergent 1 Itr",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-1.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-2.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-3.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-4.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-5.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-6.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-7.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 1 Itr-8.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 8"
    ],
    "description": "Surf Excel Top Load Liquid Detergent 1 Itr — Quality product available in detergent category."
  },
  {
    "id": "detergent-surf-excel-top-load-liquid-detergent-900g",
    "sno": 17,
    "category": "detergent",
    "brand": "Surf",
    "name": "Surf Excel Top Load Liquid Detergent 900g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Surf Excel Top Load Liquid Detergent 900g-1.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 900g-2.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 900g-3.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 900g-4.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 900g-5.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 900g-6.jpg",
      "detergent/Surf Excel Top Load Liquid Detergent 900g-7.jpg"
    ],
    "highlights": [
      "Brand: Surf",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Surf Excel Top Load Liquid Detergent 900g — Quality product available in detergent category."
  },
  {
    "id": "detergent-tide-deep-clean-jasmine-rose-fragrance-detergent-powder-480-g",
    "sno": 18,
    "category": "detergent",
    "brand": "tide",
    "name": "tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g-1.jpg",
      "detergent/tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g-2.jpg",
      "detergent/tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g-3.jpg",
      "detergent/tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g-4.jpg",
      "detergent/tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g-5.jpg",
      "detergent/tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g-6.jpg"
    ],
    "highlights": [
      "Brand: tide",
      "Category: detergent",
      "Available Images: 6"
    ],
    "description": "tide Deep Clean Jasmine & Rose Fragrance Detergent Powder 480 g — Quality product available in detergent category."
  },
  {
    "id": "detergent-tide-deep-clean-washing-detergent-powder-jasmine-rose-3kg",
    "sno": 19,
    "category": "detergent",
    "brand": "Tide",
    "name": "Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-1.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-2.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-3.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-4.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-5.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-6.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg-7.jpg"
    ],
    "highlights": [
      "Brand: Tide",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Tide Deep Clean Washing Detergent Powder Jasmine & Rose 3kg — Quality product available in detergent category."
  },
  {
    "id": "detergent-tide-deep-clean-washing-detergent-powder-jasmine-rose-970g",
    "sno": 20,
    "category": "detergent",
    "brand": "Tide",
    "name": "Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-1.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-2.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-3.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-4.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-5.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-6.jpg",
      "detergent/Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g-7.jpg"
    ],
    "highlights": [
      "Brand: Tide",
      "Category: detergent",
      "Available Images: 7"
    ],
    "description": "Tide Deep Clean Washing Detergent Powder Jasmine & Rose 970g — Quality product available in detergent category."
  },
  {
    "id": "detergent-tide-matic-liquid-detergent-front-load-850ml",
    "sno": 21,
    "category": "detergent",
    "brand": "Tide",
    "name": "Tide Matic Liquid Detergent Front Load 850ml",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Tide Matic Liquid Detergent Front Load 850ml-1.jpg",
      "detergent/Tide Matic Liquid Detergent Front Load 850ml-2.jpg",
      "detergent/Tide Matic Liquid Detergent Front Load 850ml-3.jpg",
      "detergent/Tide Matic Liquid Detergent Front Load 850ml-4.jpg",
      "detergent/Tide Matic Liquid Detergent Front Load 850ml-5.jpg"
    ],
    "highlights": [
      "Brand: Tide",
      "Category: detergent",
      "Available Images: 5"
    ],
    "description": "Tide Matic Liquid Detergent Front Load 850ml — Quality product available in detergent category."
  },
  {
    "id": "detergent-wheel-active-2-in-1-detergent-powder-1-kg",
    "sno": 22,
    "category": "detergent",
    "brand": "Wheel",
    "name": "Wheel Active 2 in 1 Detergent Powder 1 kg",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "detergent/Wheel Active 2 in 1 Detergent Powder 1 kg-2.jpg",
      "detergent/Wheel Active 2 in 1 Detergent Powder 1 kg-3.jpg",
      "detergent/Wheel Active 2 in 1 Detergent Powder 1 kg-4.jpg",
      "detergent/Wheel Active 2 in 1 Detergent Powder 1 kg-5.jpg",
      "detergent/Wheel Active 2 in 1 Detergent Powder 1 kg-6.jpg",
      "detergent/Wheel Active 2 in 1 Detergent Powder 1 kg-7.jpg"
    ],
    "highlights": [
      "Brand: Wheel",
      "Category: detergent",
      "Available Images: 6"
    ],
    "description": "Wheel Active 2 in 1 Detergent Powder 1 kg — Quality product available in detergent category."
  }
].map(normalizeProductItem);

// ==========================================
// CATEGORY: facecream (Total Products: 13, S.No starts from 1)
// ==========================================
const FACECREAM_ITEMS = [
  {
    "id": "facecream-glow-lovely-fair-lovely-advanced-multi-vitamin-face-cream-15-g",
    "sno": 1,
    "category": "facecream",
    "brand": "Glow",
    "name": "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-1.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-2.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-3.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-4.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-5.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g)-6.jpg"
    ],
    "highlights": [
      "Brand: Glow",
      "Category: facecream",
      "Available Images: 6"
    ],
    "description": "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (15 g) — Quality product available in facecream category."
  },
  {
    "id": "facecream-glow-lovely-fair-lovely-advanced-multi-vitamin-face-cream-9-g",
    "sno": 2,
    "category": "facecream",
    "brand": "Glow",
    "name": "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-1.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-2.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-3.jpg",
      "facecream/Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g)-4.jpg"
    ],
    "highlights": [
      "Brand: Glow",
      "Category: facecream",
      "Available Images: 4"
    ],
    "description": "Glow & Lovely (Fair & Lovely) Advanced Multi Vitamin Face Cream (9 g) — Quality product available in facecream category."
  },
  {
    "id": "facecream-glow-lovely-advanced-multi-vitamin-skin-treatment-cream-110g",
    "sno": 3,
    "category": "facecream",
    "brand": "Glow",
    "name": "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-01.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-02.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-03.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-04.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-05.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-06.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-07.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-08.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-09.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-10.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-11.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g-12.jpg"
    ],
    "highlights": [
      "Brand: Glow",
      "Category: facecream",
      "Available Images: 12"
    ],
    "description": "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 110g — Quality product available in facecream category."
  },
  {
    "id": "facecream-glow-lovely-advanced-multi-vitamin-skin-treatment-cream-50g",
    "sno": 4,
    "category": "facecream",
    "brand": "Glow",
    "name": "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-01.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-02.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-03.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-04.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-05.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-06.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-07.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-09.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-10.jpg",
      "facecream/Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g-11.jpg"
    ],
    "highlights": [
      "Brand: Glow",
      "Category: facecream",
      "Available Images: 10"
    ],
    "description": "Glow & Lovely Advanced Multi Vitamin Skin Treatment Cream 50g — Quality product available in facecream category."
  },
  {
    "id": "facecream-glow-and-lovely-renew-bright-multivitamin-serum-in-cream-25-g",
    "sno": 5,
    "category": "facecream",
    "brand": "glow",
    "name": "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-1.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-2.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-3.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-4.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-5.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-6.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-7.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-8.jpg",
      "facecream/glow and lovely Renew Bright Multivitamin Serum in Cream (25 g)-9.jpg"
    ],
    "highlights": [
      "Brand: glow",
      "Category: facecream",
      "Available Images: 9"
    ],
    "description": "glow and lovely Renew Bright Multivitamin Serum in Cream (25 g) — Quality product available in facecream category."
  },
  {
    "id": "facecream-pond-s-bright-beauty-light-creme-body-lotion-90ml",
    "sno": 6,
    "category": "facecream",
    "brand": "Pond's",
    "name": "Pond's Bright Beauty Light Creme Body Lotion 90ml",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Pond's Bright Beauty Light Creme Body Lotion 90ml-1.jpg",
      "facecream/Pond's Bright Beauty Light Creme Body Lotion 90ml-2.jpg",
      "facecream/Pond's Bright Beauty Light Creme Body Lotion 90ml-3.jpg"
    ],
    "highlights": [
      "Brand: Pond's",
      "Category: facecream",
      "Available Images: 3"
    ],
    "description": "Pond's Bright Beauty Light Creme Body Lotion 90ml — Quality product available in facecream category."
  },
  {
    "id": "facecream-pond-s-bright-beauty-spot-less-glow-face-wash-50-g",
    "sno": 7,
    "category": "facecream",
    "brand": "Pond's",
    "name": "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-1.jpg",
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-2.jpg",
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-3.jpg",
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-4.jpg",
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-5.jpg",
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-6.jpg",
      "facecream/Pond's Bright Beauty Spot-Less Glow Face Wash 50 g-7.jpg"
    ],
    "highlights": [
      "Brand: Pond's",
      "Category: facecream",
      "Available Images: 7"
    ],
    "description": "Pond's Bright Beauty Spot-Less Glow Face Wash 50 g — Quality product available in facecream category."
  },
  {
    "id": "facecream-pond-s-bright-beauty-with-spf-15-pa-35-g",
    "sno": 8,
    "category": "facecream",
    "brand": "POND's",
    "name": "POND's Bright Beauty with SPF 15 PA++ (35 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-1.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-2.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-3.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-4.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-5.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-6.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-7.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (35 g)-8.jpg"
    ],
    "highlights": [
      "Brand: POND's",
      "Category: facecream",
      "Available Images: 8"
    ],
    "description": "POND's Bright Beauty with SPF 15 PA++ (35 g) — Quality product available in facecream category."
  },
  {
    "id": "facecream-pond-s-bright-beauty-with-spf-15-pa-50-g",
    "sno": 9,
    "category": "facecream",
    "brand": "POND's",
    "name": "POND's Bright Beauty with SPF 15 PA++ (50 g)",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-1.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-2.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-3.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-4.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-5.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-6.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-7.jpg",
      "facecream/POND's Bright Beauty with SPF 15 PA++ (50 g)-8.jpg"
    ],
    "highlights": [
      "Brand: POND's",
      "Category: facecream",
      "Available Images: 8"
    ],
    "description": "POND's Bright Beauty with SPF 15 PA++ (50 g) — Quality product available in facecream category."
  },
  {
    "id": "facecream-pond-s-pure-detox-anti-pollution-purity-with-activated-charcoal-face-wash-100-g",
    "sno": 10,
    "category": "facecream",
    "brand": "Pond's",
    "name": "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-01.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-02.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-03.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-04.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-05.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-06.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-07.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-08.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-09.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g-10.jpg"
    ],
    "highlights": [
      "Brand: Pond's",
      "Category: facecream",
      "Available Images: 10"
    ],
    "description": "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 100 g — Quality product available in facecream category."
  },
  {
    "id": "facecream-pond-s-pure-detox-anti-pollution-purity-with-activated-charcoal-face-wash-50g",
    "sno": 11,
    "category": "facecream",
    "brand": "Pond's",
    "name": "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-1.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-2.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-3.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-4.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-5.jpg",
      "facecream/Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g-6.jpg"
    ],
    "highlights": [
      "Brand: Pond's",
      "Category: facecream",
      "Available Images: 6"
    ],
    "description": "Pond's Pure Detox Anti-Pollution Purity With Activated Charcoal Face Wash 50g — Quality product available in facecream category."
  },
  {
    "id": "facecream-smart-and-handsome-men-bright-chargeface-cream-60-g",
    "sno": 12,
    "category": "facecream",
    "brand": "Smart",
    "name": "Smart and Handsome Men Bright ChargeFace Cream 60 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-01.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-02.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-03.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-04.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-05.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-06.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-07.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-08.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-09.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-10.jpg",
      "facecream/Smart and Handsome Men Bright ChargeFace Cream 60 g-11.jpg"
    ],
    "highlights": [
      "Brand: Smart",
      "Category: facecream",
      "Available Images: 11"
    ],
    "description": "Smart and Handsome Men Bright ChargeFace Cream 60 g — Quality product available in facecream category."
  },
  {
    "id": "facecream-white-tone-soft-smooth-skin-treatmentcream-50-g",
    "sno": 13,
    "category": "facecream",
    "brand": "White",
    "name": "White Tone Soft & Smooth Skin TreatmentCream 50 g",
    "stock": 0,
    "mrp": 0,
    "wholesaleRate": 0,
    "normalRate": 0,
    "images": [
      "facecream/White Tone Soft & Smooth Skin TreatmentCream 50 g-1.jpg",
      "facecream/White Tone Soft & Smooth Skin TreatmentCream 50 g-2.jpg",
      "facecream/White Tone Soft & Smooth Skin TreatmentCream 50 g-3.jpg",
      "facecream/White Tone Soft & Smooth Skin TreatmentCream 50 g-4.jpg",
      "facecream/White Tone Soft & Smooth Skin TreatmentCream 50 g-5.jpg"
    ],
    "highlights": [
      "Brand: White",
      "Category: facecream",
      "Available Images: 5"
    ],
    "description": "White Tone Soft & Smooth Skin TreatmentCream 50 g — Quality product available in facecream category."
  }
].map(normalizeProductItem);

const PRODUCTS_DATA_1 = [
  ...AGARBATTI_ITEMS,
  ...BISCUIT_ITEMS,
  ...COOLDRINKS_ITEMS,
  ...DETERGENT_ITEMS,
  ...FACECREAM_ITEMS,
];

window.product1 = PRODUCTS_DATA_1;
window.product_data1 = PRODUCTS_DATA_1;
window.PRODUCTS_DATA_1 = PRODUCTS_DATA_1;
