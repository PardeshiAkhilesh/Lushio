import { CatalogProduct, ProductCategory, ProductFaq, ProductOffer, ProductReview } from "@/types/product";
import { PRODUCT_UNIVERSES } from "./products";

const DEFAULT_OFFERS: ProductOffer[] = [
  { title: "Get 10% off on above ₹1,499", code: "Save10" },
  { title: "Free shipping on all orders above ₹499", note: "Offer applied at checkout" },
];

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: "rev-1",
    author: "DRISHTI K.",
    date: "31/10/2024",
    rating: 4,
    title: "Effective & clean formula",
    comment: "The product has helped solve infestations and keep my indoor plants thriving without harsh chemical smell.",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Gitanjali D.",
    date: "27/10/2024",
    rating: 5,
    title: "Amazing product",
    comment: "Amazing product... my plants look healthier and more vibrant within two weeks of regular use.",
    verified: true,
  },
];

const PEST_FAQS: ProductFaq[] = [
  {
    q: "Do you spray neem oil on soil or leaves?",
    a: "Spray evenly on both the top and underside of leaves where pests hide. Avoid soaking the soil directly unless treating soil gnats.",
  },
  {
    q: "How long does neem oil spray last on plants?",
    a: "Once applied, it provides protection for 7 to 10 days. Reapply after heavy watering or rain.",
  },
  {
    q: "Can you put too much neem oil on plants?",
    a: "Yes, over-application in direct harsh sunlight can cause leaf burn. Always spray in the early morning or late evening.",
  },
  {
    q: "Which plants are sensitive to neem oil?",
    a: "Delicate ferns, thin-leafed herbs, and stressed seedlings can be sensitive. Test on a single leaf 24 hours before full application.",
  },
  {
    q: "How effective is neem oil for plants?",
    a: "Cold-pressed neem oil disrupts the feeding and breeding cycle of aphids, mealybugs, spider mites, and whiteflies naturally.",
  },
];

const SOIL_FAQS: ProductFaq[] = [
  {
    q: "Is this potting mix ready to use out of the bag?",
    a: "Yes, it is pre-screened, balanced, and ready to use directly for repotting indoor plants, herbs, and container gardens.",
  },
  {
    q: "Does it help with drainage and root aeration?",
    a: "Yes, the porous organic blend prevents waterlogging while retaining optimal moisture around the root zone.",
  },
  {
    q: "How often should I top up or repot?",
    a: "Top up 1–2 inches every 3 months and repot fast-growing plants once every 12 to 18 months.",
  },
];

const FERTILIZER_FAQS: ProductFaq[] = [
  {
    q: "How often should I feed my indoor plants?",
    a: "Feed once every 2–4 weeks during active spring and summer growth, and reduce to once every 6 weeks in winter.",
  },
  {
    q: "Is it safe for edible herbs and vegetable pots?",
    a: "Yes, our botanical and organic nutrient blends are safe for kitchen herbs, fruiting plants, and ornamental foliage.",
  },
];

const DECOR_FAQS: ProductFaq[] = [
  {
    q: "Are these suitable for both indoor and balcony setups?",
    a: "Yes, all gardening decor pieces are weather-resistant and designed to complement indoor shelves, tabletops, and balconies.",
  },
  {
    q: "How do I clean or maintain the decor?",
    a: "Rinse pebbles or wipe planters with a damp cloth periodically to keep them looking fresh.",
  },
];

interface RawProductInput {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  badge?: string;
  rating: number;
  reviewsCount: number;
  price: number;
  originalPrice: number;
  shortDescription: string;
  aboutBullets: string[];
  specs: { label: string; value: string }[];
  faqs: ProductFaq[];
}

function buildNewProducts(): CatalogProduct[] {
  const items: RawProductInput[] = [
    // --- SOIL (11) ---
    {
      id: "soil-01",
      slug: "garden-red-soil",
      name: "Garden Red Soil",
      category: "Soil",
      badge: "43% OFF",
      rating: 4.7,
      reviewsCount: 15,
      price: 199,
      originalPrice: 349,
      shortDescription: "Nutrient-rich natural red garden soil for strong root anchorage and healthy outdoor & indoor beds.",
      aboutBullets: [
        "Rich in iron and natural trace minerals for vigorous root development.",
        "Ideal base medium for flowering shrubs, vegetable beds, and terrace planters.",
        "Cleanly screened to remove stones and coarse debris.",
      ],
      specs: [
        { label: "Soil Type", value: "Natural Red Loam" },
        { label: "Best For", value: "Outdoor & Terrace Gardens" },
        { label: "Format", value: "Ready-to-Use Bag" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-02",
      slug: "organic-veggie-mix-5kg",
      name: "Organic Veggie Mix — 5 Kg",
      category: "Soil",
      badge: "48% OFF",
      rating: 5.0,
      reviewsCount: 10,
      price: 369,
      originalPrice: 699,
      shortDescription: "Complete organic growing substrate formulated for kitchen gardens, tomatoes, and leafy greens.",
      aboutBullets: [
        "Enriched with aged compost and natural humus for steady nutrient release.",
        "Balanced moisture retention keeps vegetable roots hydrated without sogginess.",
        "100% organic and safe for edible crops.",
      ],
      specs: [
        { label: "Weight", value: "5 kg" },
        { label: "Composition", value: "Compost, Cocopeat & Loam" },
        { label: "Best For", value: "Vegetables & Kitchen Herbs" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-03",
      slug: "perlite-250gm",
      name: "Perlite — 250 gm",
      category: "Soil",
      badge: "34% OFF",
      rating: 4.9,
      reviewsCount: 34,
      price: 199,
      originalPrice: 299,
      shortDescription: "Lightweight volcanic glass granules that dramatically improve soil aeration and drainage.",
      aboutBullets: [
        "Prevents root rot by creating micro air pockets in dense potting mixes.",
        "Sterile, pH-neutral, and lightweight for container gardening.",
        "Essential amendment for aroids, succulents, and propagation trays.",
      ],
      specs: [
        { label: "Weight", value: "250 gm" },
        { label: "pH", value: "Neutral (6.5–7.5)" },
        { label: "Best For", value: "Aroids, Succulents & Seedlings" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-04",
      slug: "cactus-succulent-potting-mix",
      name: "Cactus & Succulent Potting Mix — 5 kg",
      category: "Soil",
      badge: "43% OFF",
      rating: 5.0,
      reviewsCount: 19,
      price: 399,
      originalPrice: 699,
      shortDescription: "Fast-draining gritty potting blend engineered specifically for cacti, jade, and desert succulents.",
      aboutBullets: [
        "Rapid drainage prevents stem rot and overwatering stress.",
        "Balanced coarse sand, pumice, and organic matter.",
        "Ready to use straight from the bag.",
      ],
      specs: [
        { label: "Weight", value: "5 kg" },
        { label: "Drainage", value: "Fast-Draining Grit" },
        { label: "Best For", value: "Cacti & Succulents" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-05",
      slug: "garden-soil-mix",
      name: "Garden Soil Mix",
      category: "Soil",
      badge: "Bestseller",
      rating: 4.9,
      reviewsCount: 150,
      price: 349,
      originalPrice: 499,
      shortDescription: "All-purpose cow manure & red soil potting mix blended for lush foliage and flowering pots.",
      aboutBullets: [
        "Balanced blend of natural red soil and aged cow manure.",
        "Supports healthy root establishment for newly potted plants.",
        "Free from weed seeds and synthetic fillers.",
      ],
      specs: [
        { label: "Type", value: "All-Purpose Potting Mix" },
        { label: "Best For", value: "Houseplants & Balcony Pots" },
        { label: "Format", value: "Ready-to-Use" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-06",
      slug: "pot-o-mix-5kg",
      name: "Pot-O-Mix — 5 Kg Potting Mix",
      category: "Soil",
      badge: "Bestseller",
      rating: 4.9,
      reviewsCount: 67,
      price: 379,
      originalPrice: 599,
      shortDescription: "Enriched soil-less potting mix crafted for indoor plants, balconies, and container gardens.",
      aboutBullets: [
        "Lightweight soil-less blend with superior aeration and drainage.",
        "Enriched with organic nutrients for up to 3 months of steady growth.",
        "Clean and mess-free for indoor repotting.",
      ],
      specs: [
        { label: "Weight", value: "5 kg" },
        { label: "Type", value: "Enriched Soil-less Mix" },
        { label: "Best For", value: "Indoor & Balcony Plants" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-07",
      slug: "cocopeat-block",
      name: "Cocopeat Block",
      category: "Soil",
      badge: "Bestseller",
      rating: 4.8,
      reviewsCount: 119,
      price: 199,
      originalPrice: 349,
      shortDescription: "Compressed & sterilized coconut coir block that expands into fluffy moisture-retentive potting media.",
      aboutBullets: [
        "Holds up to 8x its weight in water while keeping roots oxygenated.",
        "Ideal for seed starting, indoor foliage, and soil conditioning.",
        "100% biodegradable and sustainable.",
      ],
      specs: [
        { label: "Format", value: "Compressed Coir Block" },
        { label: "EC Level", value: "Low EC (Washed)" },
        { label: "Best For", value: "Seedlings & Indoor Foliage" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-08",
      slug: "featherlite-200g",
      name: "Featherlite — 200 gm",
      category: "Soil",
      badge: "41% OFF",
      rating: 4.8,
      reviewsCount: 24,
      price: 149,
      originalPrice: 249,
      shortDescription: "Pre-washed porous pumice stones for superior root aeration and succulent top-dressing.",
      aboutBullets: [
        "Prevents soil compaction and keeps roots well-aerated.",
        "Ideal for succulents, cacti, and bonsai mixes.",
        "Reusable, pH-neutral volcanic stone.",
      ],
      specs: [
        { label: "Weight", value: "200 gm" },
        { label: "Material", value: "Natural Porous Pumice" },
        { label: "Best For", value: "Succulents & Bonsai" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-09",
      slug: "moss-500g",
      name: "Sphagnum Moss — 500 gm",
      category: "Soil",
      rating: 4.9,
      reviewsCount: 14,
      price: 399,
      originalPrice: 499,
      shortDescription: "Natural moisture-retentive moss ideal for orchids, bonsai top-dressing, and air-layering.",
      aboutBullets: [
        "Retains clean moisture around delicate epiphytic roots.",
        "Ideal for orchids, moss poles, and terrariums.",
        "100% natural, chemical-free botanical moss.",
      ],
      specs: [
        { label: "Weight", value: "500 gm" },
        { label: "Type", value: "Natural Dried Moss" },
        { label: "Best For", value: "Orchids, Bonsai & Propagation" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-10",
      slug: "decompressed-coco-peat-powder",
      name: "Decompressed Coco Peat Powder",
      category: "Soil",
      badge: "56% OFF",
      rating: 4.8,
      reviewsCount: 31,
      price: 359,
      originalPrice: 799,
      shortDescription: "Ready-to-use expanded coco peat powder — no soaking required, just scoop and grow.",
      aboutBullets: [
        "Pre-expanded and ready to mix directly with potting soil.",
        "100% natural, chemical-free, and weed-free.",
        "Boosts moisture retention in container mixes.",
      ],
      specs: [
        { label: "Format", value: "Decompressed Powder" },
        { label: "Preparation", value: "Ready to Use (No Soaking)" },
        { label: "Best For", value: "Container Gardening" },
      ],
      faqs: SOIL_FAQS,
    },
    {
      id: "soil-11",
      slug: "hydrostone-leca-balls-6l",
      name: "Hydrostone LECA Balls — 6 Litre",
      category: "Soil",
      badge: "21% OFF",
      rating: 4.9,
      reviewsCount: 10,
      price: 399,
      originalPrice: 499,
      shortDescription: "Lightweight expanded clay aggregate (LECA) for hydroponics, drainage layers, and soil aeration.",
      aboutBullets: [
        "Ideal neutral media for semi-hydroponics and orchid pots.",
        "Prevents root rot when used as a pot bottom drainage layer.",
        "Reusable, odorless, and pH-neutral clay pebbles.",
      ],
      specs: [
        { label: "Volume", value: "6 Litre" },
        { label: "Material", value: "Expanded Clay Aggregate" },
        { label: "Best For", value: "Hydroponics & Drainage" },
      ],
      faqs: SOIL_FAQS,
    },

    // --- PESTICIDE (6) ---
    {
      id: "pest-01",
      slug: "neem-oil-100ml",
      name: "Neem Oil Plant Protective Spray — 100 ml",
      category: "Pesticide",
      badge: "34% OFF",
      rating: 4.7,
      reviewsCount: 23,
      price: 199,
      originalPrice: 299,
      shortDescription: "Cold-pressed neem oil protection against aphids, mites, and fungal threats.",
      aboutBullets: [
        "Defend your garden against pests and diseases with pure neem oil.",
        "Provides a protective shield against aphids, mealybugs, and fungal threats.",
        "Eco-friendly, plant-safe, and easy to apply.",
      ],
      specs: [
        { label: "Net Quantity", value: "100 ml" },
        { label: "Active Ingredient", value: "Cold-Pressed Neem Oil" },
        { label: "Target Pests", value: "Aphids, Mites, Mealybugs" },
      ],
      faqs: PEST_FAQS,
    },
    {
      id: "pest-02",
      slug: "mealy-shield-100ml",
      name: "Mealy Shield Preventive Coat Spray — 100 ml",
      category: "Pesticide",
      rating: 4.9,
      reviewsCount: 14,
      price: 299,
      originalPrice: 399,
      shortDescription: "Targeted preventive coat spray formulated to stop mealybugs and whiteflies on indoor foliage.",
      aboutBullets: [
        "Penetrates waxy mealybug coatings for fast, visible relief.",
        "Safe for hibiscus, succulents, and indoor ornamental foliage.",
        "Leaves zero harsh chemical odor indoors.",
      ],
      specs: [
        { label: "Net Quantity", value: "100 ml" },
        { label: "Application", value: "Foliar Spray" },
        { label: "Target Pests", value: "Mealybugs & Whiteflies" },
      ],
      faqs: PEST_FAQS,
    },
    {
      id: "pest-03",
      slug: "herbal-ant-repellent-spray",
      name: "Herbal Black & Red Ant Repellent Spray",
      category: "Pesticide",
      badge: "21% OFF",
      rating: 4.7,
      reviewsCount: 18,
      price: 399,
      originalPrice: 499,
      shortDescription: "Plant-safe herbal spray that repels black and red ants around pots, kitchen counters, and balconies.",
      aboutBullets: [
        "Herbal botanical formula safe around indoor plants and homes.",
        "Creates an effective barrier against ant trails near planters.",
        "Ready-to-use trigger spray bottle.",
      ],
      specs: [
        { label: "Format", value: "Ready-to-Use Spray" },
        { label: "Formula", value: "Herbal Botanical Extract" },
        { label: "Target", value: "Black & Red Ants" },
      ],
      faqs: PEST_FAQS,
    },
    {
      id: "pest-04",
      slug: "ant-repellent-gel-50ml",
      name: "Ant Repellent Herbal Gel — 50 ml",
      category: "Pesticide",
      badge: "77% OFF",
      rating: 4.6,
      reviewsCount: 12,
      price: 69,
      originalPrice: 299,
      shortDescription: "Precision dropper herbal gel to deter ants from plant pots and indoor ledges.",
      aboutBullets: [
        "Easy dropper application along pot rims and ant entry points.",
        "Non-toxic herbal formula.",
        "Compact 50 ml amber glass bottle.",
      ],
      specs: [
        { label: "Net Quantity", value: "50 ml" },
        { label: "Format", value: "Precision Dropper Gel" },
        { label: "Target", value: "Ants" },
      ],
      faqs: PEST_FAQS,
    },
    {
      id: "pest-05",
      slug: "mealybug-magic-spray",
      name: "Mealybug Magic Spray for Plants",
      category: "Pesticide",
      badge: "Bestseller",
      rating: 4.6,
      reviewsCount: 64,
      price: 399,
      originalPrice: 999,
      shortDescription: "Bestselling ready-to-use botanical spray to eliminate stubborn mealybug infestations.",
      aboutBullets: [
        "Fast-acting foliar spray for hibiscus, crotons, and indoor foliage.",
        "Clears white cottony mealybug clusters without harming new buds.",
        "Ready-to-use trigger bottle.",
      ],
      specs: [
        { label: "Format", value: "Trigger Spray" },
        { label: "Target Pests", value: "Mealybugs, Aphids, Scale" },
        { label: "Best For", value: "Flowering & Foliage Plants" },
      ],
      faqs: PEST_FAQS,
    },
    {
      id: "pest-06",
      slug: "neem-guard-500ml",
      name: "Neem Guard Ready-to-Use Neem Oil Spray — 500 ml",
      category: "Pesticide",
      badge: "Bestseller",
      rating: 4.6,
      reviewsCount: 18,
      price: 299,
      originalPrice: 399,
      shortDescription: "Ready-to-use 500 ml neem oil pest control spray for effortless foliar protection.",
      aboutBullets: [
        "Defend your garden against pests and diseases with Neem Guard, a potent neem oil pest control spray.",
        "Applied as a foliar spray, this natural solution provides a protective shield against aphids, mealybugs, and fungal threats.",
        "Safeguarding foliage and nurturing plant health, NeemGuard is eco-friendly and safe for plants.",
        "Protect your green haven by applying NeemGuard regularly, ensuring a pest-free environment while promoting natural plant growth and resilience.",
      ],
      specs: [
        { label: "Net Quantity", value: "500 ml" },
        { label: "Format", value: "Ready-to-Use Trigger Spray" },
        { label: "Shelf Life", value: "24 Months" },
      ],
      faqs: PEST_FAQS,
    },

    // --- FERTILIZER (26) ---
    ...[
      { slug: "bone-meal", name: "Organic Bone Meal", price: 199, mrp: 299, rating: 5.0, reviews: 14, badge: "34% OFF" },
      { slug: "tulsi-pushti-1kg", name: "Tulsi Pushti — 1 kg", price: 249, mrp: 449, rating: 4.8, reviews: 21, badge: "New Arrival" },
      { slug: "goat-manure-1kg", name: "Goat Manure — 1 Kg", price: 499, mrp: 699, rating: 4.8, reviews: 15 },
      { slug: "rooting-hormone-powder-50g", name: "Rooting Hormone Powder — 50 g", price: 239, mrp: 299, rating: 4.8, reviews: 22, badge: "21% OFF" },
      { slug: "rose-royale-fertiliser-500gm", name: "Rose Royale Fertiliser — 500 gm", price: 249, mrp: 449, rating: 4.9, reviews: 19, badge: "New Arrival" },
      { slug: "potash-meal-1kg", name: "Potash Meal — 1 kg", price: 199, mrp: 399, rating: 4.8, reviews: 16, badge: "51% OFF" },
      { slug: "epsom-salt-1kg", name: "Epsom Salt — 1 kg", price: 199, mrp: 299, rating: 4.9, reviews: 29, badge: "34% OFF" },
      { slug: "plant-food-green-sticks", name: "Plant Food Fertilizer Green Sticks", price: 299, mrp: 399, rating: 4.9, reviews: 58, badge: "Bestseller" },
      { slug: "vermicompost", name: "Vermicompost", price: 199, mrp: 299, rating: 4.9, reviews: 115, badge: "Bestseller" },
      { slug: "cow-manure", name: "Cow Manure", price: 199, mrp: 299, rating: 4.9, reviews: 111, badge: "Bestseller" },
      { slug: "plant-food-green-bloom-sticks", name: "Plant Food Fertilizer Stick — Green & Bloom", price: 499, mrp: 799, rating: 4.8, reviews: 32, badge: "38% OFF" },
      { slug: "mustard-cake-powder", name: "Mustard Cake Powder", price: 229, mrp: 499, rating: 4.8, reviews: 27, badge: "55% OFF" },
      { slug: "rootmaster-sticks", name: "Plant Food Fertilizer Sticks — Rootmaster", price: 329, mrp: 399, rating: 4.8, reviews: 18, badge: "18% OFF" },
      { slug: "humic-acid-powder-1kg", name: "Humic Acid Powder Fertilizer — 1 Kg", price: 399, mrp: 499, rating: 4.8, reviews: 22, badge: "21% OFF" },
      { slug: "bio-dap-fertilizer", name: "Bio DAP Fertilizer for Plants", price: 199, mrp: 299, rating: 4.7, reviews: 17, badge: "34% OFF" },
      { slug: "neem-cake-powder", name: "Neem Cake Powder", price: 199, mrp: 299, rating: 4.9, reviews: 33, badge: "34% OFF" },
      { slug: "plant-tonic-spray-500ml", name: "Plant Tonic Ready-to-Use Spray — 500 ml", price: 279, mrp: 399, rating: 4.7, reviews: 11, badge: "31% OFF" },
      { slug: "plant-food-bloom-sticks", name: "Plant Food Fertilizer Bloom Sticks", price: 299, mrp: 399, rating: 4.8, reviews: 17, badge: "26% OFF" },
      { slug: "npk-00-52-34", name: "Instagrow NPK 00:52:34 Fertilizer", price: 249, mrp: 399, rating: 4.8, reviews: 19, badge: "38% OFF" },
      { slug: "lucky-bamboo-fertilizer", name: "Lucky Bamboo Fertilizer", price: 199, mrp: 399, rating: 4.9, reviews: 16 },
      { slug: "npk-19-19-19", name: "Instagrow NPK 19:19:19 Fertilizer", price: 169, mrp: 399, rating: 4.8, reviews: 24 },
      { slug: "grow-tab", name: "Grow TAB Plant Nutrition Tablets", price: 299, mrp: 399, rating: 4.7, reviews: 14 },
      { slug: "plant-fertilizer-pellets-1kg", name: "Plant Fertilizer Pellets — 1 Kg", price: 299, mrp: 399, rating: 4.8, reviews: 28, badge: "26% OFF" },
      { slug: "leafresh-plant-shampoo-100ml", name: "Leafresh Plant Shampoo — 100 ml", price: 249, mrp: 299, rating: 4.8, reviews: 21, badge: "17% OFF" },
      { slug: "humic-acid-spray-500ml", name: "Humic Acid Ready-to-Use Spray — 500 ml", price: 249, mrp: 399, rating: 4.7, reviews: 15, badge: "38% OFF" },
      { slug: "humic-fulvic-liquid-1l", name: "Humic & Fulvic Acid Liquid Fertilizer — 1 L", price: 299, mrp: 699, rating: 4.8, reviews: 19, badge: "58% OFF" },
    ].map((f, idx) => ({
      id: `fert-${String(idx + 1).padStart(2, "0")}`,
      slug: f.slug,
      name: f.name,
      category: "Fertilizer" as ProductCategory,
      badge: f.badge,
      rating: f.rating,
      reviewsCount: f.reviews,
      price: f.price,
      originalPrice: f.mrp,
      shortDescription: "Balanced botanical & organic plant nutrition for stronger roots, lush foliage, and vibrant blooms.",
      aboutBullets: [
        "Delivers essential macro and micronutrients for steady, healthy plant growth.",
        "Improves soil microbial activity and nutrient uptake.",
        "Easy to apply for indoor pots, balcony planters, and terrace gardens.",
      ],
      specs: [
        { label: "Category", value: "Plant Nutrition & Fertilizer" },
        { label: "Usage", value: "Every 2–4 weeks" },
        { label: "Suitable For", value: "Indoor & Outdoor Plants" },
      ],
      faqs: FERTILIZER_FAQS,
    })),

    // --- GARDENING DECOR (8) ---
    ...[
      { slug: "pebbles-white-1kg", name: "Pebbles White — 1 kg", price: 345, mrp: 420, rating: 4.8, reviews: 19, badge: "18% OFF" },
      { slug: "sustee-watermeter", name: "Sustee Watermeter", price: 699, mrp: 749, rating: 4.9, reviews: 24, badge: "7% OFF" },
      { slug: "onyx-ruby-polished-pebbles-1kg", name: "Onyx Ruby Polished Pebbles — 1 Kg", price: 475, mrp: 699, rating: 4.8, reviews: 14 },
      { slug: "onyx-yellow-polished-pebbles-1kg", name: "Onyx Yellow Polished Pebbles — 1 Kg", price: 475, mrp: 865, rating: 4.8, reviews: 16, badge: "46% OFF" },
      { slug: "black-polished-pebbles-1kg", name: "Black Polished Pebbles — 1 Kg", price: 345, mrp: 499, rating: 4.9, reviews: 21 },
      { slug: "onyx-sea-blue-polished-pebbles-1kg", name: "Onyx Sea Blue Polished Pebbles — 1 Kg", price: 475, mrp: 699, rating: 4.7, reviews: 12 },
      { slug: "pebbles-coloured-1kg", name: "Pebbles Coloured — 1 kg", price: 510, mrp: 699, rating: 4.8, reviews: 18 },
      { slug: "onyx-mixed-colors-polished-pebbles-1kg", name: "Onyx Mixed Colors Polished Pebbles — 1 Kg", price: 475, mrp: 865, rating: 4.9, reviews: 22 },
    ].map((d, idx) => ({
      id: `decor-${String(idx + 1).padStart(2, "0")}`,
      slug: d.slug,
      name: d.name,
      category: "Gardening Decor" as ProductCategory,
      badge: d.badge,
      rating: d.rating,
      reviewsCount: d.reviews,
      price: d.price,
      originalPrice: d.mrp,
      shortDescription: "Thoughtfully curated decorative stones and plant care accessories to elevate indoor plant corners.",
      aboutBullets: [
        "Designed to complement modern indoor living spaces, planters, and terrariums.",
        "Smooth polished finish helps retain topsoil moisture and keeps pots tidy.",
        "Pairs effortlessly with Lushio botanical care essentials.",
      ],
      specs: [
        { label: "Category", value: "Gardening Decor" },
        { label: "Placement", value: "Indoor & Balcony Planters" },
        { label: "Care", value: "Rinse with water as needed" },
      ],
      faqs: DECOR_FAQS,
    })),
  ];

  return items.map((item) => {
    const imgPath = `/images/products/cropped/${item.slug}.jpg`;
    return {
      ...item,
      image: imgPath,
      gallery: [imgPath, imgPath, imgPath],
      offers: DEFAULT_OFFERS,
      specifications: item.specs,
      reviews: DEFAULT_REVIEWS,
      options: [
        {
          label: "Standard",
          value: "standard",
          price: item.price,
          originalPrice: item.originalPrice,
          discountPercent: Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100),
        },
      ],
    };
  });
}

const UNIVERSE_CATALOG_ITEMS: CatalogProduct[] = PRODUCT_UNIVERSES.map((u) => ({
  id: u.id,
  slug: u.slug,
  name: `${u.name} — ${u.editorialTitle}`,
  category: u.category,
  badge: u.badge,
  rating: u.rating,
  reviewsCount: u.reviewsCount,
  price: u.options[0].price,
  originalPrice: u.options[0].originalPrice,
  image: u.image,
  gallery: [u.image, u.image, u.image],
  shortDescription: u.shortDescription,
  aboutBullets: u.editorialDetails,
  offers: DEFAULT_OFFERS,
  specifications: [
    { label: "Net Quantity", value: u.netQuantity },
    { label: "Category", value: u.category },
    { label: "Formula", value: u.labelCopy.tagline },
  ],
  faqs: u.category === "Fertilisers" ? FERTILIZER_FAQS : SOIL_FAQS,
  reviews: DEFAULT_REVIEWS,
  options: u.options,
  universeIndex: u.index,
}));

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  ...UNIVERSE_CATALOG_ITEMS,
  ...buildNewProducts(),
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((p) => p.slug === slug);
}
