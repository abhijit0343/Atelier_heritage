import { validateEnv } from '../config/env.js';
import { connectDB } from '../config/db.js';
import { Product } from '../models/Product.js';

validateEnv();
await connectDB();

const sampleProducts = [
  // 1. Heritage Ceramics
  {
    name: 'Celadon Stoneware Teapot',
    subtitle: 'Hand-thrown unglazed lid with brass arc handle',
    description: 'Forged from high-iron stoneware clay gathered along riverbeds and reduction fired at 1280°C. Finished in a subtle celadon glaze with micro-crazing that deepens in character through repeated tea rituals.',
    price: 94.00,
    originalPrice: 110.00,
    category: 'Ceramics',
    images: [
      'product-01.jpg',
      'product-02.jpg'
    ],
    variants: ['450ml', '750ml'],
    featured: true,
    rating: 4.9,
    reviewCount: 38
  },
  {
    name: 'Wabi-Sabi Matchawan Bowl',
    subtitle: 'Textured lip with tactile slip application',
    description: 'An intentionally asymmetrical ceremonial tea bowl crafted for mindful morning matcha whisking. Features a deep charcoal body kissed by ash glaze in the wood kiln.',
    price: 48.00,
    originalPrice: 55.00,
    category: 'Ceramics',
    images: [
      'product-02.jpg'
    ],
    variants: ['Matte Ash', 'Iron Rust'],
    featured: false,
    rating: 4.8,
    reviewCount: 22
  },
  {
    name: 'Ribbed Earth Vase',
    subtitle: 'Architectural silhouette in coarse terracotta',
    description: 'Sculptural fluted vessel designed to anchor dried botanical arrangements or stand solitary as an architectural statement. Unglazed exterior with waterproof interior wash.',
    price: 76.00,
    category: 'Ceramics',
    images: [
      'product-03.jpg'
    ],
    variants: ['Medium (24cm)', 'Tall (32cm)'],
    featured: true,
    rating: 4.9,
    reviewCount: 19
  },
  {
    name: 'Minimalist Espresso Tumbler Set',
    subtitle: 'Pair of double-walled porcelain cups',
    description: 'Ergonomic tumblers designed without handles to encourage warming the palms with freshly pulled single-origin roasts. Unglazed satin sand texture.',
    price: 36.00,
    category: 'Ceramics',
    images: [
      'product-04.jpg'
    ],
    variants: ['Pair (120ml)', 'Set of 4'],
    featured: false,
    rating: 4.7,
    reviewCount: 45
  },

  // 2. Specialty Botanicals & Tea
  {
    name: 'Gyokuro Imperial Green Tea',
    subtitle: 'Shade-grown single estate Uji harvest',
    description: 'Harvested from the misty hillsides of Uji, shaded from direct sunlight for three weeks to concentrate rich L-theanine and savory umami notes. Emerald green needle-plucked leaf.',
    price: 38.00,
    originalPrice: 44.00,
    category: 'Botanicals',
    images: [
      'product-05.jpg'
    ],
    variants: ['50g Tin', '100g Vacuum Pouch'],
    featured: true,
    rating: 5.0,
    reviewCount: 67
  },
  {
    name: 'Wild Mountain Oolong Reserve',
    subtitle: 'Slow wood-roasted over lychee charcoal',
    description: 'High-altitude amber liquor boasting rich notes of roasted honey, caramelized plum, and petrichor. Yields up to eight steepings without loss of aromatic complexity.',
    price: 42.00,
    category: 'Botanicals',
    images: [
      'product-06.jpg'
    ],
    variants: ['75g Tin', '150g Tin'],
    featured: false,
    rating: 4.8,
    reviewCount: 31
  },
  {
    name: 'Damask Rose & Bergamot Infusion',
    subtitle: 'Caffeine-free soothing evening blend',
    description: 'Hand-picked organic Damask rose petals balanced with cold-pressed Italian bergamot rind and crushed lavender flowers for a calming twilight herbal preparation.',
    price: 26.00,
    category: 'Botanicals',
    images: [
      'product-07.jpg'
    ],
    variants: ['80g Jar', 'Refill Bag (150g)'],
    featured: false,
    rating: 4.7,
    reviewCount: 18
  },
  {
    name: 'Smoked Pine Needle Lapsang',
    subtitle: 'Traditional Wuyi mountain red tea',
    description: 'Red tea leaves smoke-cured over smoldering pinewood fires in multi-story pine lodges. Imparts an unforgettable campfire fragrance paired with dried longan sweetness.',
    price: 32.00,
    category: 'Botanicals',
    images: [
      'product-08.jpg'
    ],
    variants: ['100g Tin'],
    featured: false,
    rating: 4.9,
    reviewCount: 29
  },

  // 3. Handcrafted Home & Living
  {
    name: 'Solid Walnut Cutting Board',
    subtitle: 'End-grain sustainably harvested American walnut',
    description: 'Gentle on Japanese steel knife edges, this heirloom end-grain butcher board is conditioned with pure food-grade beeswax and walnut oil. Chamfered finger grips underneath.',
    price: 120.00,
    originalPrice: 140.00,
    category: 'Living',
    images: [
      'product-09.jpg'
    ],
    variants: ['Standard (35x25cm)', 'Grand (45x32cm)'],
    featured: true,
    rating: 4.9,
    reviewCount: 52
  },
  {
    name: 'Hand-Cast Brass Candle Sconce',
    subtitle: 'Unlacquered solid bell brass casting',
    description: 'Cast in sand molds using traditional foundry techniques. Designed to hold standard beeswax tapers, catching molten wax drops while aging into a deep golden patina.',
    price: 68.00,
    category: 'Living',
    images: [
      'product-10.jpg'
    ],
    variants: ['Polished Brass', 'Antiqued Patina'],
    featured: false,
    rating: 4.8,
    reviewCount: 14
  },
  {
    name: 'Linen Twill Table Runner',
    subtitle: 'Stonewashed French flax in natural oat',
    description: 'Woven from long-staple Normandy flax and pre-washed for effortless drape and relaxed texture. Becomes increasingly soft with each domestic washing cycle.',
    price: 54.00,
    category: 'Living',
    images: [
      'product-11.jpg'
    ],
    variants: ['180cm length', '240cm length'],
    featured: false,
    rating: 4.6,
    reviewCount: 27
  },
  {
    name: 'Blown Glass Carafe with Oak Sphere',
    subtitle: 'Borosilicate vessel with hand-turned stopper',
    description: 'Featherlight heat-resistant borosilicate glass with hand-pulled precision spout. Topped with an aromatic European white oak spherical stopper.',
    price: 58.00,
    category: 'Living',
    images: [
      'product-12.jpg'
    ],
    variants: ['1.0 Liter', '1.5 Liter'],
    featured: false,
    rating: 4.8,
    reviewCount: 40
  },

  // 4. Leather & Heritage Goods
  {
    name: 'Full-Grain Bridle Leather Tote',
    subtitle: 'Saddle-stitched vegetable-tanned cowhide',
    description: 'Hand-cut from heavy 3.5mm Tuscan vegetable-tanned shoulder hide. Built with solid copper rivets hammered by hand, internal key lanyard, and spacious unlined cavity.',
    price: 245.00,
    originalPrice: 280.00,
    category: 'Leathercraft',
    images: [
      'product-13.jpg'
    ],
    variants: ['Cognac Tan', 'Olive Forest', 'Onyx Black'],
    featured: true,
    rating: 5.0,
    reviewCount: 88
  },
  {
    name: 'Cordovan Minimalist Card Case',
    subtitle: 'Slim bi-fold in shell cordovan leather',
    description: 'Refined vegetable-tanned horsehide celebrated for glass-smooth grain and longevity. Fits comfortably in tailored jackets without disrupting your pocket silhouette.',
    price: 85.00,
    category: 'Leathercraft',
    images: [
      'product-14.jpg'
    ],
    variants: ['Burgundy #8', 'Whiskey Gold'],
    featured: false,
    rating: 4.9,
    reviewCount: 63
  },
  {
    name: 'Waxed Canvas & Leather Field Roll',
    subtitle: 'Heavy Scottish canvas with latigo leather strap',
    description: 'Protective multi-compartment roll for calligraphy instruments, drawing pens, or carving chisels. Weather-resistant Martexin wax finish.',
    price: 64.00,
    category: 'Leathercraft',
    images: [
      'product-15.jpg'
    ],
    variants: ['Field Tan', 'Cypress Green'],
    featured: false,
    rating: 4.7,
    reviewCount: 19
  },
  {
    name: 'Key Clochette with Solid Brass Shackle',
    subtitle: 'Suspended leather bell with screw shackle',
    description: 'Elegant cover that encloses noisy house keys to prevent phone screen scratches. Hung from a waxed braided cord that loops securely onto bag handles.',
    price: 28.00,
    category: 'Leathercraft',
    images: [
      'product-16.jpg'
    ],
    variants: ['Chestnut', 'Dark Green'],
    featured: false,
    rating: 4.8,
    reviewCount: 34
  },

  // 5. Fragrance & Atelier Care
  {
    name: 'Hinoki Wood & Vetiver Candle',
    subtitle: 'Non-GMO coconut soy wax with wood wick',
    description: 'Evokes meditative strolls through ancient Kiso valley cedar forests. Fragranced with Japanese Hinoki cypress needles, Haitian vetiver root, and smoky frankincense.',
    price: 44.00,
    category: 'Fragrance',
    images: [
      'product-17.jpg'
    ],
    variants: ['280g (65h burn)'],
    featured: true,
    rating: 4.9,
    reviewCount: 74
  },
  {
    name: 'Smoked Incense Cones in Brass Tin',
    subtitle: 'Pure pressed aromatic woods and resins',
    description: 'Pressed sandalwood, agarwood, and sweet myrrh paste formulated without synthetic binders or bamboo sticks. Produces velvety plumes of clean white scent.',
    price: 24.00,
    category: 'Fragrance',
    images: [
      'product-18.jpg'
    ],
    variants: ['Box of 30 cones'],
    featured: false,
    rating: 4.8,
    reviewCount: 51
  },
  {
    name: 'Botanical Cold-Process Body Soap',
    subtitle: 'Saponified olive and cold-pressed babassu oils',
    description: 'Slow-cured for eight weeks in cedar drying racks. Infused with crushed nettle leaves, French green clay, and rosemary steam-distilled essential oils.',
    price: 16.00,
    category: 'Fragrance',
    images: [
      'product-19.jpg'
    ],
    variants: ['Cedar Nettle', 'Wild Lavender'],
    featured: false,
    rating: 4.9,
    reviewCount: 92
  },
  {
    name: 'Amber Glass Room Mist',
    subtitle: 'Organic sugarcane alcohol with essential botanicals',
    description: 'Fine aerosolized mist featuring crisp eucalyptus globulus, crushed cardamon, and warm Atlas cedarwood. Transforms living chambers in two gentle spritzes.',
    price: 38.00,
    category: 'Fragrance',
    images: [
      'product-20.jpg'
    ],
    variants: ['100ml Glass Bottle'],
    featured: false,
    rating: 4.7,
    reviewCount: 37
  }
];

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');
    await Product.deleteMany({});
    console.log('Cleared existing products.');

    const created = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${created.length} products across 5 categories.`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
