// script.js - Full website JS

// Product Data - with local image paths
const products = [
  {
    id: 1,
    name: "Organic Turmeric Powder",
    price: 12.99,
    desc: "Premium ground turmeric with vibrant color and rich aroma",
    image: "images/pic1.jpg",
    featured: true,
  },
  {
    id: 2,
    name: "Cinnamon Sticks",
    price: 9.99,
    desc: "Authentic Ceylon cinnamon with sweet and woody flavor",
    image: "images/pic2.jpg",
    featured: true,
  },
  {
    id: 3,
    name: "Black Pepper",
    price: 8.99,
    desc: "Freshly ground pepper with bold and pungent taste",
    image: "images/pic3.jpg",
    featured: true,
  },
  {
    id: 4,
    name: "Cumin Seeds",
    price: 7.99,
    desc: "Aromatic cumin seeds with earthy and warm flavor",
    image: "images/pic4.jpg",
    featured: true,
  },
  {
    id: 5,
    name: "Cardamom Pods",
    price: 15.99,
    desc: "Green cardamom pods with intense floral aroma",
    image: "images/pic5.jpg",
    featured: false,
  },
  {
    id: 6,
    name: "Chili Powder",
    price: 6.99,
    desc: "Spicy red chili powder with medium heat level",
    image: "images/pic6.jpg",
    featured: false,
  },
  {
    id: 7,
    name: "Ginger Powder",
    price: 10.99,
    desc: "Dried ginger powder with sharp and zesty flavor",
    image: "images/pic7.jpg",
    featured: false,
  },
  {
    id: 8,
    name: "Coriander Seeds",
    price: 5.99,
    desc: "Whole coriander seeds with citrusy and sweet notes",
    image: "images/pic8.jpg",
    featured: false,
  },
];

// Hot Sale Product
const hotSaleProduct = {
  id: 99,
  name: "Organic Spice Collection Box",
  price: 62.99,
  originalPrice: 89.99,
  desc: "Premium collection of 8 essential organic spices",
  image: "images/hot1.jpg",
  rating: 4.5,
};

// State Management
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupHamburger();
  setupFloatingCart();
  updateCartCount();
  navigateToPage("home");
});

// Page Templates
const pageTemplates = {
  home: `
        <section class="page active" id="home">
            <div class="hero">
                <h1>🌿 Welcome to Organic Spices 🌿</h1>
                <p class="tagline">Pure Taste. Natural Aroma. From Our Farm to Your Kitchen.</p>
                <p>Experience the finest organic spices sourced directly from sustainable farms. Every product is carefully selected to bring authentic flavors and natural goodness to your cooking.</p>
            </div>
            <h2 class="section-title">🔥 Top Selling Products</h2>
            <div class="product-grid" id="topProducts"></div>
            <div class="btn-center">
                <a href="#" class="btn btn-primary" data-page="products">View More Products →</a>
            </div>
            <h2 class="section-title">⭐ Customer Reviews</h2>
            <div class="reviews-grid">
                <div class="review-card">
                    <div class="review-stars">★★★★★</div>
                    <p class="review-text">"The turmeric powder is amazing! So fresh and aromatic. My curries have never tasted better!"</p>
                    <p class="review-author">- Ahsaan</p>
                </div>
                <div class="review-card">
                    <div class="review-stars">★★★★</div>
                    <p class="review-text">"Best quality spices I've ever used. You can really taste the difference when it's organic!"</p>
                    <p class="review-author">- Issath</p>
                </div>
                <div class="review-card">
                    <div class="review-stars">★★★★★</div>
                    <p class="review-text">"Fast delivery and excellent packaging. The cinnamon sticks are perfect for my morning tea."</p>
                    <p class="review-author">- Saathir </p>
                </div>
            </div>
        </section>
    `,

  products: `
        <section class="page active" id="products">
            <h2 class="section-title">🛍️ Our Products</h2>
            <div class="product-grid" id="allProducts"></div>
        </section>
    `,

  "hot-sale": `
        <section class="page active" id="hot-sale">
            <div class="hot-sale-container">
                <div class="hot-sale-banner">
                    <h2>🔥 HOT SALE 🔥</h2>
                    <p>Limited Time Offer! Get our premium organic spice collection at an incredible discount.</p>
                </div>
                <div class="hot-sale-content">
                    <div class="hot-sale-product">
                        <div class="hot-sale-image">
                            <img src="${hotSaleProduct.image}" alt="Organic Spice Collection Box" loading="lazy">
                        </div>
                        <div class="discount-badge">30% OFF</div>
                        <div class="hot-sale-details">
                            <h3 class="hot-sale-name">Organic Spice Collection Box</h3>
                            <p class="hot-sale-desc">Our premium collection of 8 essential organic spices. Perfect for every kitchen!</p>
                            <div class="rating">
                                <div class="stars">★★★★★</div>
                                <div class="rating-text">4.5/5.0</div>
                            </div>
                            <div class="hot-sale-price">
                                <span class="original-price">$${hotSaleProduct.originalPrice.toFixed(2)}</span>
                                <span class="sale-price">$${hotSaleProduct.price.toFixed(2)}</span>
                            </div>
                            <button class="btn btn-hot" onclick="addHotSaleToCart(event)">
                                <i class="fas fa-bolt"></i> Add to Cart 🛒
                            </button>
                        </div>
                    </div>
                    <div class="hot-sale-features">
                        <h3>Why You'll Love This Collection</h3>
                        <div class="hot-features-grid">
                            <div class="hot-feature-item">
                                <div class="hot-feature-icon">🌱</div>
                                <div class="hot-feature-text">100% Organic</div>
                            </div>
                            <div class="hot-feature-item">
                                <div class="hot-feature-icon">📦</div>
                                <div class="hot-feature-text">8 Premium Spices</div>
                            </div>
                            <div class="hot-feature-item">
                                <div class="hot-feature-icon">⏱️</div>
                                <div class="hot-feature-text">Limited Time Offer</div>
                            </div>
                            <div class="hot-feature-item">
                                <div class="hot-feature-icon">🚚</div>
                                <div class="hot-feature-text">Free Shipping</div>
                            </div>
                        </div>
                        <div style="margin-top: 2rem">
                            <h4 style="color: var(--primary-green); margin-bottom: 1rem">What's Included:</h4>
                            <ul style="list-style-type: none; padding-left: 0">
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Organic Turmeric Powder (200g)</li>
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Cinnamon Sticks (150g)</li>
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Black Pepper (150g)</li>
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Cumin Seeds (150g)</li>
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Cardamom Pods (100g)</li>
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Chili Powder (150g)</li>
                                <li style="padding: 0.5rem 0; border-bottom: 1px solid #eee">🌿 Ginger Powder (150g)</li>
                                <li style="padding: 0.5rem 0">🌿 Coriander Seeds (150g)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `,

  about: `
        <section class="page active" id="about">
            <h2 class="section-title">ℹ️ About Us</h2>
            <div class="about-content">
                <h2>Our Story</h2>
                <p>Welcome to Organic Spices, where tradition meets purity. Founded in 2015, we are passionate about bringing the finest organic spices from farm to your kitchen. Our journey began with a simple mission: to provide families with authentic, chemical-free spices that enhance both flavor and health.</p>
                <h2>Our Mission</h2>
                <p>We believe that every meal deserves the best ingredients. That's why we work directly with certified organic farmers who share our commitment to sustainable agriculture. Each spice is carefully harvested, processed, and packaged to preserve its natural aroma and nutritional value.</p>
                <h2>Why Choose Us?</h2>
                <div class="features-grid">
                    <div class="feature-item">
                        <span class="feature-icon">✓</span>
                        <span>100% Certified Organic</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">✓</span>
                        <span>No Chemicals or Pesticides</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">✓</span>
                        <span>Direct from Sustainable Farms</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">✓</span>
                        <span>Quality Tested & Sealed</span>
                    </div>
                    <div class="feature-item">
                        <span class="feature-icon">✓</span>
                        <span>Supporting Local Farmers</span>
                    </div>
                </div>
                <div class="contact-info">
                    <div class="contact-card">
                        <h3>📍 Address</h3>
                        <p>123 Green Valley Road<br>Organic Plaza, Suite 201<br>Farmville, CA 94102</p>
                    </div>
                    <div class="contact-card">
                        <h3>📞 Contact</h3>
                        <p>Phone: +1 (555) 123-4567<br>Email: info@organicspices.com</p>
                    </div>
                    <div class="contact-card">
                        <h3>🕐 Opening Hours</h3>
                        <p>Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday: 10:00 AM - 4:00 PM<br>Sunday: Closed</p>
                    </div>
                </div>
                <div class="map-container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316e3b5c1b%3A0xb5d5b30b5e6a5b5a!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus" width="100%" height="400" style="border: 0" allowfullscreen="" loading="lazy"></iframe>
                </div>
            </div>
        </section>
    `,

  cart: `
        <section class="page active" id="cart">
            <h2 class="section-title">🛒 Shopping Cart</h2>
            <div class="cart-container">
                <div id="cartItems"></div>
                <div id="checkoutSection"></div>
            </div>
        </section>
    `,
};

// Render Top Products
function renderTopProducts() {
  const container = document.getElementById("topProducts");
  if (!container) return;

  const featured = products.filter((p) => p.featured);
  container.innerHTML = featured
    .map(
      (product) => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart 🛒</button>
                </div>
            `
    )
    .join("");
}

// Render All Products
function renderAllProducts() {
  const container = document.getElementById("allProducts");
  if (!container) return;

  container.innerHTML = products
    .map(
      (product) => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart 🛒</button>
                </div>
            `
    )
    .join("");
}

// Add to Cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // Visual feedback for inline onclick (event is available in inline handlers)
  try {
    const button = event.target;
    if (button) {
      button.innerHTML = "Added! ✅";
      button.disabled = true;
      setTimeout(() => {
        button.innerHTML = "Add to Cart 🛒";
        button.disabled = false;
      }, 1500);
    }
  } catch (err) {
    // ignore if event not available
  }
}

// Add Hot Sale Product to Cart
function addHotSaleToCart() {
  cart.push(hotSaleProduct);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // Visual feedback
  try {
    const button = event.target;
    if (button) {
      button.innerHTML = "Added! ✅";
      button.disabled = true;
      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-bolt"></i> Add to Cart 🛒';
        button.disabled = false;
      }, 1500);
    }
  } catch (err) {
    // ignore
  }
}

// Update Cart Count
function updateCartCount() {
  const cartCountEl = document.getElementById("cartCount");
  const floatingCountEl = document.getElementById("floatingCartCount");

  if (cartCountEl) cartCountEl.textContent = cart.length;
  if (floatingCountEl) floatingCountEl.textContent = cart.length;

  // Re-render cart if cart page is active
  const cartPage = document.getElementById("cart");
  if (cartPage && cartPage.classList.contains("active")) {
    renderCart();
  }
}

// Render Cart
function renderCart() {
  const container = document.getElementById("cartItems");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
            <div class="cart-empty">
                <h2>🛒 Your cart is empty</h2>
                <p>Start shopping and add some organic goodness!</p>
                <button class="btn btn-primary" onclick="navigateToPage('products')">Browse Products</button>
            </div>
        `;
    const checkoutSection = document.getElementById("checkoutSection");
    if (checkoutSection) checkoutSection.innerHTML = "";
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);
  container.innerHTML = cart
    .map(
      (item, index) => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">$${(item.price || 0).toFixed(2)}</p>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i> Remove</button>
            </div>
        `
    )
    .join("");

  container.innerHTML += `
        <div class="cart-total">
            <h3>Total: $${total.toFixed(2)}</h3>
        </div>
    `;

  document.getElementById("checkoutSection").innerHTML = `
        <div class="checkout-form">
            <h3 style="color: var(--primary-green); margin-bottom: 1.5rem;">📦 Checkout Information</h3>
            <form id="checkoutForm">
                <div class="form-group">
                    <label>Full Name *</label>
                    <input type="text" id="customerName" required>
                </div>
                <div class="form-group">
                    <label>Contact Number *</label>
                    <input type="tel" id="customerPhone" required>
                </div>
                <div class="form-group">
                    <label>Delivery Address *</label>
                    <textarea id="customerAddress" rows="3" required></textarea>
                </div>
                <button type="submit" class="btn btn-secondary" style="width: 100%;">
                    <i class="fas fa-shopping-bag"></i> Place Order (Cash on Delivery) 💰
                </button>
            </form>
        </div>
    `;

  // attach submit handler (remove previous first if any)
  const existing = document.getElementById("checkoutForm");
  if (existing) {
    existing.removeEventListener &&
      existing.removeEventListener("submit", handleCheckout);
    existing.addEventListener("submit", handleCheckout);
  }
}

// Remove from Cart
function removeFromCart(index) {
  if (index < 0 || index >= cart.length) return;
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Handle Checkout
function handleCheckout(e) {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Please fill in all required fields.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);
  const date = new Date().toLocaleString();
  const orderId = Date.now();

  // Create order object
  const order = {
    id: orderId,
    date: date,
    customer: { name, phone, address },
    items: [...cart],
    total: total,
  };

  // Add to order history
  orderHistory.push(order);
  localStorage.setItem("orderHistory", JSON.stringify(orderHistory));

  // Create order details text
  const orderDetails = `
===========================================
           ORGANIC SPICES ORDER
===========================================
Order ID: #${orderId}
Order Date: ${date}
CUSTOMER INFORMATION:
---------------------
Name: ${name}
Phone: ${phone}
Address: ${address}
ORDERED ITEMS:
--------------
${cart
  .map((item, i) => `${i + 1}. ${item.name} - $${(item.price || 0).toFixed(2)}`)
  .join("\n")}
TOTAL AMOUNT: $${total.toFixed(2)}
Payment Method: Cash on Delivery
===========================================
Thank you for choosing Organic Spices!
===========================================
    `;

  // Download order as text file
  const blob = new Blob([orderDetails], { type: "text/plain" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `order_${orderId}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);

  // Show confirmation
  const checkoutSection = document.getElementById("checkoutSection");
  if (checkoutSection) {
    checkoutSection.innerHTML = `
        <div class="confirmation-message">
            <h3>✅ Thank You for Your Order!</h3>
            <p style="font-size: 1.1rem; margin-top: 1rem;">Your order has been placed successfully!</p>
            <p>Order details have been saved and will be processed soon.</p>
            <p style="margin-top: 1rem;"><strong>Delivery Method:</strong> Cash on Delivery</p>
            <p style="margin-top: 0.5rem;">We'll contact you at <strong>${phone}</strong> to confirm delivery.</p>
            <button class="btn btn-primary" onclick="continueShopping()" style="margin-top: 1.5rem;">
                Continue Shopping 🛍️
            </button>
        </div>
    `;
  }

  // Clear cart
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  const cartItemsEl = document.getElementById("cartItems");
  if (cartItemsEl) cartItemsEl.innerHTML = "";
}

// Continue Shopping
function continueShopping() {
  navigateToPage("products");
}

// Navigation
function setupNavigation() {
  // Add click handler for nav links and data-page elements
  document.querySelectorAll(".nav-link, [data-page]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = link.getAttribute("data-page");
      if (page) {
        navigateToPage(page);
      }
    });
  });

  // Example: if you have a logo or other nav triggers
  const logo = document.getElementById("logo");
  if (logo) {
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToPage("home");
    });
  }
}

function navigateToPage(pageName) {
  // Load page content into main-content
  const mainContent = document.getElementById("main-content");
  if (!mainContent) return;

  if (pageTemplates[pageName]) {
    mainContent.innerHTML = pageTemplates[pageName];

    // Initialize page-specific content
    if (pageName === "home") {
      renderTopProducts();
    } else if (pageName === "products") {
      renderAllProducts();
    } else if (pageName === "cart") {
      renderCart();
    }
  } else {
    mainContent.innerHTML = `<section class="page"><h2>Page not found</h2></section>`;
  }

  // Update nav link active states
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("data-page") === pageName) {
      link.classList.add("active");
    }
  });

  // Close mobile menu if exists
  const navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.classList.remove("active");
  const hamburger = document.getElementById("hamburger");
  if (hamburger) hamburger.classList.remove("active");

  // Smooth scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Hamburger Menu
function setupHamburger() {
  const burger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (!burger || !navLinks) return;

  burger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    burger.classList.toggle("active");
  });
}

// Floating Cart
function setupFloatingCart() {
  const floating = document.querySelector(".floating-cart");
  if (!floating) return;
  floating.addEventListener("click", () => {
    navigateToPage("cart");
  });
}

// Debug function to check if products are loading
function debugProducts() {
  console.log("Total products:", products.length);
  console.log("Featured products:", products.filter(p => p.featured).length);
  console.log("Product names:", products.map(p => p.name));
}

// Call debug on load
document.addEventListener("DOMContentLoaded", () => {
  debugProducts();
});