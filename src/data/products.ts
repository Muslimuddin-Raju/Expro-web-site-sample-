import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    "id": "1",
    "name": "Electronics",
    "slug": "electronics",
    "image": "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "2",
    "name": "Home & Garden",
    "slug": "home-garden",
    "image": "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "3",
    "name": "Fashion",
    "slug": "fashion",
    "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "4",
    "name": "Gadgets & Accessories",
    "slug": "gadgets-accessories",
    "image": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800"
  }
];

export const products: Product[] = [
  {
    "id": "p1",
    "name": "Quantum Pro Laptop",
    "description": "High-quality Quantum Pro Laptop by TechGear. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 1299.99,
    "originalPrice": 1499.99,
    "category": "electronics",
    "brand": "TechGear",
    "images": [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 30,
    "rating": 4.5,
    "reviewsCount": 563,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p2",
    "name": "Noise-Canceling Headphones",
    "description": "High-quality Noise-Canceling Headphones by SoundWave. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 249.99,
    "originalPrice": 299.99,
    "category": "electronics",
    "brand": "SoundWave",
    "images": [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 16,
    "rating": 4.8,
    "reviewsCount": 1565,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p3",
    "name": "4K Action Camera",
    "description": "High-quality 4K Action Camera by VisionX. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 199.99,
    "category": "electronics",
    "brand": "VisionX",
    "images": [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 67,
    "rating": 4.2,
    "reviewsCount": 14,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p4",
    "name": "Smart Fitness Watch",
    "description": "High-quality Smart Fitness Watch by FitTech. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 149.99,
    "originalPrice": 199.99,
    "category": "electronics",
    "brand": "FitTech",
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 103,
    "rating": 4.5,
    "reviewsCount": 964,
    "isBestSeller": false,
    "isNewArrival": true
  },
  {
    "id": "p5",
    "name": "Wireless Charging Pad",
    "description": "High-quality Wireless Charging Pad by ChargeFast. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 39.99,
    "category": "electronics",
    "brand": "ChargeFast",
    "images": [
      "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 75,
    "rating": 4.7,
    "reviewsCount": 894,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p6",
    "name": "Mechanical Keyboard",
    "description": "High-quality Mechanical Keyboard by TypePro. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 129.99,
    "originalPrice": 149.99,
    "category": "electronics",
    "brand": "TypePro",
    "images": [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 43,
    "rating": 4.3,
    "reviewsCount": 245,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p7",
    "name": "Ultrawide Monitor",
    "description": "High-quality Ultrawide Monitor by ViewMaster. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 499.99,
    "originalPrice": 599.99,
    "category": "electronics",
    "brand": "ViewMaster",
    "images": [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 68,
    "rating": 3.9,
    "reviewsCount": 1754,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p8",
    "name": "Smart Speaker with Assistant",
    "description": "High-quality Smart Speaker with Assistant by HomeAI. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 89.99,
    "originalPrice": 129.99,
    "category": "electronics",
    "brand": "HomeAI",
    "images": [
      "https://images.unsplash.com/photo-1589492477829-5e65395b66ea?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 14,
    "rating": 4.3,
    "reviewsCount": 815,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p9",
    "name": "Tablet Pro 11\"",
    "description": "High-quality Tablet Pro 11\" by TechGear. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 799.99,
    "category": "electronics",
    "brand": "TechGear",
    "images": [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 59,
    "rating": 5,
    "reviewsCount": 1215,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p10",
    "name": "Wireless Gaming Mouse",
    "description": "High-quality Wireless Gaming Mouse by GameX. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 79.99,
    "originalPrice": 99.99,
    "category": "electronics",
    "brand": "GameX",
    "images": [
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 12,
    "rating": 3.9,
    "reviewsCount": 64,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p11",
    "name": "Ceramic Plant Pot",
    "description": "High-quality Ceramic Plant Pot by GreenThumb. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 24.99,
    "category": "home-garden",
    "brand": "GreenThumb",
    "images": [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 53,
    "rating": 4.3,
    "reviewsCount": 1466,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p12",
    "name": "Essential Oil Diffuser",
    "description": "High-quality Essential Oil Diffuser by ZenHome. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 34.99,
    "originalPrice": 49.99,
    "category": "home-garden",
    "brand": "ZenHome",
    "images": [
      "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 22,
    "rating": 4.6,
    "reviewsCount": 1244,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p13",
    "name": "Cast Iron Skillet",
    "description": "High-quality Cast Iron Skillet by ChefMaster. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 45,
    "category": "home-garden",
    "brand": "ChefMaster",
    "images": [
      "https://images.unsplash.com/photo-1585659722983-38ca819f2a48?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 91,
    "rating": 4.8,
    "reviewsCount": 1064,
    "isBestSeller": true,
    "isNewArrival": true
  },
  {
    "id": "p14",
    "name": "Memory Foam Pillow",
    "description": "High-quality Memory Foam Pillow by SleepWell. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 55.99,
    "originalPrice": 79.99,
    "category": "home-garden",
    "brand": "SleepWell",
    "images": [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 84,
    "rating": 4.4,
    "reviewsCount": 1529,
    "isBestSeller": true,
    "isNewArrival": true
  },
  {
    "id": "p15",
    "name": "Bamboo Cutting Board",
    "description": "High-quality Bamboo Cutting Board by ChefMaster. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 29.99,
    "originalPrice": 39.99,
    "category": "home-garden",
    "brand": "ChefMaster",
    "images": [
      "https://images.unsplash.com/photo-1596647466710-85f2f50c05db?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 86,
    "rating": 3.7,
    "reviewsCount": 1722,
    "isBestSeller": true,
    "isNewArrival": true
  },
  {
    "id": "p16",
    "name": "Smart LED Bulb 4-Pack",
    "description": "High-quality Smart LED Bulb 4-Pack by LumiLife. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 49.99,
    "category": "home-garden",
    "brand": "LumiLife",
    "images": [
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 34,
    "rating": 4,
    "reviewsCount": 443,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p17",
    "name": "Robot Vacuum Cleaner",
    "description": "High-quality Robot Vacuum Cleaner by CleanBot. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 299.99,
    "originalPrice": 399.99,
    "category": "home-garden",
    "brand": "CleanBot",
    "images": [
      "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 86,
    "rating": 3.5,
    "reviewsCount": 601,
    "isBestSeller": false,
    "isNewArrival": true
  },
  {
    "id": "p18",
    "name": "Linen Bed Sheets Set",
    "description": "High-quality Linen Bed Sheets Set by CozyHome. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 120,
    "originalPrice": 150,
    "category": "home-garden",
    "brand": "CozyHome",
    "images": [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 67,
    "rating": 4.7,
    "reviewsCount": 823,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p19",
    "name": "Adjustable Standing Desk",
    "description": "High-quality Adjustable Standing Desk by ErgoWork. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 349.99,
    "originalPrice": 450,
    "category": "home-garden",
    "brand": "ErgoWork",
    "images": [
      "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 73,
    "rating": 5,
    "reviewsCount": 1637,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p20",
    "name": "Air Purifier",
    "description": "High-quality Air Purifier by PureBreeze. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 149.99,
    "originalPrice": 199.99,
    "category": "home-garden",
    "brand": "PureBreeze",
    "images": [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 13,
    "rating": 3.8,
    "reviewsCount": 72,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p21",
    "name": "Classic Denim Jacket",
    "description": "High-quality Classic Denim Jacket by UrbanStyle. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 79.99,
    "originalPrice": 99.99,
    "category": "fashion",
    "brand": "UrbanStyle",
    "images": [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 41,
    "rating": 4.6,
    "reviewsCount": 1944,
    "isBestSeller": true,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p22",
    "name": "Organic Cotton T-Shirt",
    "description": "High-quality Organic Cotton T-Shirt by EcoWear. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 24.99,
    "category": "fashion",
    "brand": "EcoWear",
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 32,
    "rating": 3.5,
    "reviewsCount": 99,
    "isBestSeller": false,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p23",
    "name": "Running Sneakers",
    "description": "High-quality Running Sneakers by PaceMaker. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 119.99,
    "originalPrice": 149.99,
    "category": "fashion",
    "brand": "PaceMaker",
    "images": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 28,
    "rating": 4.9,
    "reviewsCount": 1302,
    "isBestSeller": true,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p24",
    "name": "Leather Crossbody Bag",
    "description": "High-quality Leather Crossbody Bag by LuxeLife. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 89.99,
    "originalPrice": 120,
    "category": "fashion",
    "brand": "LuxeLife",
    "images": [
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 44,
    "rating": 4.3,
    "reviewsCount": 398,
    "isBestSeller": false,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p25",
    "name": "Polarized Sunglasses",
    "description": "High-quality Polarized Sunglasses by SunShield. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 55,
    "originalPrice": 75,
    "category": "fashion",
    "brand": "SunShield",
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 89,
    "rating": 4.4,
    "reviewsCount": 343,
    "isBestSeller": false,
    "isNewArrival": true,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p26",
    "name": "Cashmere Winter Scarf",
    "description": "High-quality Cashmere Winter Scarf by CozyKnit. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 45.99,
    "category": "fashion",
    "brand": "CozyKnit",
    "images": [
      "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 70,
    "rating": 3.9,
    "reviewsCount": 1942,
    "isBestSeller": true,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p27",
    "name": "Athletic Yoga Pants",
    "description": "High-quality Athletic Yoga Pants by FlexFit. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 59.99,
    "originalPrice": 79.99,
    "category": "fashion",
    "brand": "FlexFit",
    "images": [
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 49,
    "rating": 3.6,
    "reviewsCount": 1901,
    "isBestSeller": true,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p28",
    "name": "Waterproof Windbreaker",
    "description": "High-quality Waterproof Windbreaker by TrailBlazer. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 85,
    "category": "fashion",
    "brand": "TrailBlazer",
    "images": [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 61,
    "rating": 4.4,
    "reviewsCount": 717,
    "isBestSeller": false,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p29",
    "name": "Men's Dress Watch",
    "description": "High-quality Men's Dress Watch by TimePiece. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 199.99,
    "originalPrice": 250,
    "category": "fashion",
    "brand": "TimePiece",
    "images": [
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 54,
    "rating": 4.6,
    "reviewsCount": 1725,
    "isBestSeller": true,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p30",
    "name": "Knitted Beanie",
    "description": "High-quality Knitted Beanie by WinterWarm. Crafted with care and built to last. Perfect addition to your collection.",
    "price": 19.99,
    "originalPrice": 29.99,
    "category": "fashion",
    "brand": "WinterWarm",
    "images": [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 55,
    "rating": 3.9,
    "reviewsCount": 570,
    "isBestSeller": false,
    "isNewArrival": false,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "Black",
      "Navy",
      "Grey"
    ]
  },
  {
    "id": "p31",
    "name": "Magnetic Phone Mount",
    "description": "High-quality Magnetic Phone Mount by DriveSafe. Crafted with care and built to last.",
    "price": 19.99,
    "originalPrice": 29.99,
    "category": "gadgets-accessories",
    "brand": "DriveSafe",
    "images": [
      "https://images.unsplash.com/photo-1625942363162-8e146ebdc989?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 9,
    "rating": 3.6,
    "reviewsCount": 196,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p32",
    "name": "USB-C Hub Multiport Adapter",
    "description": "High-quality USB-C Hub Multiport Adapter by ConnectPro. Crafted with care and built to last.",
    "price": 45,
    "originalPrice": 59.99,
    "category": "gadgets-accessories",
    "brand": "ConnectPro",
    "images": [
      "https://images.unsplash.com/photo-1623910271017-d2a939f131a9?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 104,
    "rating": 4.7,
    "reviewsCount": 1637,
    "isBestSeller": true,
    "isNewArrival": true
  },
  {
    "id": "p33",
    "name": "Portable Power Bank 20000mAh",
    "description": "High-quality Portable Power Bank 20000mAh by ChargeMax. Crafted with care and built to last.",
    "price": 39.99,
    "originalPrice": 49.99,
    "category": "gadgets-accessories",
    "brand": "ChargeMax",
    "images": [
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 5,
    "rating": 4.3,
    "reviewsCount": 50,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p34",
    "name": "Adjustable Laptop Stand",
    "description": "High-quality Adjustable Laptop Stand by ErgoLife. Crafted with care and built to last.",
    "price": 29.99,
    "originalPrice": null,
    "category": "gadgets-accessories",
    "brand": "ErgoLife",
    "images": [
      "https://images.unsplash.com/photo-1622359197992-0a2c09c6db7a?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 77,
    "rating": 4.1,
    "reviewsCount": 1874,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p35",
    "name": "Wireless Bluetooth Earbuds",
    "description": "High-quality Wireless Bluetooth Earbuds by SoundBuds. Crafted with care and built to last.",
    "price": 59.99,
    "originalPrice": 89.99,
    "category": "gadgets-accessories",
    "brand": "SoundBuds",
    "images": [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 63,
    "rating": 3.8,
    "reviewsCount": 1329,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p36",
    "name": "Smart Key Tracker",
    "description": "High-quality Smart Key Tracker by FindIt. Crafted with care and built to last.",
    "price": 24.99,
    "originalPrice": null,
    "category": "gadgets-accessories",
    "brand": "FindIt",
    "images": [
      "https://images.unsplash.com/photo-1585806666870-dfd1e39c4a52?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 61,
    "rating": 4.2,
    "reviewsCount": 911,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p37",
    "name": "Ring Light with Tripod",
    "description": "High-quality Ring Light with Tripod by GlowUp. Crafted with care and built to last.",
    "price": 34.99,
    "originalPrice": 45,
    "category": "gadgets-accessories",
    "brand": "GlowUp",
    "images": [
      "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 30,
    "rating": 4.7,
    "reviewsCount": 588,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p38",
    "name": "Gooseneck Tablet Holder",
    "description": "High-quality Gooseneck Tablet Holder by FlexStand. Crafted with care and built to last.",
    "price": 22.99,
    "originalPrice": null,
    "category": "gadgets-accessories",
    "brand": "FlexStand",
    "images": [
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 90,
    "rating": 4.6,
    "reviewsCount": 810,
    "isBestSeller": false,
    "isNewArrival": true
  },
  {
    "id": "p39",
    "name": "Cable Management Box",
    "description": "High-quality Cable Management Box by TidyDesk. Crafted with care and built to last.",
    "price": 18.99,
    "originalPrice": 24.99,
    "category": "gadgets-accessories",
    "brand": "TidyDesk",
    "images": [
      "https://images.unsplash.com/photo-1584433144859-1fc3ab64a957?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 64,
    "rating": 4.4,
    "reviewsCount": 774,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p40",
    "name": "Privacy Webcam Cover 3-Pack",
    "description": "High-quality Privacy Webcam Cover 3-Pack by SafeCam. Crafted with care and built to last.",
    "price": 7.99,
    "originalPrice": 12.99,
    "category": "gadgets-accessories",
    "brand": "SafeCam",
    "images": [
      "https://images.unsplash.com/photo-1522880949392-4943fcf3e839?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 47,
    "rating": 4.3,
    "reviewsCount": 1573,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p41",
    "name": "Fast Charging Car Charger",
    "description": "High-quality Fast Charging Car Charger by AutoCharge. Crafted with care and built to last.",
    "price": 15.99,
    "originalPrice": null,
    "category": "gadgets-accessories",
    "brand": "AutoCharge",
    "images": [
      "https://images.unsplash.com/photo-1624647311100-3fb2e3cc0dd3?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 74,
    "rating": 3.8,
    "reviewsCount": 1874,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p42",
    "name": "Foldable Drone with Camera",
    "description": "High-quality Foldable Drone with Camera by SkyEye. Crafted with care and built to last.",
    "price": 89.99,
    "originalPrice": 129.99,
    "category": "gadgets-accessories",
    "brand": "SkyEye",
    "images": [
      "https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 100,
    "rating": 3.5,
    "reviewsCount": 1217,
    "isBestSeller": true,
    "isNewArrival": true
  },
  {
    "id": "p43",
    "name": "Bluetooth Audio Transmitter",
    "description": "High-quality Bluetooth Audio Transmitter by AirCast. Crafted with care and built to last.",
    "price": 27.99,
    "originalPrice": 35,
    "category": "gadgets-accessories",
    "brand": "AirCast",
    "images": [
      "https://images.unsplash.com/photo-1621251394336-d8bb4fb0e12d?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 81,
    "rating": 5,
    "reviewsCount": 866,
    "isBestSeller": false,
    "isNewArrival": true
  },
  {
    "id": "p44",
    "name": "Desktop Microphone",
    "description": "High-quality Desktop Microphone by StudioPro. Crafted with care and built to last.",
    "price": 49.99,
    "originalPrice": 69.99,
    "category": "gadgets-accessories",
    "brand": "StudioPro",
    "images": [
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 5,
    "rating": 4.2,
    "reviewsCount": 185,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p45",
    "name": "Smart Plug 4-Pack",
    "description": "High-quality Smart Plug 4-Pack by HomeConnect. Crafted with care and built to last.",
    "price": 32.99,
    "originalPrice": 44.99,
    "category": "gadgets-accessories",
    "brand": "HomeConnect",
    "images": [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 27,
    "rating": 4.1,
    "reviewsCount": 599,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p46",
    "name": "LED Desk Lamp with Charging Port",
    "description": "High-quality LED Desk Lamp with Charging Port by BrightLife. Crafted with care and built to last.",
    "price": 39.99,
    "originalPrice": 49.99,
    "category": "gadgets-accessories",
    "brand": "BrightLife",
    "images": [
      "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 53,
    "rating": 4,
    "reviewsCount": 1982,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p47",
    "name": "Wireless Presentation Remote",
    "description": "High-quality Wireless Presentation Remote by ClickPro. Crafted with care and built to last.",
    "price": 19.99,
    "originalPrice": null,
    "category": "gadgets-accessories",
    "brand": "ClickPro",
    "images": [
      "https://images.unsplash.com/photo-1593121925328-369f4e27fd0e?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 28,
    "rating": 5,
    "reviewsCount": 1450,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p48",
    "name": "Dual Monitor Arm",
    "description": "High-quality Dual Monitor Arm by MountIt. Crafted with care and built to last.",
    "price": 55,
    "originalPrice": 75,
    "category": "gadgets-accessories",
    "brand": "MountIt",
    "images": [
      "https://images.unsplash.com/photo-1593640495253-2391ce10d334?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 58,
    "rating": 3.6,
    "reviewsCount": 528,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p49",
    "name": "Digital Meat Thermometer",
    "description": "High-quality Digital Meat Thermometer by ChefTemp. Crafted with care and built to last.",
    "price": 14.99,
    "originalPrice": 24.99,
    "category": "gadgets-accessories",
    "brand": "ChefTemp",
    "images": [
      "https://images.unsplash.com/photo-1610486806034-7833a67d025f?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 11,
    "rating": 4.3,
    "reviewsCount": 1218,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p50",
    "name": "Portable SSD 1TB",
    "description": "High-quality Portable SSD 1TB by DataSafe. Crafted with care and built to last.",
    "price": 119.99,
    "originalPrice": 149.99,
    "category": "gadgets-accessories",
    "brand": "DataSafe",
    "images": [
      "https://images.unsplash.com/photo-1601004144415-ff47fde08f1b?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 57,
    "rating": 4.5,
    "reviewsCount": 1766,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p51",
    "name": "Electric Screwdriver Set",
    "description": "High-quality Electric Screwdriver Set by ToolMaster. Crafted with care and built to last.",
    "price": 34.99,
    "originalPrice": 49.99,
    "category": "gadgets-accessories",
    "brand": "ToolMaster",
    "images": [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 39,
    "rating": 4.6,
    "reviewsCount": 1449,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p52",
    "name": "Gaming Mouse Pad XL",
    "description": "High-quality Gaming Mouse Pad XL by ProGamer. Crafted with care and built to last.",
    "price": 21.99,
    "originalPrice": null,
    "category": "gadgets-accessories",
    "brand": "ProGamer",
    "images": [
      "https://images.unsplash.com/photo-1616422285623-14bf763be911?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 26,
    "rating": 4.4,
    "reviewsCount": 929,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p53",
    "name": "Bluetooth Beanie Hat",
    "description": "High-quality Bluetooth Beanie Hat by WarmTunes. Crafted with care and built to last.",
    "price": 25.99,
    "originalPrice": 35,
    "category": "gadgets-accessories",
    "brand": "WarmTunes",
    "images": [
      "https://images.unsplash.com/photo-1581452920257-236b28ed9de1?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 33,
    "rating": 4.9,
    "reviewsCount": 529,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p54",
    "name": "Waterproof Phone Pouch 2-Pack",
    "description": "High-quality Waterproof Phone Pouch 2-Pack by AquaSafe. Crafted with care and built to last.",
    "price": 12.99,
    "originalPrice": 15.99,
    "category": "gadgets-accessories",
    "brand": "AquaSafe",
    "images": [
      "https://images.unsplash.com/photo-1592350849313-085e33d3c267?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 43,
    "rating": 4.4,
    "reviewsCount": 1565,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p55",
    "name": "Mini Projector",
    "description": "High-quality Mini Projector by CineHome. Crafted with care and built to last.",
    "price": 79.99,
    "originalPrice": 119.99,
    "category": "gadgets-accessories",
    "brand": "CineHome",
    "images": [
      "https://images.unsplash.com/photo-1601243764516-7be20ebfcbc0?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 104,
    "rating": 4.6,
    "reviewsCount": 921,
    "isBestSeller": false,
    "isNewArrival": true
  },
  {
    "id": "p56",
    "name": "Gimbal Stabilizer for Smartphone",
    "description": "High-quality Gimbal Stabilizer for Smartphone by SmoothShot. Crafted with care and built to last.",
    "price": 89.99,
    "originalPrice": 129.99,
    "category": "gadgets-accessories",
    "brand": "SmoothShot",
    "images": [
      "https://images.unsplash.com/photo-1580252179851-f76db68128ee?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 48,
    "rating": 3.7,
    "reviewsCount": 1102,
    "isBestSeller": true,
    "isNewArrival": false
  },
  {
    "id": "p57",
    "name": "USB Condenser Microphone",
    "description": "High-quality USB Condenser Microphone by VocalPro. Crafted with care and built to last.",
    "price": 45,
    "originalPrice": 59.99,
    "category": "gadgets-accessories",
    "brand": "VocalPro",
    "images": [
      "https://images.unsplash.com/photo-1528646969562-b13c32e54f76?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 55,
    "rating": 4.9,
    "reviewsCount": 979,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p58",
    "name": "Multi-device Bluetooth Keyboard",
    "description": "High-quality Multi-device Bluetooth Keyboard by TypeAnywhere. Crafted with care and built to last.",
    "price": 35.99,
    "originalPrice": 49.99,
    "category": "gadgets-accessories",
    "brand": "TypeAnywhere",
    "images": [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 43,
    "rating": 4.4,
    "reviewsCount": 432,
    "isBestSeller": false,
    "isNewArrival": false
  },
  {
    "id": "p59",
    "name": "Webcam 1080p with Cover",
    "description": "High-quality Webcam 1080p with Cover by ClearView. Crafted with care and built to last.",
    "price": 29.99,
    "originalPrice": 39.99,
    "category": "gadgets-accessories",
    "brand": "ClearView",
    "images": [
      "https://images.unsplash.com/photo-1622283896001-f2f2f7375276?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 89,
    "rating": 4.1,
    "reviewsCount": 1187,
    "isBestSeller": true,
    "isNewArrival": true
  },
  {
    "id": "p60",
    "name": "Magnetic Wireless Power Bank",
    "description": "High-quality Magnetic Wireless Power Bank by MagCharge. Crafted with care and built to last.",
    "price": 44.99,
    "originalPrice": 59.99,
    "category": "gadgets-accessories",
    "brand": "MagCharge",
    "images": [
      "https://images.unsplash.com/photo-1605170439002-90845e8c0137?auto=format&fit=crop&q=80&w=1000"
    ],
    "features": [
      "Premium Quality",
      "Durable Design",
      "Highly Rated"
    ],
    "specifications": {
      "Material": "Premium",
      "Warranty": "1 Year"
    },
    "stock": 61,
    "rating": 4.3,
    "reviewsCount": 1799,
    "isBestSeller": true,
    "isNewArrival": false
  }
];
