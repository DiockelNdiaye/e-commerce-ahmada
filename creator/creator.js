// Creator Interface JavaScript

// ========================================
// SIDEBAR TOGGLE (Mobile)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 968) {
                if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('open');
                }
            }
        });
    }

    // Initialize page-specific functionality
    initProducts();
    initOrders();
    initBoost();
});

// ========================================
// PRODUCTS PAGE
// ========================================
function initProducts() {
    const addProductBtn = document.getElementById('addProductBtn');
    const productModal = document.getElementById('productModal');
    const closeModal = document.getElementById('closeModal');
    const cancelProduct = document.getElementById('cancelProduct');
    const saveProduct = document.getElementById('saveProduct');
    const productForm = document.getElementById('productForm');

    if (!addProductBtn) return;

    // Open modal to add product
    addProductBtn.addEventListener('click', function() {
        document.getElementById('modalTitle').textContent = 'Ajouter un Produit';
        productForm.reset();
        productModal.classList.add('active');
    });

    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', () => productModal.classList.remove('active'));
    }
    if (cancelProduct) {
        cancelProduct.addEventListener('click', () => productModal.classList.remove('active'));
    }

    // Save product
    if (saveProduct) {
        saveProduct.addEventListener('click', function() {
            const name = document.getElementById('productName').value;
            const category = document.getElementById('productCategory').value;
            const price = document.getElementById('productPrice').value;
            const stock = document.getElementById('productStock').value;

            if (name && category && price && stock) {
                showNotification('Produit enregistré avec succès!', 'success');
                productModal.classList.remove('active');
                productForm.reset();
            } else {
                showNotification('Veuillez remplir tous les champs obligatoires', 'error');
            }
        });
    }

    // Edit product buttons
    document.querySelectorAll('.edit-product-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            document.getElementById('modalTitle').textContent = 'Modifier le Produit';
            if (productModal) {
                productModal.classList.add('active');
            }
        });
    });

    // Delete product buttons
    document.querySelectorAll('.delete-product-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (confirm('Êtes-vous sûr de vouloir supprimer ce produit?')) {
                this.closest('.product-card').remove();
                showNotification('Produit supprimé avec succès', 'success');
            }
        });
    });

    // Search and filter
    const searchProducts = document.getElementById('searchProducts');
    const filterCategory = document.getElementById('filterCategory');
    const filterStatus = document.getElementById('filterStatus');

    if (searchProducts) {
        searchProducts.addEventListener('input', filterProducts);
    }
    if (filterCategory) {
        filterCategory.addEventListener('change', filterProducts);
    }
    if (filterStatus) {
        filterStatus.addEventListener('change', filterProducts);
    }

    function filterProducts() {
        const searchTerm = searchProducts?.value.toLowerCase() || '';
        const category = filterCategory?.value || '';
        const status = filterStatus?.value || '';

        document.querySelectorAll('.product-card').forEach(card => {
            const productName = card.querySelector('h4')?.textContent.toLowerCase() || '';
            const isBoosted = card.querySelector('.boost-status.active') !== null;
            
            let show = true;
            
            if (searchTerm && !productName.includes(searchTerm)) {
                show = false;
            }
            
            if (status === 'boosted' && !isBoosted) {
                show = false;
            } else if (status === 'active' && isBoosted) {
                show = false;
            }
            
            card.style.display = show ? '' : 'none';
        });
    }
}

// ========================================
// ORDERS PAGE
// ========================================
function initOrders() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const viewOrderBtns = document.querySelectorAll('.view-order-btn');
    const updateStatusBtns = document.querySelectorAll('.update-status-btn');
    const orderModal = document.getElementById('orderModal');
    const closeOrderModal = document.getElementById('closeOrderModal');
    const updateOrderStatus = document.getElementById('updateOrderStatus');
    const printOrder = document.getElementById('printOrder');
    const searchOrders = document.getElementById('searchOrders');

    if (!filterTabs.length) return;

    // Filter orders
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            filterTabs.forEach(t => {
                t.classList.remove('active', 'btn-primary');
                t.classList.add('btn-secondary');
            });
            this.classList.remove('btn-secondary');
            this.classList.add('active', 'btn-primary');

            const filter = this.dataset.filter;
            const orderRows = document.querySelectorAll('.order-row');

            orderRows.forEach(row => {
                if (filter === 'all' || row.dataset.status === filter) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    });

    // View order details
    viewOrderBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (orderModal) {
                orderModal.classList.add('active');
            }
        });
    });

    // Close order modal
    if (closeOrderModal) {
        closeOrderModal.addEventListener('click', () => orderModal.classList.remove('active'));
    }

    // Update order status
    if (updateOrderStatus) {
        updateOrderStatus.addEventListener('click', function() {
            showNotification('Statut de la commande mis à jour!', 'success');
            if (orderModal) {
                orderModal.classList.remove('active');
            }
        });
    }

    // Print order
    if (printOrder) {
        printOrder.addEventListener('click', function() {
            window.print();
        });
    }

    // Update status buttons
    updateStatusBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const row = this.closest('.order-row');
            const statusBadge = row.querySelector('.status');
            
            const statuses = ['pending', 'preparing', 'shipped', 'delivered'];
            const currentStatus = row.dataset.status;
            const currentIndex = statuses.indexOf(currentStatus);
            
            if (currentIndex < statuses.length - 1) {
                const nextStatus = statuses[currentIndex + 1];
                row.dataset.status = nextStatus;
                
                const statusTexts = {
                    'pending': 'En attente',
                    'preparing': 'En préparation',
                    'shipped': 'Expédiée',
                    'delivered': 'Livrée'
                };
                
                statusBadge.textContent = statusTexts[nextStatus];
                statusBadge.className = 'status ' + nextStatus;
                
                showNotification('Statut mis à jour: ' + statusTexts[nextStatus], 'success');
            }
        });
    });

    // Search orders
    if (searchOrders) {
        searchOrders.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            document.querySelectorAll('.order-row').forEach(row => {
                const orderId = row.querySelector('.order-id')?.textContent.toLowerCase() || '';
                const customerName = row.querySelector('.order-customer')?.textContent.toLowerCase() || '';
                
                if (orderId.includes(searchTerm) || customerName.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
}

// ========================================
// BOOST PAGE
// ========================================
function initBoost() {
    const boostProductBtns = document.querySelectorAll('.boost-product-btn');
    const boostModal = document.getElementById('boostModal');
    const closeBoostModal = document.querySelector('#boostModal .modal-close');
    const cancelBoost = document.getElementById('cancelBoost');
    const confirmBoost = document.getElementById('confirmBoost');
    const extendBtns = document.querySelectorAll('.btn-extend');
    const stopBtns = document.querySelectorAll('.btn-stop');

    if (!boostProductBtns.length) return;

    // Boost product
    boostProductBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.product-card');
            const productName = card.querySelector('h4').textContent;
            const productPrice = card.querySelector('.product-price').textContent;
            const productImage = card.querySelector('.product-image').src;
            const selectedPlan = card.querySelector('.boost-plan-select').value;

            if (boostModal) {
                // Update modal content
                document.getElementById('modalProductName').textContent = productName;
                document.getElementById('modalProductPrice').textContent = productPrice;
                document.getElementById('modalProductImage').src = productImage;

                const planDetails = {
                    'express': { name: 'Boost Express', duration: '24 heures', price: '1,000 FCFA' },
                    'standard': { name: 'Boost Standard', duration: '7 jours', price: '2,500 FCFA' },
                    'premium': { name: 'Boost Premium', duration: '15 jours', price: '6,000 FCFA' }
                };

                const plan = planDetails[selectedPlan];
                document.getElementById('modalPlanName').textContent = plan.name;
                document.getElementById('modalPlanDuration').textContent = plan.duration;
                document.getElementById('modalPlanPrice').textContent = plan.price;

                boostModal.classList.add('active');
            }
        });
    });

    // Close boost modal
    if (closeBoostModal) {
        closeBoostModal.addEventListener('click', () => boostModal?.classList.remove('active'));
    }
    if (cancelBoost) {
        cancelBoost.addEventListener('click', () => boostModal?.classList.remove('active'));
    }

    // Confirm boost
    if (confirmBoost) {
        confirmBoost.addEventListener('click', function() {
            const paymentMethod = document.querySelector('input[name="boostPayment"]:checked')?.value;
            
            if (paymentMethod) {
                showNotification('Boost activé avec succès! 🚀', 'success');
                boostModal?.classList.remove('active');
                
                // Simulate payment processing
                setTimeout(() => {
                    showNotification('Votre produit est maintenant en avant!', 'success');
                }, 1000);
            } else {
                showNotification('Veuillez sélectionner une méthode de paiement', 'error');
            }
        });
    }

    // Extend boost
    extendBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('Voulez-vous prolonger ce boost de 7 jours supplémentaires?')) {
                showNotification('Boost prolongé avec succès!', 'success');
            }
        });
    });

    // Stop boost
    stopBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('Êtes-vous sûr de vouloir arrêter ce boost?')) {
                this.closest('.boost-item').remove();
                showNotification('Boost arrêté', 'success');
            }
        });
    });
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotif = document.querySelector('.toast-notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    const notification = document.createElement('div');
    notification.className = `toast-notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#00c851' : type === 'error' ? '#ff4444' : '#2196f3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 350px;
        display: flex;
        align-items: center;
        gap: 0.75rem;
    `;

    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    notification.innerHTML = `
        <span style="font-size: 1.2rem; font-weight: bold;">${icon}</span>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// MODAL CLOSE ON OUTSIDE CLICK
// ========================================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal') && e.target.classList.contains('active')) {
        e.target.classList.remove('active');
    }
});

// ========================================
// LOGOUT FUNCTIONALITY
// ========================================
document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
            showNotification('Déconnexion en cours...', 'info');
            setTimeout(() => {
                window.location.href = '../client/index.html';
            }, 1000);
        }
    });
});

// ========================================
// NOTIFICATION BUTTON
// ========================================
document.querySelectorAll('.notification-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.stopPropagation();
        showNotification('Vous avez 3 nouvelles notifications', 'info');
    });
});

// ========================================
// BOOST BUTTON (Dashboard)
// ========================================
document.querySelectorAll('.boost-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = 'boost.html';
    });
});

// ========================================
// RESPONSIVE TABLE HANDLING
// ========================================
function makeTablesResponsive() {
    const tables = document.querySelectorAll('table');
    tables.forEach(table => {
        const wrapper = table.parentElement;
        if (wrapper && !wrapper.classList.contains('table-responsive')) {
            const responsiveWrapper = document.createElement('div');
            responsiveWrapper.style.overflowX = 'auto';
            responsiveWrapper.className = 'table-responsive';
            table.parentNode.insertBefore(responsiveWrapper, table);
            responsiveWrapper.appendChild(table);
        }
    });
}

makeTablesResponsive();

// ========================================
// LOCAL STORAGE HELPERS
// ========================================
const CreatorStorage = {
    saveProduct(product) {
        const products = this.getProducts();
        products.push({
            ...product,
            id: Date.now(),
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('creator_products', JSON.stringify(products));
    },

    getProducts() {
        return JSON.parse(localStorage.getItem('creator_products') || '[]');
    },

    updateProduct(id, updates) {
        const products = this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updates };
            localStorage.setItem('creator_products', JSON.stringify(products));
        }
    },

    deleteProduct(id) {
        const products = this.getProducts().filter(p => p.id !== id);
        localStorage.setItem('creator_products', JSON.stringify(products));
    },

    getOrders() {
        return JSON.parse(localStorage.getItem('creator_orders') || '[]');
    },

    updateOrderStatus(orderId, newStatus) {
        const orders = this.getOrders();
        const order = orders.find(o => o.id === orderId);
        if (order) {
            order.status = newStatus;
            localStorage.setItem('creator_orders', JSON.stringify(orders));
        }
    }
};

// ========================================
// STATS ANIMATION ON SCROLL
// ========================================
function animateStats() {
    const statCards = document.querySelectorAll('.stat-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.5s ease-out';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    statCards.forEach(card => observer.observe(card));
}

animateStats();

// ========================================
// AUTO-SAVE FORMS
// ========================================
function enableAutoSave() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('change', function() {
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
                localStorage.setItem('form_autosave_' + form.id, JSON.stringify(data));
            });
        });
    });
}

enableAutoSave();

// ========================================
// PRINT STYLES
// ========================================
window.addEventListener('beforeprint', () => {
    document.querySelector('.sidebar')?.style.setProperty('display', 'none');
    document.querySelector('.content-header')?.style.setProperty('display', 'none');
});

window.addEventListener('afterprint', () => {
    document.querySelector('.sidebar')?.style.removeProperty('display');
    document.querySelector('.content-header')?.style.removeProperty('display');
});

console.log('✨ Creator Interface loaded successfully!');
