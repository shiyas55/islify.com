const demoProducts = [
  {
    id: 1,
    title: "Apple iPhone 15 Pro Max (256GB)",
    category: "Phone",
    store: "Best Buy U.S.",
    price: "152,300",
    oldPrice: "165,000",
    rating: 4.8,
    reviews: 326,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 2,
    title: "Samsung Galaxy S24 Ultra (512GB)",
    category: "Phone",
    store: "Samsung U.S.",
    price: "165,000",
    oldPrice: "177,800",
    rating: 4.7,
    reviews: 184,
    badge: "New",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 3,
    title: "Apple MacBook Pro 14\" M3 Max",
    category: "Laptop",
    store: "Apple Store U.S.",
    price: "253,900",
    oldPrice: "279,300",
    rating: 4.9,
    reviews: 241,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 4,
    title: "ASUS ProArt PX13 3K OLED Laptop",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: "205,700",
    oldPrice: "228,500",
    rating: 4.8,
    reviews: 438,
    badge: "Creator Edition",
    image: "assets/images/asus_laptop.png"
  },
  {
    id: 5,
    title: "Zara Floral Print Maxi Dress",
    category: "Dress",
    store: "Zara U.S.",
    price: "8,950",
    oldPrice: "10,200",
    rating: 4.6,
    reviews: 219,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 6,
    title: "ASOS Design Satin Slip Dress",
    category: "Dress",
    store: "Nordstrom",
    price: "6,350",
    oldPrice: "7,600",
    rating: 4.5,
    reviews: 147,
    badge: "Elegant",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 7,
    title: "Apple AirPods Pro 2",
    category: "Other",
    store: "Best Buy U.S.",
    price: "31,600",
    oldPrice: "36,900",
    rating: 4.8,
    reviews: 382,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 8,
    title: "Stanley Quencher H2.0 FlowState 40oz",
    category: "Other",
    store: "Target",
    price: "5,700",
    oldPrice: "6,900",
    rating: 4.7,
    reviews: 194,
    badge: "Deal",
    image: "assets/images/stanley_quencher.png"
  },
  {
    id: 9,
    title: "CeraVe Hydrating Facial Cleanser",
    category: "Other",
    store: "CVS Health",
    price: "2,300",
    oldPrice: "2,900",
    rating: 4.6,
    reviews: 121,
    badge: "Value Pick",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 10,
    title: "LEGO Classic Creative Box",
    category: "Other",
    store: "Target",
    price: "4,400",
    oldPrice: "5,100",
    rating: 4.9,
    reviews: 276,
    badge: "Family Favourite",
    image: "assets/images/lego_classic.png"
  },
  {
    id: 11,
    title: "Google Pixel 8 Pro (128GB)",
    category: "Phone",
    store: "Best Buy U.S.",
    price: "105,000",
    oldPrice: "115,000",
    rating: 4.6,
    reviews: 142,
    badge: "New",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 12,
    title: "OnePlus 12 (256GB)",
    category: "Phone",
    store: "Amazon U.S.",
    price: "112,000",
    oldPrice: "125,000",
    rating: 4.5,
    reviews: 98,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 13,
    title: "Samsung Galaxy Z Fold 5 (256GB)",
    category: "Phone",
    store: "Samsung U.S.",
    price: "210,000",
    oldPrice: "230,000",
    rating: 4.4,
    reviews: 64,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 14,
    title: "Sony Xperia 1 V",
    category: "Phone",
    store: "B&H Photo Video",
    price: "140,000",
    oldPrice: "155,000",
    rating: 4.6,
    reviews: 75,
    badge: "Creator Choice",
    image: "https://images.unsplash.com/photo-1565849906461-0e4433075867?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 15,
    title: "Apple iPhone 15 (128GB)",
    category: "Phone",
    store: "Target",
    price: "115,000",
    oldPrice: "125,000",
    rating: 4.7,
    reviews: 218,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 16,
    title: "Xiaomi 14 Ultra (512GB)",
    category: "Phone",
    store: "Amazon U.S.",
    price: "135,000",
    oldPrice: "150,000",
    rating: 4.6,
    reviews: 89,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 17,
    title: "Google Pixel 7a (128GB)",
    category: "Phone",
    store: "Walmart U.S.",
    price: "68,000",
    oldPrice: "75,000",
    rating: 4.5,
    reviews: 134,
    badge: "Value Pick",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 18,
    title: "Samsung Galaxy A54 5G",
    category: "Phone",
    store: "Target",
    price: "52,000",
    oldPrice: "58,000",
    rating: 4.4,
    reviews: 192,
    badge: "Sale",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 19,
    title: "Apple iPhone 14 Plus (128GB)",
    category: "Phone",
    store: "Best Buy U.S.",
    price: "98,000",
    oldPrice: "108,000",
    rating: 4.6,
    reviews: 107,
    badge: "Clearance",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 20,
    title: "OnePlus Nord 3 5G",
    category: "Phone",
    store: "Amazon U.S.",
    price: "48,000",
    oldPrice: "54,000",
    rating: 4.3,
    reviews: 85,
    badge: "Budget Choice",
    image: "https://images.unsplash.com/photo-1565849906461-0e4433075867?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 21,
    title: "Dell XPS 13 Laptop",
    category: "Laptop",
    store: "Amazon U.S.",
    price: "145,000",
    oldPrice: "160,000",
    rating: 4.6,
    reviews: 172,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 22,
    title: "HP Spectre x360 14",
    category: "Laptop",
    store: "HP Store U.S.",
    price: "168,000",
    oldPrice: "185,000",
    rating: 4.7,
    reviews: 120,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 23,
    title: "Lenovo ThinkPad X1 Carbon Gen 11",
    category: "Laptop",
    store: "Lenovo U.S.",
    price: "195,000",
    oldPrice: "220,000",
    rating: 4.8,
    reviews: 145,
    badge: "Business Pick",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 24,
    title: "ASUS ROG Zephyrus G14 Gaming",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: "185,000",
    oldPrice: "205,000",
    rating: 4.7,
    reviews: 210,
    badge: "Gamer Choice",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 25,
    title: "Apple MacBook Air 13\" M3",
    category: "Laptop",
    store: "Apple Store U.S.",
    price: "148,000",
    oldPrice: "158,000",
    rating: 4.8,
    reviews: 310,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 26,
    title: "Acer Swift Go 14 OLED",
    category: "Laptop",
    store: "Target",
    price: "95,000",
    oldPrice: "105,000",
    rating: 4.5,
    reviews: 78,
    badge: "Value Pick",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 27,
    title: "Razer Blade 16 Gaming Laptop",
    category: "Laptop",
    store: "Razer Store U.S.",
    price: "350,000",
    oldPrice: "380,000",
    rating: 4.8,
    reviews: 55,
    badge: "High-End",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 28,
    title: "Microsoft Surface Laptop 5",
    category: "Laptop",
    store: "Best Buy U.S.",
    price: "138,000",
    oldPrice: "150,000",
    rating: 4.4,
    reviews: 94,
    badge: "Sleek Design",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 29,
    title: "Samsung Galaxy Book4 Pro",
    category: "Laptop",
    store: "Samsung U.S.",
    price: "175,000",
    oldPrice: "195,000",
    rating: 4.5,
    reviews: 62,
    badge: "New",
    image: "https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 30,
    title: "LG Gram 17\" Ultra-Light",
    category: "Laptop",
    store: "Costco U.S.",
    price: "160,000",
    oldPrice: "180,000",
    rating: 4.6,
    reviews: 88,
    badge: "Lightweight",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 31,
    title: "H&M Ribbed Knit Dress",
    category: "Dress",
    store: "H&M U.S.",
    price: "4,200",
    oldPrice: "5,500",
    rating: 4.3,
    reviews: 114,
    badge: "Basic Wear",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 32,
    title: "Lulus Infinite Glory White Maxi Dress",
    category: "Dress",
    store: "Nordstrom",
    price: "12,800",
    oldPrice: "15,000",
    rating: 4.8,
    reviews: 296,
    badge: "Bridal Pick",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 33,
    title: "Reformation Juliette Dress",
    category: "Dress",
    store: "Nordstrom",
    price: "28,000",
    oldPrice: "32,000",
    rating: 4.7,
    reviews: 84,
    badge: "Sustainable",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 34,
    title: "Free People Oasis Midi Dress",
    category: "Dress",
    store: "Macy's U.S.",
    price: "15,500",
    oldPrice: "18,500",
    rating: 4.5,
    reviews: 142,
    badge: "Boho Style",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 35,
    title: "Anthropologie Somerset Maxi Dress",
    category: "Dress",
    store: "Anthropologie",
    price: "18,900",
    oldPrice: "22,000",
    rating: 4.9,
    reviews: 310,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 36,
    title: "Zara Satin Effect Wrap Dress",
    category: "Dress",
    store: "Zara U.S.",
    price: "7,800",
    oldPrice: "9,500",
    rating: 4.4,
    reviews: 155,
    badge: "Chic",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 37,
    title: "Madewell Gingham Tiered Midi Dress",
    category: "Dress",
    store: "Madewell U.S.",
    price: "11,500",
    oldPrice: "13,800",
    rating: 4.5,
    reviews: 92,
    badge: "Classic",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 38,
    title: "Mango Flowy Printed Dress",
    category: "Dress",
    store: "Mango U.S.",
    price: "6,900",
    oldPrice: "8,200",
    rating: 4.3,
    reviews: 76,
    badge: "Casual",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 39,
    title: "Everlane The Silk Wrap Dress",
    category: "Dress",
    store: "Everlane U.S.",
    price: "21,000",
    oldPrice: "25,000",
    rating: 4.6,
    reviews: 68,
    badge: "Eco-Luxury",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 40,
    title: "Calvin Klein Sheath Dress",
    category: "Dress",
    store: "Macy's U.S.",
    price: "11,000",
    oldPrice: "13,000",
    rating: 4.5,
    reviews: 125,
    badge: "Formal",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 41,
    title: "Sony WH-1000XM5 Headphones",
    category: "Other",
    store: "Best Buy U.S.",
    price: "44,000",
    oldPrice: "49,000",
    rating: 4.8,
    reviews: 512,
    badge: "Top Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 42,
    title: "Kindle Paperwhite (16GB)",
    category: "Other",
    store: "Amazon U.S.",
    price: "19,500",
    oldPrice: "23,000",
    rating: 4.7,
    reviews: 430,
    badge: "Reader Choice",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 43,
    title: "Hydro Flask 32oz Wide Mouth",
    category: "Other",
    store: "REI U.S.",
    price: "5,200",
    oldPrice: "6,200",
    rating: 4.8,
    reviews: 380,
    badge: "Eco Friendly",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 44,
    title: "Yeti Rambler 20oz Tumbler",
    category: "Other",
    store: "Dick's Sporting Goods",
    price: "4,500",
    oldPrice: "5,500",
    rating: 4.9,
    reviews: 642,
    badge: "Durable",
    image: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 45,
    title: "Bose QuietComfort Headphones",
    category: "Other",
    store: "Target",
    price: "38,000",
    oldPrice: "44,000",
    rating: 4.7,
    reviews: 288,
    badge: "Best Comfort",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 46,
    title: "Fujifilm Instax Mini 12 Camera",
    category: "Other",
    store: "Target",
    price: "11,500",
    oldPrice: "13,500",
    rating: 4.6,
    reviews: 194,
    badge: "Gift Choice",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 47,
    title: "JBL Charge 5 Bluetooth Speaker",
    category: "Other",
    store: "Walmart U.S.",
    price: "17,500",
    oldPrice: "20,000",
    rating: 4.7,
    reviews: 410,
    badge: "Outdoor Pick",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 48,
    title: "Fitbit Charge 6 Fitness Tracker",
    category: "Other",
    store: "Target",
    price: "18,900",
    oldPrice: "22,000",
    rating: 4.4,
    reviews: 156,
    badge: "Active Choice",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 49,
    title: "Anker 737 Power Bank 24K",
    category: "Other",
    store: "Amazon U.S.",
    price: "16,000",
    oldPrice: "19,000",
    rating: 4.7,
    reviews: 224,
    badge: "High Power",
    image: "https://images.unsplash.com/photo-1609592424089-9a7428f5223e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 50,
    title: "Logitech MX Master 3S Mouse",
    category: "Other",
    store: "Best Buy U.S.",
    price: "13,500",
    oldPrice: "15,500",
    rating: 4.8,
    reviews: 342,
    badge: "Pro Tool",
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 51,
    title: "Samsung Galaxy Buds2 Pro",
    category: "Other",
    store: "Samsung U.S.",
    price: "22,000",
    oldPrice: "26,000",
    rating: 4.6,
    reviews: 184,
    badge: "High Fidelity",
    image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 52,
    title: "DJI Osmo Pocket 3 Camera",
    category: "Other",
    store: "B&H Photo Video",
    price: "68,000",
    oldPrice: "75,000",
    rating: 4.9,
    reviews: 115,
    badge: "Vlogger Pick",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 53,
    title: "Ninja AF101 Air Fryer 4-Qt",
    category: "Other",
    store: "Target",
    price: "14,500",
    oldPrice: "17,500",
    rating: 4.8,
    reviews: 890,
    badge: "Chef Choice",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 54,
    title: "Dyson Supersonic Hair Dryer",
    category: "Other",
    store: "Sephora U.S.",
    price: "58,000",
    oldPrice: "65,000",
    rating: 4.7,
    reviews: 412,
    badge: "Luxury Gift",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 55,
    title: "Theragun Prime Massage Gun",
    category: "Other",
    store: "Target",
    price: "34,000",
    oldPrice: "39,000",
    rating: 4.6,
    reviews: 124,
    badge: "Recovery Pick",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 56,
    title: "Philips Sonicare ProtectiveClean 5100",
    category: "Other",
    store: "CVS Health",
    price: "11,500",
    oldPrice: "14,000",
    rating: 4.5,
    reviews: 302,
    badge: "Dental Care",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 57,
    title: "Oral-B iO Series 5 Toothbrush",
    category: "Other",
    store: "Target",
    price: "16,500",
    oldPrice: "20,000",
    rating: 4.6,
    reviews: 142,
    badge: "Tech Smart",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 58,
    title: "Tile Mate (3-Pack) Key Finder",
    category: "Other",
    store: "Target",
    price: "8,900",
    oldPrice: "10,500",
    rating: 4.4,
    reviews: 210,
    badge: "Helper Tag",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 59,
    title: "Marshall Acton III Bluetooth Speaker",
    category: "Other",
    store: "Nordstrom",
    price: "35,000",
    oldPrice: "39,900",
    rating: 4.8,
    reviews: 118,
    badge: "Retro Vibe",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: 60,
    title: "Apple Watch Series 9 GPS 41mm",
    category: "Other",
    store: "Target",
    price: "52,000",
    oldPrice: "58,500",
    rating: 4.8,
    reviews: 341,
    badge: "Best Smartwatch",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=400"
  }
];

let cartCount = 0;

function calculateDiscount(price, oldPrice) {
  const p = parseInt(price.replace(/,/g, ''));
  const o = parseInt(oldPrice.replace(/,/g, ''));
  return Math.round(((o - p) / o) * 100);
}

function renderProducts(products) {
  const container = document.getElementById('product-grid-container');
  if (!container) return;
  
  container.innerHTML = '';
  
  products.forEach(prod => {
    const discount = calculateDiscount(prod.price, prod.oldPrice);
    
    // Parse KES values to display as USD (Dollars)
    const priceRaw = parseFloat(prod.price.replace(/,/g, ''));
    const oldPriceRaw = parseFloat(prod.oldPrice.replace(/,/g, ''));
    const priceUsd = (priceRaw / 127).toFixed(2);
    const oldPriceUsd = (oldPriceRaw / 127).toFixed(2);
    
    const cardHtml = `
      <div class="prod-card" data-id="${prod.id}">
        <div class="prod-img-box">
          <span class="prod-badge">${prod.badge}</span>
          <button class="wishlist-btn" onclick="toggleWishlist(this)" aria-label="Add to wishlist"><i class="fa-solid fa-heart"></i></button>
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
          <button class="btn-add-cart" onclick="addToCart()"><i class="fa-solid fa-cart-shopping"></i> Add to Cart</button>
          <button class="btn-quick-view" onclick="openQuickView('${prod.title}')" aria-label="Quick View"><i class="fa-solid fa-eye"></i></button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', cardHtml);
  });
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
  
  // Infinite Logo Marquee Slider (Duplicating nodes twice for 3 total sets)
  const storeGrid = document.querySelector('.store-grid');
  if (storeGrid) {
    const originalChildren = Array.from(storeGrid.children);
    for (let i = 0; i < 2; i++) {
      originalChildren.forEach(card => {
        const clone = card.cloneNode(true);
        // Remove any scroll-animation triggers on cloned elements to avoid animation delays
        clone.classList.remove('animate-on-scroll', 'is-visible');
        storeGrid.appendChild(clone);
      });
    }
  }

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
