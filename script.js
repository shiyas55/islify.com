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
