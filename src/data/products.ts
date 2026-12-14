import type { Category, CategoryId, Product } from "@/lib/types";

// Single source of truth for the catalogue. Prices are in INR.
export const categories: Category[] = [
  {
    "id": "cakes",
    "name": "Cakes",
    "blurb": "Layered, dripped and made to be photographed",
    "image": "/products/strawberry-cloud-cake.webp",
    "tint": "#fbd5de"
  },
  {
    "id": "pastries",
    "name": "Pastries & Cupcakes",
    "blurb": "Single-serve joy for any afternoon",
    "image": "/products/rose-vanilla-cupcakes.webp",
    "tint": "#fdebb8"
  },
  {
    "id": "essentials",
    "name": "Birthday Essentials",
    "blurb": "Candles, crowns and party hats",
    "image": "/products/number-candles.webp",
    "tint": "#d9f1ea"
  },
  {
    "id": "chocolates",
    "name": "Chocolates & Candies",
    "blurb": "Truffles, toffees and lollipops",
    "image": "/products/truffle-gift-box.webp",
    "tint": "#ead7c8"
  },
  {
    "id": "namkeen",
    "name": "Namkeen & Biscuits",
    "blurb": "The salty, crunchy side of the party",
    "image": "/products/masala-mixture.webp",
    "tint": "#ffe3b3"
  },
  {
    "id": "decor",
    "name": "Décor & Party Supplies",
    "blurb": "Balloons, bunting and tableware",
    "image": "/products/balloon-bouquet.webp",
    "tint": "#e6dcfa"
  },
  {
    "id": "combos",
    "name": "Birthday Combos",
    "blurb": "The whole party in one order",
    "image": "/products/grand-utsav-combo.webp",
    "tint": "#f9cfd0"
  }
];

export const products: Product[] = [
  {
    "slug": "strawberry-cloud-cake",
    "name": "Strawberry Cloud Cake",
    "category": "cakes",
    "tagline": "Vanilla sponge, fresh berry cream",
    "description": "Airy vanilla sponge layered with strawberry cream, finished with a pink drip and a ring of berries.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/strawberry-cloud-cake.webp",
    "tint": "#fbd5de",
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 649,
        "mrp": 749
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1209,
        "mrp": 1389
      },
      {
        "id": "2kg",
        "label": "2 kg",
        "price": 2279,
        "mrp": 2629
      }
    ],
    "stock": 18,
    "bestseller": true,
    "eggless": true
  },
  {
    "slug": "belgian-truffle-cake",
    "name": "Belgian Chocolate Truffle",
    "category": "cakes",
    "tagline": "Dark ganache, three layers deep",
    "description": "Moist cocoa sponge and silky dark chocolate ganache, crowned with truffle pearls and chocolate shards.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/belgian-truffle-cake.webp",
    "tint": "#fbd5de",
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 749,
        "mrp": 899
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1389,
        "mrp": 1669
      },
      {
        "id": "2kg",
        "label": "2 kg",
        "price": 2629,
        "mrp": 3149
      }
    ],
    "stock": 12,
    "bestseller": true,
    "eggless": true
  },
  {
    "slug": "butterscotch-crunch-cake",
    "name": "Butterscotch Crunch Cake",
    "category": "cakes",
    "tagline": "Caramel praline in every bite",
    "description": "Soft sponge, butterscotch cream and house praline for a golden crunch.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/butterscotch-crunch-cake.webp",
    "tint": "#fbd5de",
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 599,
        "mrp": 699
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1109,
        "mrp": 1299
      },
      {
        "id": "2kg",
        "label": "2 kg",
        "price": 2099,
        "mrp": 2449
      }
    ],
    "stock": 9,
    "bestseller": true
  },
  {
    "slug": "mango-malai-cake",
    "name": "Mango Malai Cake",
    "category": "cakes",
    "tagline": "Alphonso-style mango and malai",
    "description": "A mellow malai cream cake with mango layers and glossy mango cubes.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/mango-malai-cake.webp",
    "tint": "#fbd5de",
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 699,
        "mrp": 799
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1299,
        "mrp": 1479
      },
      {
        "id": "2kg",
        "label": "2 kg",
        "price": 2449,
        "mrp": 2799
      }
    ],
    "stock": 4,
    "eggless": true
  },
  {
    "slug": "red-velvet-rose-cake",
    "name": "Red Velvet Rose Cake",
    "category": "cakes",
    "tagline": "Cream cheese frosting and sugar roses",
    "description": "Deep red cocoa-kissed sponge with tangy cream cheese frosting and piped roses.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/red-velvet-rose-cake.webp",
    "tint": "#fbd5de",
    "variants": [
      {
        "id": "500g",
        "label": "500 g",
        "price": 799,
        "mrp": 949
      },
      {
        "id": "1kg",
        "label": "1 kg",
        "price": 1479,
        "mrp": 1759
      },
      {
        "id": "2kg",
        "label": "2 kg",
        "price": 2799,
        "mrp": 3329
      }
    ],
    "stock": 7,
    "bestseller": true
  },
  {
    "slug": "confetti-tier-cake",
    "leadDays": 1,
    "name": "Confetti Two-Tier Cake",
    "category": "cakes",
    "tagline": "The centrepiece for big birthdays",
    "description": "Two tiers of vanilla confetti sponge with a rose-pink drip and candles.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat",
      "Please order a day ahead"
    ],
    "image": "/products/confetti-tier-cake.webp",
    "tint": "#fbd5de",
    "variants": [
      {
        "id": "1.5kg",
        "label": "1.5 kg",
        "price": 1899,
        "mrp": 2199
      },
      {
        "id": "3kg",
        "label": "3 kg",
        "price": 3499,
        "mrp": 3999
      }
    ],
    "stock": 3,
    "eggless": true
  },
  {
    "slug": "rose-vanilla-cupcakes",
    "name": "Rose Vanilla Cupcakes",
    "category": "pastries",
    "tagline": "Swirled, sprinkled, cherry on top",
    "description": "Fluffy vanilla cupcakes under tall swirls of rose and vanilla buttercream.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/rose-vanilla-cupcakes.webp",
    "tint": "#fdebb8",
    "variants": [
      {
        "id": "6",
        "label": "Box of 6",
        "price": 399,
        "mrp": 479
      },
      {
        "id": "12",
        "label": "Box of 12",
        "price": 749,
        "mrp": 899
      }
    ],
    "stock": 20,
    "bestseller": true,
    "eggless": true
  },
  {
    "slug": "chocolate-fudge-pastry",
    "name": "Chocolate Fudge Pastry",
    "category": "pastries",
    "tagline": "A generous fudgy slice",
    "description": "Chocolate sponge and fudge cream stacked high, with a cherry.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/chocolate-fudge-pastry.webp",
    "tint": "#fdebb8",
    "variants": [
      {
        "id": "std",
        "label": "1 slice",
        "price": 129,
        "mrp": 149
      }
    ],
    "stock": 30,
    "bestseller": true,
    "eggless": true
  },
  {
    "slug": "pineapple-cream-pastry",
    "name": "Pineapple Cream Pastry",
    "category": "pastries",
    "tagline": "The classic, done properly",
    "description": "Light sponge, whipped cream and juicy pineapple.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/pineapple-cream-pastry.webp",
    "tint": "#fdebb8",
    "variants": [
      {
        "id": "std",
        "label": "1 slice",
        "price": 99,
        "mrp": 99
      }
    ],
    "stock": 0,
    "eggless": true
  },
  {
    "slug": "number-candles",
    "name": "Number Candle Pair",
    "category": "essentials",
    "tagline": "Glossy candles for the big number",
    "description": "A pair of chunky number candles shown as 25. Tell us your number at checkout.",
    "details": [
      "Wax candles",
      "Adult supervision advised"
    ],
    "image": "/products/number-candles.webp",
    "tint": "#d9f1ea",
    "variants": [
      {
        "id": "std",
        "label": "Pair",
        "price": 149,
        "mrp": 199
      }
    ],
    "stock": 40
  },
  {
    "slug": "sparkle-candle-pack",
    "name": "Sparkle Candle Pack",
    "category": "essentials",
    "tagline": "Nine pastel candles",
    "description": "A stand-up pack of pastel candles with gold bands.",
    "details": [
      "Pack of 9",
      "Adult supervision advised"
    ],
    "image": "/products/sparkle-candle-pack.webp",
    "tint": "#d9f1ea",
    "variants": [
      {
        "id": "std",
        "label": "Pack of 9",
        "price": 119,
        "mrp": 149
      }
    ],
    "stock": 55
  },
  {
    "slug": "party-hat-set",
    "name": "Pom-Pom Party Hats",
    "category": "essentials",
    "tagline": "Pastel cones with soft pom-poms",
    "description": "Sturdy card hats in pink, butter and mint.",
    "details": [
      "Elastic chin strap",
      "Recyclable card"
    ],
    "image": "/products/party-hat-set.webp",
    "tint": "#d9f1ea",
    "variants": [
      {
        "id": "6",
        "label": "Set of 6",
        "price": 249,
        "mrp": 299
      },
      {
        "id": "12",
        "label": "Set of 12",
        "price": 449,
        "mrp": 549
      }
    ],
    "stock": 25
  },
  {
    "slug": "golden-birthday-crown",
    "name": "Golden Birthday Crown",
    "category": "essentials",
    "tagline": "For whoever turns a year older",
    "description": "A jewelled golden crown that makes the birthday star unmistakable.",
    "details": [
      "One size, adjustable"
    ],
    "image": "/products/golden-birthday-crown.webp",
    "tint": "#d9f1ea",
    "variants": [
      {
        "id": "std",
        "label": "1 crown",
        "price": 299,
        "mrp": 399
      }
    ],
    "stock": 5
  },
  {
    "slug": "dark-chocolate-bar",
    "name": "Dark 70% Chocolate Bar",
    "category": "chocolates",
    "tagline": "Small batch, deep and clean",
    "description": "A snappy dark chocolate bar with a long cocoa finish.",
    "details": [
      "70% cocoa",
      "May contain milk and nuts"
    ],
    "image": "/products/dark-chocolate-bar.webp",
    "tint": "#ead7c8",
    "variants": [
      {
        "id": "std",
        "label": "90 g",
        "price": 179,
        "mrp": 199
      }
    ],
    "stock": 60
  },
  {
    "slug": "truffle-gift-box",
    "name": "Signature Truffle Box",
    "category": "chocolates",
    "tagline": "Dark, milk and white truffles",
    "description": "Hand-rolled truffles nestled in a blush gift box.",
    "details": [
      "Contains dairy; may contain nuts",
      "Store cool and dry"
    ],
    "image": "/products/truffle-gift-box.webp",
    "tint": "#ead7c8",
    "variants": [
      {
        "id": "6",
        "label": "Box of 6",
        "price": 449,
        "mrp": 549
      },
      {
        "id": "12",
        "label": "Box of 12",
        "price": 829,
        "mrp": 999
      }
    ],
    "stock": 15,
    "bestseller": true
  },
  {
    "slug": "fruit-toffee-jar",
    "name": "Fruit Toffee Jar",
    "category": "chocolates",
    "tagline": "Twist-wrapped nostalgia",
    "description": "Chewy fruit and caramel toffees in a reusable jar.",
    "details": [
      "Contains dairy"
    ],
    "image": "/products/fruit-toffee-jar.webp",
    "tint": "#ead7c8",
    "variants": [
      {
        "id": "std",
        "label": "400 g",
        "price": 329,
        "mrp": 379
      }
    ],
    "stock": 22
  },
  {
    "slug": "jelly-bean-jar",
    "name": "Jelly Bean Jar",
    "category": "chocolates",
    "tagline": "A jar of every colour",
    "description": "Fruity jelly beans for return gifts and candy tables.",
    "details": [
      "Contains added colours"
    ],
    "image": "/products/jelly-bean-jar.webp",
    "tint": "#ead7c8",
    "variants": [
      {
        "id": "std",
        "label": "350 g",
        "price": 279,
        "mrp": 329
      }
    ],
    "stock": 0
  },
  {
    "slug": "swirl-lollipops",
    "name": "Giant Swirl Lollipops",
    "category": "chocolates",
    "tagline": "Three big swirls",
    "description": "Oversized swirl lollipops in strawberry, orange and grape.",
    "details": [
      "Pack of 3"
    ],
    "image": "/products/swirl-lollipops.webp",
    "tint": "#ead7c8",
    "variants": [
      {
        "id": "std",
        "label": "Pack of 3",
        "price": 199,
        "mrp": 249
      }
    ],
    "stock": 34
  },
  {
    "slug": "aloo-bhujia",
    "name": "Crispy Aloo Bhujia",
    "category": "namkeen",
    "tagline": "Fine, spiced and addictive",
    "description": "Potato and gram-flour sev with a warm masala finish.",
    "details": [
      "May contain peanuts"
    ],
    "image": "/products/aloo-bhujia.webp",
    "tint": "#ffe3b3",
    "variants": [
      {
        "id": "200g",
        "label": "200 g",
        "price": 99,
        "mrp": 110
      },
      {
        "id": "400g",
        "label": "400 g",
        "price": 179,
        "mrp": 220
      }
    ],
    "stock": 48,
    "bestseller": true
  },
  {
    "slug": "masala-mixture",
    "name": "Utsav Masala Mixture",
    "category": "namkeen",
    "tagline": "Sweet, tangy, crunchy",
    "description": "A festive mix of sev, nuts, curry leaves and spice.",
    "details": [
      "Contains peanuts and gram"
    ],
    "image": "/products/masala-mixture.webp",
    "tint": "#ffe3b3",
    "variants": [
      {
        "id": "200g",
        "label": "200 g",
        "price": 119,
        "mrp": 130
      },
      {
        "id": "400g",
        "label": "400 g",
        "price": 219,
        "mrp": 260
      }
    ],
    "stock": 36
  },
  {
    "slug": "butter-cookies",
    "name": "Choco Chip Butter Cookies",
    "category": "namkeen",
    "tagline": "Crisp edges, soft middle",
    "description": "Real butter cookies studded with chocolate chips.",
    "details": [
      "Contains dairy and wheat"
    ],
    "image": "/products/butter-cookies.webp",
    "tint": "#ffe3b3",
    "variants": [
      {
        "id": "std",
        "label": "250 g",
        "price": 249,
        "mrp": 299
      }
    ],
    "stock": 19
  },
  {
    "slug": "jeera-biscuits",
    "name": "Jeera Biscuits",
    "category": "namkeen",
    "tagline": "The perfect chai partner",
    "description": "Flaky, lightly salted biscuits with roasted cumin.",
    "details": [
      "Contains dairy and wheat"
    ],
    "image": "/products/jeera-biscuits.webp",
    "tint": "#ffe3b3",
    "variants": [
      {
        "id": "std",
        "label": "250 g",
        "price": 149,
        "mrp": 169
      }
    ],
    "stock": 2
  },
  {
    "slug": "balloon-bouquet",
    "name": "Pastel Balloon Bouquet",
    "category": "decor",
    "tagline": "Five glossy balloons and a weight",
    "description": "A ready-to-place bouquet in pink, butter, cream and lilac.",
    "details": [
      "Delivery within city only"
    ],
    "image": "/products/balloon-bouquet.webp",
    "tint": "#e6dcfa",
    "variants": [
      {
        "id": "std",
        "label": "Bouquet",
        "price": 399,
        "mrp": 499
      }
    ],
    "stock": 14
  },
  {
    "slug": "birthday-bunting",
    "name": "Happy Birthday Bunting",
    "category": "decor",
    "tagline": "Say it across the wall",
    "description": "Pennant bunting spelling Happy Birthday in party pastels.",
    "details": [
      "About 2.5 m",
      "Reusable"
    ],
    "image": "/products/birthday-bunting.webp",
    "tint": "#e6dcfa",
    "variants": [
      {
        "id": "std",
        "label": "1 set",
        "price": 199,
        "mrp": 249
      }
    ],
    "stock": 45
  },
  {
    "slug": "confetti-poppers",
    "name": "Confetti Poppers",
    "category": "decor",
    "tagline": "Cue the grand entrance",
    "description": "Hand-twist poppers that burst with paper confetti.",
    "details": [
      "Do not point at faces",
      "For adult use"
    ],
    "image": "/products/confetti-poppers.webp",
    "tint": "#e6dcfa",
    "variants": [
      {
        "id": "2",
        "label": "Pack of 2",
        "price": 229,
        "mrp": 279
      },
      {
        "id": "6",
        "label": "Pack of 6",
        "price": 599,
        "mrp": 749
      }
    ],
    "stock": 28
  },
  {
    "slug": "party-tableware-set",
    "name": "Party Tableware Set",
    "category": "decor",
    "tagline": "Plates, cups and straws",
    "description": "Coordinated pastel plates, dotted cups and paper straws.",
    "details": [
      "Serves 10"
    ],
    "image": "/products/party-tableware-set.webp",
    "tint": "#e6dcfa",
    "variants": [
      {
        "id": "std",
        "label": "Serves 10",
        "price": 349,
        "mrp": 449
      }
    ],
    "stock": 17
  },
  {
    "slug": "little-star-combo",
    "name": "Little Star Combo",
    "category": "combos",
    "tagline": "A sweet, simple first celebration",
    "description": "Everything for a cosy home birthday, bundled at a better price.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat"
    ],
    "image": "/products/little-star-combo.webp",
    "tint": "#f9cfd0",
    "variants": [
      {
        "id": "std",
        "label": "1 combo",
        "price": 1299,
        "mrp": 1596
      }
    ],
    "stock": 8,
    "bestseller": true,
    "eggless": true,
    "includes": [
      "500 g vanilla confetti cake",
      "Pastel balloon bouquet",
      "Cupcake",
      "Gift box"
    ]
  },
  {
    "slug": "grand-utsav-combo",
    "leadDays": 1,
    "name": "Grand Utsav Combo",
    "category": "combos",
    "tagline": "The full-volume party",
    "description": "Our biggest bundle: tiered chocolate cake, décor and the birthday crown.",
    "details": [
      "Baked to order",
      "Keep refrigerated; best within 48 hours",
      "Contains dairy and wheat",
      "Please order a day ahead"
    ],
    "image": "/products/grand-utsav-combo.webp",
    "tint": "#f9cfd0",
    "variants": [
      {
        "id": "std",
        "label": "1 combo",
        "price": 3299,
        "mrp": 4096
      }
    ],
    "stock": 5,
    "includes": [
      "Two-tier chocolate cake",
      "Party hats",
      "Balloon bouquet",
      "Birthday crown",
      "Gift box"
    ]
  },
  {
    "slug": "sweet-tooth-hamper",
    "name": "Sweet Tooth Hamper",
    "category": "combos",
    "tagline": "A candy table in a box",
    "description": "Truffles, toffees and lollipops, ready for gifting.",
    "details": [
      "Contains dairy; may contain nuts"
    ],
    "image": "/products/sweet-tooth-hamper.webp",
    "tint": "#f9cfd0",
    "variants": [
      {
        "id": "std",
        "label": "1 hamper",
        "price": 849,
        "mrp": 1026
      }
    ],
    "stock": 11,
    "includes": [
      "Box of 6 truffles",
      "Fruit toffee jar",
      "Swirl lollipops",
      "Gift box"
    ]
  }
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const byCategory = (...ids: CategoryId[]) => products.filter((p) => ids.includes(p.category));
export const bestsellers = products.filter((p) => p.bestseller);
