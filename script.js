const demoProducts = [
  // PHONES (10 items)
  {
    id: 1,
    title: "Apple iPhone 15 Pro Max (256GB)",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 1199.21,
    oldPrice: 1299.21,
    rating: 4.8,
    reviews: 326,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra (512GB)",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 1299.00,
    oldPrice: 1399.00,
    rating: 4.7,
    reviews: 184,
    badge: "New",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    title: "Google Pixel 9 Pro XL (256GB)",
    category: "Phone",
    store: "Target",
    price: 1099.00,
    oldPrice: 1199.00,
    rating: 4.8,
    reviews: 210,
    badge: "AI Powered",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    title: "OnePlus 12 5G (512GB - Silky Black)",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 799.99,
    oldPrice: 899.99,
    rating: 4.7,
    reviews: 145,
    badge: "Fast Charge",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 5,
    title: "Motorola Razr+ 2024 Foldable Phone",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 899.99,
    oldPrice: 999.99,
    rating: 4.6,
    reviews: 98,
    badge: "Foldable",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    title: "Sony Xperia 1 VI 5G Smartphone",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 1299.99,
    oldPrice: 1399.99,
    rating: 4.5,
    reviews: 64,
    badge: "Pro Camera",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 7,
    title: "ASUS ROG Phone 8 Pro Gaming Phone",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 1199.99,
    oldPrice: 1299.99,
    rating: 4.9,
    reviews: 182,
    badge: "Gaming Pick",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 8,
    title: "Xiaomi 14 Ultra Photography Edition",
    category: "Phone",
    store: "Target",
    price: 1149.00,
    oldPrice: 1249.00,
    rating: 4.8,
    reviews: 115,
    badge: "Leica Optics",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 9,
    title: "Nothing Phone (2) 256GB Dark Grey",
    category: "Phone",
    store: "Target",
    price: 649.00,
    oldPrice: 699.00,
    rating: 4.6,
    reviews: 230,
    badge: "Glyph Design",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 10,
    title: "Samsung Galaxy Z Fold6 512GB AI Phone",
    category: "Phone",
    store: "Best Buy U.S.",
    price: 1899.99,
    oldPrice: 2019.99,
    rating: 4.8,
    reviews: 310,
    badge: "Flagship",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400"
  },

  // LAPTOPS (10 items)
  {
    id: 11,
    title: "Apple MacBook Pro 16\" M3 Max (36GB RAM)",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 3499.00,
    oldPrice: 3699.00,
    rating: 4.9,
    reviews: 412,
    badge: "Pro Choice",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 12,
    title: "ASUS ProArt PX13 3K OLED Creator Laptop",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 1619.99,
    oldPrice: 1799.99,
    rating: 4.8,
    reviews: 438,
    badge: "Creator Edition",
    image: "assets/images/asus_laptop.png"
  },
  {
    id: 13,
    title: "Dell XPS 16 4K OLED Ultra Core Ultra 9",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 2399.00,
    oldPrice: 2599.00,
    rating: 4.7,
    reviews: 189,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 14,
    title: "Lenovo ThinkPad X1 Carbon Gen 12 AI Laptop",
    category: "Laptop",
    store: "Target",
    price: 1749.00,
    oldPrice: 1949.00,
    rating: 4.8,
    reviews: 255,
    badge: "Business Pick",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 15,
    title: "HP Spectre x360 14\" 2-in-1 2.8K OLED",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 1499.99,
    oldPrice: 1649.99,
    rating: 4.7,
    reviews: 310,
    badge: "Top 2-in-1",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 16,
    title: "ASUS ROG Zephyrus G16 OLED Gaming Laptop",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 1999.99,
    oldPrice: 2199.99,
    rating: 4.9,
    reviews: 375,
    badge: "Ultra Thin Gaming",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 17,
    title: "Razer Blade 16 QHD+ Mini-LED RTX 4090",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 3799.99,
    oldPrice: 3999.99,
    rating: 4.8,
    reviews: 140,
    badge: "Extreme Power",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 18,
    title: "Acer Swift Go 14 OLED AI PC Core Ultra",
    category: "Laptop",
    store: "Target",
    price: 899.99,
    oldPrice: 999.99,
    rating: 4.6,
    reviews: 198,
    badge: "Value Pick",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 19,
    title: "Microsoft Surface Laptop 6 15\" Touchscreen",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: 1399.00,
    oldPrice: 1499.00,
    rating: 4.7,
    reviews: 220,
    badge: "Sleek Build",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 20,
    title: "MSI Prestige 16 AI Evo Studio Laptop",
    category: "Laptop",
    store: "Target",
    price: 1299.99,
    oldPrice: 1449.99,
    rating: 4.7,
    reviews: 165,
    badge: "Lightweight Pro",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=400"
  },

  // DRESSES (10 items)
  {
    id: 21,
    title: "Zara Floral Print Spun Viscose Maxi Dress",
    category: "Dress",
    store: "Zara U.S.",
    price: 70.47,
    oldPrice: 80.31,
    rating: 4.6,
    reviews: 219,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 22,
    title: "ASOS Design High Shine Satin Slip Dress",
    category: "Dress",
    store: "Nordstrom",
    price: 50.00,
    oldPrice: 60.00,
    rating: 4.5,
    reviews: 147,
    badge: "Elegant",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 23,
    title: "Reformation Juliette High-Slit Midi Dress",
    category: "Dress",
    store: "Nordstrom",
    price: 248.00,
    oldPrice: 278.00,
    rating: 4.8,
    reviews: 312,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 24,
    title: "Lulus Emerald Green Satin Off-Shoulder Gown",
    category: "Dress",
    store: "Nordstrom",
    price: 88.00,
    oldPrice: 105.00,
    rating: 4.7,
    reviews: 420,
    badge: "Evening Pick",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 25,
    title: "Mango Pleated Halter Neck Evening Dress",
    category: "Dress",
    store: "Zara U.S.",
    price: 119.99,
    oldPrice: 139.99,
    rating: 4.6,
    reviews: 178,
    badge: "Chic",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 26,
    title: "Abercrombie Emerson Plunge Linen Midi Dress",
    category: "Dress",
    store: "Nordstrom",
    price: 110.00,
    oldPrice: 130.00,
    rating: 4.8,
    reviews: 289,
    badge: "Summer Favorite",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 27,
    title: "Free People Oasis Embroidered Boho Dress",
    category: "Dress",
    store: "Nordstrom",
    price: 168.00,
    oldPrice: 188.00,
    rating: 4.7,
    reviews: 195,
    badge: "Bohemian",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 28,
    title: "Anthropologie Sommer Tiered Chiffon Maxi Dress",
    category: "Dress",
    store: "Nordstrom",
    price: 180.00,
    oldPrice: 210.00,
    rating: 4.8,
    reviews: 210,
    badge: "Wedding Guest",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 29,
    title: "Calvin Klein Sleeveless Tailored Sheath Dress",
    category: "Dress",
    store: "Nordstrom",
    price: 99.50,
    oldPrice: 120.00,
    rating: 4.6,
    reviews: 165,
    badge: "Workwear",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 30,
    title: "H&M Puff-Sleeve Organic Cotton Poplin Dress",
    category: "Dress",
    store: "Zara U.S.",
    price: 39.99,
    oldPrice: 49.99,
    rating: 4.5,
    reviews: 310,
    badge: "Everyday Style",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },

  // OTHER / ACCESSORIES (10 items)
  {
    id: 31,
    title: "Apple AirPods Pro 2 (USB-C MagSafe Case)",
    category: "Other",
    store: "Best Buy U.S.",
    price: 248.82,
    oldPrice: 290.55,
    rating: 4.8,
    reviews: 382,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 32,
    title: "Stanley Quencher H2.0 FlowState 40oz Tumbler",
    category: "Other",
    store: "Target",
    price: 44.88,
    oldPrice: 54.33,
    rating: 4.7,
    reviews: 194,
    badge: "Viral Pick",
    image: "assets/images/stanley_quencher.png"
  },
  {
    id: 33,
    title: "Dyson Airwrap Multi-Styler Complete Long",
    category: "Other",
    store: "Best Buy U.S.",
    price: 599.99,
    oldPrice: 649.99,
    rating: 4.9,
    reviews: 512,
    badge: "Holy Grail",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 34,
    title: "Sony WH-1000XM5 Wireless Noise-Canceling Headphones",
    category: "Other",
    store: "Best Buy U.S.",
    price: 399.99,
    oldPrice: 449.99,
    rating: 4.8,
    reviews: 480,
    badge: "Top Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 35,
    title: "Oura Ring Gen 3 Horizon Heritage Smart Ring",
    category: "Other",
    store: "Best Buy U.S.",
    price: 299.00,
    oldPrice: 349.00,
    rating: 4.7,
    reviews: 265,
    badge: "Health Tracker",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 36,
    title: "Kindle Paperwhite Signature Edition 32GB",
    category: "Other",
    store: "Target",
    price: 189.99,
    oldPrice: 209.99,
    rating: 4.9,
    reviews: 620,
    badge: "Reader's Choice",
    image: "assets/images/lego_classic.png"
  },
  {
    id: 37,
    title: "Apple Watch Series 9 GPS 45mm Midnight Aluminum",
    category: "Other",
    store: "Best Buy U.S.",
    price: 429.00,
    oldPrice: 479.00,
    rating: 4.8,
    reviews: 390,
    badge: "Smart Wearable",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 38,
    title: "Bose QuietComfort Ultra Headphones Black",
    category: "Other",
    store: "Best Buy U.S.",
    price: 429.00,
    oldPrice: 479.00,
    rating: 4.8,
    reviews: 310,
    badge: "Spatial Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 39,
    title: "GoPro HERO12 Black Action Camera 5.3K Video",
    category: "Other",
    store: "Target",
    price: 399.99,
    oldPrice: 449.99,
    rating: 4.7,
    reviews: 240,
    badge: "Action Pick",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 40,
    title: "Nintendo Switch OLED Model White Joy-Con",
    category: "Other",
    store: "Target",
    price: 349.99,
    oldPrice: 379.99,
    rating: 4.9,
    reviews: 890,
    badge: "Top Console",
    image: "assets/images/lego_classic.png"
  },

  // FLASH DEALS (10 items)
  {
    id: 41,
    title: "Ninja Foodi 6-in-1 8-Qt DualZone Air Fryer",
    category: "Flash Deal",
    store: "Target",
    price: 119.99,
    oldPrice: 199.99,
    rating: 4.9,
    reviews: 1240,
    badge: "40% OFF FLASH DEAL",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 42,
    title: "iRobot Roomba j7+ Self-Emptying Robot Vacuum",
    category: "Flash Deal",
    store: "Best Buy U.S.",
    price: 499.99,
    oldPrice: 799.99,
    rating: 4.7,
    reviews: 850,
    badge: "38% OFF FLASH DEAL",
    image: "assets/images/stanley_quencher.png"
  },
  {
    id: 43,
    title: "Keurig K-Elite Single-Serve Iced & Hot Coffee Maker",
    category: "Flash Deal",
    store: "Target",
    price: 119.00,
    oldPrice: 189.00,
    rating: 4.8,
    reviews: 940,
    badge: "37% OFF FLASH DEAL",
    image: "https://images.unsplash.com/photo-1517668808822-914e167935f0?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 44,
    title: "Samsonite Winfield 3 DLX Hardside 3-Piece Set",
    category: "Flash Deal",
    store: "Target",
    price: 249.99,
    oldPrice: 479.99,
    rating: 4.8,
    reviews: 670,
    badge: "48% OFF FLASH DEAL",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 45,
    title: "Beats Studio Pro Wireless Over-Ear Headphones",
    category: "Flash Deal",
    store: "Best Buy U.S.",
    price: 179.99,
    oldPrice: 349.99,
    rating: 4.7,
    reviews: 1120,
    badge: "49% OFF FLASH DEAL",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 46,
    title: "Instant Pot Duo Plus 9-in-1 6-Qt Pressure Cooker",
    category: "Flash Deal",
    store: "Target",
    price: 89.99,
    oldPrice: 149.99,
    rating: 4.8,
    reviews: 2100,
    badge: "40% OFF FLASH DEAL",
    image: "assets/images/stanley_quencher.png"
  },
  {
    id: 47,
    title: "Vitamix 5200 Professional-Grade Blender 64oz",
    category: "Flash Deal",
    store: "Best Buy U.S.",
    price: 379.99,
    oldPrice: 549.99,
    rating: 4.9,
    reviews: 1450,
    badge: "31% OFF FLASH DEAL",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 48,
    title: "Crest 3D Whitestrips Professional Effects 22 Treatment",
    category: "Flash Deal",
    store: "Target",
    price: 34.99,
    oldPrice: 49.99,
    rating: 4.8,
    reviews: 3200,
    badge: "30% OFF FLASH DEAL",
    image: "assets/images/lego_classic.png"
  },
  {
    id: 49,
    title: "Waterpik Aquarius Water Flosser Professional WP-660",
    category: "Flash Deal",
    store: "Target",
    price: 59.99,
    oldPrice: 99.99,
    rating: 4.7,
    reviews: 1890,
    badge: "40% OFF FLASH DEAL",
    image: "assets/images/stanley_quencher.png"
  },
  {
    id: 50,
    title: "Anker 737 Power Bank 24,000mAh 140W Fast Charger",
    category: "Flash Deal",
    store: "Best Buy U.S.",
    price: 99.99,
    oldPrice: 149.99,
    rating: 4.9,
    reviews: 840,
    badge: "33% OFF FLASH DEAL",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=400"
  }
];

let cartCount = 0;

function calculateDiscount(price, oldPrice) {
  const p = parseFloat(price.toString().replace(/,/g, ''));
  const o = parseFloat(oldPrice.toString().replace(/,/g, ''));
  return Math.round(((o - p) / o) * 100);
}

let currentDisplayedLimit = 10;
let currentProductsArray = [];

function buildCardHtml(prod) {
  const discount = calculateDiscount(prod.price, prod.oldPrice);
  const priceUsd = parseFloat(prod.price.toString().replace(/,/g, '')).toFixed(2);
  const oldPriceUsd = parseFloat(prod.oldPrice.toString().replace(/,/g, '')).toFixed(2);
  return `
    <div class="prod-card" data-id="${prod.id}" style="cursor:pointer;" onclick="window.location.href='product-detail.html?id=${prod.id}'">
      <div class="prod-img-box">
        <span class="prod-badge">${prod.badge}</span>
        <button class="wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(this)" aria-label="Add to wishlist"><i class="fa-solid fa-heart"></i></button>
        <img src="${prod.image}" alt="${prod.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400?text=No+Image';">
      </div>
      <div class="prod-meta">
        <span class="prod-store">${prod.store}</span>
        <span class="prod-cat">${prod.category}</span>
      </div>
      <h4 class="prod-title">${prod.title}</h4>
      <div class="prod-rating">
        <i class="fa-solid fa-star"></i>
        <span><strong>${prod.rating}</strong> (${prod.reviews})</span>
      </div>
      <div class="prod-price-row">
        <span class="price-now">USD ${parseFloat(priceUsd).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
        <span class="price-old">USD ${parseFloat(oldPriceUsd).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
        <span class="price-discount">-${discount}%</span>
      </div>
      <div class="prod-delivery">
        <i class="fa-solid fa-truck"></i> Est: 7–12 days
      </div>
      <div class="prod-actions">
        <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart()"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
        <button class="btn-quick-view" onclick="event.stopPropagation(); openQuickView('${prod.title}')" aria-label="Quick View"><i class="fa-solid fa-eye"></i></button>
      </div>
    </div>
  `;
}

function renderProducts(products, resetLimit = true) {
  const container = document.getElementById('product-grid-container');
  if (!container) return;

  if (resetLimit) {
    currentDisplayedLimit = 10;
    currentProductsArray = products;
  }

  const itemsToShow = currentProductsArray.slice(0, currentDisplayedLimit);

  container.innerHTML = '';
  itemsToShow.forEach(prod => {
    container.insertAdjacentHTML('beforeend', buildCardHtml(prod));
  });

  // Show More button — visible on both mobile and desktop
  const isMobile = window.innerWidth <= 768;
  let showMoreContainer = document.getElementById('home-show-more-wrap');
  if (!showMoreContainer) {
    showMoreContainer = document.createElement('div');
    showMoreContainer.id = 'home-show-more-wrap';
    showMoreContainer.style.cssText = 'text-align: center; margin-top: 32px; width: 100%;';
    container.parentNode.appendChild(showMoreContainer);
  }

  // Re-render button with correct label for current viewport
  if (isMobile) {
    showMoreContainer.innerHTML = `
      <button class="btn-lime" onclick="loadMoreHomeProducts()" style="padding: 0 24px; height: 42px !important; font-size: 13px; border-radius: 21px; box-shadow: 0 6px 20px rgba(12, 77, 48, 0.25); white-space: nowrap;">
        Show More <i class="fa-solid fa-arrow-down" style="margin-left: 6px;"></i>
      </button>
    `;
  } else {
    showMoreContainer.innerHTML = `
      <button class="btn-lime" onclick="loadMoreHomeProducts()" style="padding: 0 32px; height: 46px !important; font-size: 14px; border-radius: 23px; box-shadow: 0 6px 20px rgba(12, 77, 48, 0.25); white-space: nowrap;">
        Show More Products <i class="fa-solid fa-arrow-down" style="margin-left: 8px;"></i>
      </button>
    `;
  }

  if (currentDisplayedLimit >= currentProductsArray.length) {
    showMoreContainer.style.display = 'none';
  } else {
    showMoreContainer.style.display = 'block';
  }
}

function loadMoreHomeProducts() {
  currentDisplayedLimit += 10;
  renderProducts(currentProductsArray, false);
}

// Interactions
function addToCart() {
  cartCount++;
  const deskBadge = document.getElementById('desktop-cart-badge');
  const mobBadge = document.getElementById('mobile-cart-badge');
  
  if(deskBadge) deskBadge.innerText = cartCount;
  if(mobBadge) mobBadge.innerText = cartCount;
  
  // Trigger premium animations
  if (window.bounceCartBadges) window.bounceCartBadges();
  if (window.showSuccessToast) window.showSuccessToast('Item added to cart successfully!');
}

function toggleWishlist(btn) {
  btn.classList.toggle('active');
}

function openQuickView(title) {
  const modal = document.getElementById('quick-view-modal');
  const titleEl = document.getElementById('modal-title');
  if(modal && titleEl) {
    titleEl.innerText = title;
    modal.classList.add('active');
  }
}

function closeQuickView() {
  const modal = document.getElementById('quick-view-modal');
  if(modal) modal.classList.remove('active');
}

// Search functionality
document.querySelectorAll('input[type="text"]').forEach(input => {
  input.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = demoProducts.filter(p => 
      p.title.toLowerCase().includes(term) || 
      p.store.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    );
    renderProducts(filtered);
  });
});

// Category functionality
document.querySelectorAll('.header-categories a, .m-nav-item').forEach(link => {
  link.addEventListener('click', (e) => {
    // Only intercept for demo filtering if it's a category link
    if(link.href.includes('/category/')) {
      e.preventDefault();
      
      // Update active state
      document.querySelectorAll('.header-categories a, .m-nav-item').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      // Get category from text or URL path segment
      let cat = link.innerText.trim();
      if (!cat) {
        // Fallback for mobile icons to read the last URL segment
        const parts = link.href.split('/');
        cat = parts[parts.length - 1]; // e.g. "phone", "laptop", "dress", "other"
      }
      
      const catLower = cat.toLowerCase();
      if(catLower === "all" || catLower === "home") {
        renderProducts(demoProducts);
      } else {
        const filtered = demoProducts.filter(p => p.category.toLowerCase() === catLower);
        renderProducts(filtered.length ? filtered : demoProducts);
      }
    }
  });
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(demoProducts);
  


  // Mobile Hero Auto-Slider (3 cards)
  const heroGrid = document.querySelector('.hero-grid');
  if (heroGrid && window.innerWidth <= 768) {
    const cards = heroGrid.querySelectorAll('.hero-card');
    const dots = document.querySelectorAll('.m-hero-dots .dot');
    let currentIndex = 0;
    
    setInterval(() => {
      currentIndex++;
      if (currentIndex >= cards.length) {
        currentIndex = 0;
      }
      heroGrid.scrollTo({
        left: cards[currentIndex].offsetLeft - heroGrid.offsetLeft,
        behavior: 'smooth'
      });
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }, 4500);

    heroGrid.addEventListener('scroll', () => {
      const scrollLeft = heroGrid.scrollLeft;
      const cardWidth = heroGrid.offsetWidth;
      const index = Math.round(scrollLeft / cardWidth);
      currentIndex = index;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    });
  }

  // Mobile Testimonials Auto-Slider
  const testimonialGrid = document.querySelector('.testimonial-grid');
  if (testimonialGrid) {
    const testimonialCards = testimonialGrid.querySelectorAll('.testimonial-card');
    let currentTestimonialIndex = 0;
    let testimonialInterval;

    const startTestimonialSlider = () => {
      if (window.innerWidth <= 768) {
        if (!testimonialInterval) {
          testimonialInterval = setInterval(() => {
            currentTestimonialIndex++;
            if (currentTestimonialIndex >= testimonialCards.length) {
              currentTestimonialIndex = 0;
            }
            testimonialGrid.scrollTo({
              left: testimonialCards[currentTestimonialIndex].offsetLeft - testimonialGrid.offsetLeft - 16,
              behavior: 'smooth'
            });
          }, 5000); // Slide every 5 seconds
        }
      } else {
        if (testimonialInterval) {
          clearInterval(testimonialInterval);
          testimonialInterval = null;
        }
      }
    };

    // Run on init and resize
    startTestimonialSlider();
    window.addEventListener('resize', startTestimonialSlider);

    // Sync manual scrolling position
    testimonialGrid.addEventListener('scroll', () => {
      if (window.innerWidth <= 768) {
        const scrollLeft = testimonialGrid.scrollLeft;
        let closestIndex = 0;
        let minDiff = Infinity;
        testimonialCards.forEach((card, index) => {
          const diff = Math.abs(card.offsetLeft - testimonialGrid.offsetLeft - 16 - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIndex = index;
          }
        });
        currentTestimonialIndex = closestIndex;
      }
    });
  }

  // Mobile Why Islify Auto-Slider
  const whyGrid = document.querySelector('.why-grid');
  if (whyGrid) {
    const whyCards = whyGrid.querySelectorAll('.why-card');
    let currentWhyIndex = 0;
    let whyInterval;

    const startWhySlider = () => {
      if (window.innerWidth <= 768) {
        if (!whyInterval) {
          whyInterval = setInterval(() => {
            currentWhyIndex++;
            if (currentWhyIndex >= whyCards.length) {
              currentWhyIndex = 0;
            }
            whyGrid.scrollTo({
              left: whyCards[currentWhyIndex].offsetLeft - whyGrid.offsetLeft - 16,
              behavior: 'smooth'
            });
          }, 4500); // Slide every 4.5 seconds
        }
      } else {
        if (whyInterval) {
          clearInterval(whyInterval);
          whyInterval = null;
        }
      }
    };

    // Run on init and resize
    startWhySlider();
    window.addEventListener('resize', startWhySlider);

    // Sync manual scrolling position
    whyGrid.addEventListener('scroll', () => {
      if (window.innerWidth <= 768) {
        const scrollLeft = whyGrid.scrollLeft;
        let closestIndex = 0;
        let minDiff = Infinity;
        whyCards.forEach((card, index) => {
          const diff = Math.abs(card.offsetLeft - whyGrid.offsetLeft - 16 - scrollLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIndex = index;
          }
        });
        currentWhyIndex = closestIndex;
      }
    });
  }

  // Note: Scroll animations, progress bar, and mobile footer accordions are handled by animations.js
});
