// Client interface functionality
class ClientApp {
  constructor() {
    this.currentCategory = "all";
    this.currentFilter = "all";
    this.products = [];
    this.cart = Utils.getCart();

    this.init();
  }

  init() {
    this.loadProducts();
    this.setupEventListeners();
    this.setupChat();
    this.updateCartUI();
    // Initialiser le slider après un court délai pour s'assurer que le DOM est prêt
    setTimeout(() => {
      this.initHeroSlider();
    }, 100);
  }

  loadProducts() {
    this.products = Utils.getProducts();
    this.renderProducts();
  }

  renderProducts() {
    const container = document.getElementById("productsGrid");
    if (!container) return;

    let filteredProducts = this.products;

    // Apply category filter
    if (this.currentCategory !== "all") {
      filteredProducts = filteredProducts.filter(
        (p) => p.category === this.currentCategory
      );
    }

    // Apply boosted filter
    if (this.currentFilter === "boosted") {
      filteredProducts = filteredProducts.filter((p) => p.boosted);
    }

    const productsHtml = filteredProducts
      .map(
        (product) => `
            <div class="product-card" data-product-id="${product.id}">
                ${
                  product.boosted
                    ? '<div class="boosted-badge">Mis en avant</div>'
                    : ""
                }
                <img src="${product.image}" alt="${
          product.name
        }" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-creator">Par ${product.creator}</p>
                    <div class="product-stats">
                        <span class="product-views">
                            <i class="ri-eye-line"></i> ${product.views} vues
                        </span>
                        <span class="product-rating">
                            <i class="ri-star-fill"></i> ${product.rating}
                        </span>
                    </div>
                    <div class="product-price">${Utils.formatCurrency(
                      product.price
                    )}</div>
                    <button class="add-to-cart-btn" data-product-id="${
                      product.id
                    }">
                        <i class="ri-shopping-cart-line"></i>
                        Ajouter au panier
                    </button>
                </div>
            </div>
        `
      )
      .join("");

    container.innerHTML =
      productsHtml || '<p class="text-center">Aucun produit trouvé.</p>';
  }

  setupEventListeners() {
    // Navigation links
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        // Remove active class from all links
        document.querySelectorAll(".nav-link").forEach((l) => {
          l.classList.remove("active");
        });
        // Add active class to clicked link
        link.classList.add("active");
      });
    });

    // Category cards
    document.querySelectorAll(".category-card").forEach((card) => {
      card.addEventListener("click", () => {
        const category = card.dataset.category;
        this.currentCategory = category;
        this.loadProducts();

        // Scroll to products section
        document.querySelector(".products").scrollIntoView({
          behavior: "smooth",
        });
      });
    });

    // Filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll(".filter-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        this.currentFilter = btn.dataset.filter;
        this.renderProducts();
      });
    });

    // Add to cart buttons
    document.addEventListener("click", (e) => {
      if (e.target.closest(".add-to-cart-btn")) {
        const productId = parseInt(
          e.target.closest(".add-to-cart-btn").dataset.productId
        );
        this.addToCart(productId);
      }
    });

    // Hero cards navigation
    document.querySelectorAll(".hero-card").forEach((card) => {
      card.addEventListener("click", () => {
        const category = card.querySelector("h3").textContent.toLowerCase();
        this.currentCategory = category === "homme" ? "homme" : "femme";
        this.loadProducts();

        document.querySelector(".products").scrollIntoView({
          behavior: "smooth",
        });
      });
    });

    // Chat toggle
    const chatToggle = document.getElementById("chatToggle");
    const chatPanel = document.getElementById("chatPanel");
    const chatClose = document.getElementById("chatClose");

    if (chatToggle && chatPanel) {
      chatToggle.addEventListener("click", () => {
        chatPanel.classList.add("active");
      });
    }

    if (chatClose && chatPanel) {
      chatClose.addEventListener("click", () => {
        chatPanel.classList.remove("active");
      });
    }

    // Search functionality
    const searchBtn = document.querySelector(".search-btn");
    if (searchBtn) {
      searchBtn.addEventListener("click", () => {
        this.showSearchModal();
      });
    }

    // Cart button
    const cartBtn = document.querySelector(".cart-btn");
    if (cartBtn) {
      cartBtn.addEventListener("click", () => {
        window.location.href = "cart.html";
      });
    }
  }

  setupChat() {
    const chatMessages = document.getElementById("chatMessages");
    if (chatMessages) {
      Utils.initChat("chatMessages", "client");
    }
  }

  addToCart(productId) {
    Utils.addToCart(productId);
    this.updateCartUI();

    // Visual feedback
    const button = document.querySelector(
      `[data-product-id="${productId}"] .add-to-cart-btn`
    );
    if (button) {
      const originalText = button.innerHTML;
      button.innerHTML = '<i class="ri-check-line"></i> Ajouté!';
      button.disabled = true;

      setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
      }, 1500);
    }
  }

  updateCartUI() {
    const cart = Utils.getCart();
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartCountElements = document.querySelectorAll(".cart-count");
    cartCountElements.forEach((el) => (el.textContent = cartCount));
  }

  showSearchModal() {
    // Implement search modal
    const searchTerm = prompt("Rechercher un produit:");
    if (searchTerm) {
      this.searchProducts(searchTerm);
    }
  }

  searchProducts(term) {
    const filtered = this.products.filter(
      (product) =>
        product.name.toLowerCase().includes(term.toLowerCase()) ||
        product.creator.toLowerCase().includes(term.toLowerCase())
    );

    // Temporarily show search results
    const container = document.getElementById("productsGrid");
    if (container && filtered.length > 0) {
      // Update products with search results
      this.products = filtered;
      this.renderProducts();

      // Show search info
      Utils.showNotification(
        `${filtered.length} produit(s) trouvé(s) pour "${term}"`
      );
    } else {
      Utils.showNotification("Aucun produit trouvé", "warning");
    }
  }

  // Product detail modal
  showProductDetail(productId) {
    const product = this.products.find((p) => p.id === productId);
    if (!product) return;

    const modal = document.createElement("div");
    modal.className = "modal active";
    modal.id = "productModal";
    modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${product.name}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="product-detail">
                        <img src="${product.image}" alt="${
      product.name
    }" class="detail-image">
                        <div class="detail-info">
                            <p class="creator">Par ${product.creator}</p>
                            <div class="rating">
                                <i class="ri-star-fill"></i> ${
                                  product.rating
                                } (${product.views} avis)
                            </div>
                            <div class="price">${Utils.formatCurrency(
                              product.price
                            )}</div>
                            <div class="description">
                                <h4>Description</h4>
                                <p>Produit de haute qualité, parfait pour votre style quotidien.</p>
                            </div>
                            <div class="actions">
                                <button class="btn btn-primary add-to-cart-btn" data-product-id="${
                                  product.id
                                }">
                                    <i class="ri-shopping-cart-line"></i>
                                    Ajouter au panier
                                </button>
                                <button class="btn btn-secondary contact-creator-btn" data-creator="${
                                  product.creator
                                }">
                                    <i class="ri-message-2-line"></i>
                                    Contacter le créateur
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";

    // Close modal functionality
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("modal-close")) {
        document.body.removeChild(modal);
        document.body.style.overflow = "";
      }
    });
  }
}

// Initialize app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new ClientApp();
});

// Handle cart page functionality
if (window.location.pathname.includes("cart.html")) {
  document.addEventListener("DOMContentLoaded", () => {
    new CartPage();
  });
}

class CartPage {
  constructor() {
    this.cart = Utils.getCart();
    this.deliveryMethod = "express";
    this.init();
  }

  init() {
    this.renderCartItems();
    this.setupEventListeners();
    this.updateTotals();
  }

  renderCartItems() {
    const container = document.querySelector(".cart-items");
    if (!container) return;

    const products = Utils.getProducts();
    const cartItems = this.cart.map((cartItem) => {
      const product = products.find((p) => p.id === cartItem.productId);
      return { ...product, quantity: cartItem.quantity };
    });

    if (cartItems.length === 0) {
      container.innerHTML = '<p class="text-center">Votre panier est vide.</p>';
      return;
    }

    const itemsHtml = cartItems
      .map(
        (item) => `
            <div class="cart-item" data-product-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" class="item-image">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p class="item-creator">Par ${item.creator}</p>
                    <div class="item-options">
                        ${
                          item.boosted
                            ? '<span class="boosted-badge">Mis en avant</span>'
                            : ""
                        }
                        <span class="item-size">Taille: Unique</span>
                    </div>
                </div>
                <div class="item-quantity">
                    <button class="qty-btn minus" data-product-id="${
                      item.id
                    }">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="qty-btn plus" data-product-id="${
                      item.id
                    }">+</button>
                </div>
                <div class="item-price">
                    <span class="price">${Utils.formatCurrency(
                      item.price * item.quantity
                    )}</span>
                </div>
                <button class="remove-item" data-product-id="${item.id}">
                    <i class="ri-delete-bin-line"></i>
                </button>
            </div>
        `
      )
      .join("");

    container.innerHTML = itemsHtml;
  }

  setupEventListeners() {
    // Quantity controls
    document.addEventListener("click", (e) => {
      const productId = parseInt(e.target.dataset.productId);

      if (e.target.classList.contains("plus")) {
        const cartItem = this.cart.find((item) => item.productId === productId);
        if (cartItem) {
          Utils.updateCartQuantity(productId, cartItem.quantity + 1);
          this.cart = Utils.getCart();
          this.renderCartItems();
          this.updateTotals();
        }
      }

      if (e.target.classList.contains("minus")) {
        const cartItem = this.cart.find((item) => item.productId === productId);
        if (cartItem && cartItem.quantity > 1) {
          Utils.updateCartQuantity(productId, cartItem.quantity - 1);
          this.cart = Utils.getCart();
          this.renderCartItems();
          this.updateTotals();
        }
      }

      if (
        e.target.classList.contains("remove-item") ||
        e.target.closest(".remove-item")
      ) {
        Utils.removeFromCart(productId);
        this.cart = Utils.getCart();
        this.renderCartItems();
        this.updateTotals();
      }
    });

    // Delivery method selection
    document.querySelectorAll('input[name="delivery"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        this.deliveryMethod = e.target.value;
        this.updateTotals();
      });
    });

    // Checkout button
    const checkoutBtn = document.querySelector(".checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        if (this.cart.length === 0) {
          Utils.showNotification("Votre panier est vide", "warning");
          return;
        }
        window.location.href = "checkout.html";
      });
    }
  }

  updateTotals() {
    const products = Utils.getProducts();
    const subtotal = this.cart.reduce((sum, cartItem) => {
      const product = products.find((p) => p.id === cartItem.productId);
      return sum + (product ? product.price * cartItem.quantity : 0);
    }, 0);

    const deliveryPrices = {
      express: 2500,
      standard: 1500,
      pickup: 750,
    };

    const deliveryPrice = deliveryPrices[this.deliveryMethod] || 0;
    const total = subtotal + deliveryPrice;

    // Update display
    const deliveryPriceEl = document.getElementById("deliveryPrice");
    const totalPriceEl = document.getElementById("totalPrice");

    if (deliveryPriceEl) {
      deliveryPriceEl.textContent = Utils.formatCurrency(deliveryPrice);
    }

    if (totalPriceEl) {
      totalPriceEl.textContent = Utils.formatCurrency(total);
    }
  }

  // Hero Slider functionality
  initHeroSlider() {
    const slides = document.querySelectorAll(".hero-slide");
    const indicators = document.querySelectorAll(".indicator");
    const prevBtn = document.getElementById("prevSlide");
    const nextBtn = document.getElementById("nextSlide");

    console.log("Initialisation du slider:", {
      slides: slides.length,
      indicators: indicators.length,
      prevBtn: !!prevBtn,
      nextBtn: !!nextBtn,
    });

    if (!slides.length) {
      console.error("Aucun slide trouvé!");
      return;
    }

    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayInterval;

    const showSlide = (index) => {
      console.log("Affichage du slide:", index);
      // Remove active class from all
      slides.forEach((slide) => slide.classList.remove("active"));
      indicators.forEach((ind) => ind.classList.remove("active"));

      // Add active class to current
      slides[index].classList.add("active");
      if (indicators[index]) {
        indicators[index].classList.add("active");
      }
      currentSlide = index;
    };

    const nextSlide = () => {
      const next = (currentSlide + 1) % totalSlides;
      showSlide(next);
    };

    const prevSlide = () => {
      const prev = (currentSlide - 1 + totalSlides) % totalSlides;
      showSlide(prev);
    };

    // Auto-play
    const startAutoplay = () => {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
      }
      autoplayInterval = setInterval(() => {
        console.log("Auto-défilement...");
        nextSlide();
      }, 2000); // Change toutes les 2 secondes
      console.log("Autoplay démarré");
    };

    const stopAutoplay = () => {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
        console.log("Autoplay arrêté");
      }
    };

    // Event listeners
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        console.log("Clic sur suivant");
        nextSlide();
        stopAutoplay();
        startAutoplay(); // Restart autoplay
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        console.log("Clic sur précédent");
        prevSlide();
        stopAutoplay();
        startAutoplay(); // Restart autoplay
      });
    }

    // Indicators click
    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => {
        console.log("Clic sur indicateur:", index);
        showSlide(index);
        stopAutoplay();
        startAutoplay(); // Restart autoplay
      });
    });

    // Pause autoplay on hover
    const heroBanner = document.querySelector(".hero-banner");
    if (heroBanner) {
      heroBanner.addEventListener("mouseenter", () => {
        console.log("Souris sur le banner - pause");
        stopAutoplay();
      });
      heroBanner.addEventListener("mouseleave", () => {
        console.log("Souris hors du banner - reprise");
        startAutoplay();
      });
    }

    // Start autoplay
    console.log("Démarrage de l'autoplay...");
    startAutoplay();
  }
}

// Export for use in other files
window.ClientApp = ClientApp;
window.CartPage = CartPage;
