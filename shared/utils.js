// Shared utility functions
class Utils {
    // Format currency
    static formatCurrency(amount) {
        return new Intl.NumberFormat('fr-SN', {
            style: 'currency',
            currency: 'XOF',
            minimumFractionDigits: 0
        }).format(amount).replace('XOF', 'FCFA');
    }

    // Format date
    static formatDate(date) {
        return new Intl.DateTimeFormat('fr-FR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(new Date(date));
    }

    // Show notification
    static showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }

    // Modal management
    static openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    static closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // Local storage helpers
    static getStorage(key) {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch {
            return null;
        }
    }

    static setStorage(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    // API helpers
    static async apiCall(endpoint, options = {}) {
        const baseUrl = 'https://api.eleganceplus.com'; // Replace with actual API
        
        try {
            const response = await fetch(`${baseUrl}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API call failed:', error);
            throw error;
        }
    }

    // Payment integration
    static async processWavePayment(amount, phone) {
        // Wave API integration
        try {
            const response = await this.apiCall('/payments/wave', {
                method: 'POST',
                body: JSON.stringify({ amount, phone })
            });
            return response;
        } catch (error) {
            throw new Error('Erreur de paiement Wave');
        }
    }

    static async processOrangeMoneyPayment(amount, phone) {
        // Orange Money API integration
        try {
            const response = await this.apiCall('/payments/orange-money', {
                method: 'POST',
                body: JSON.stringify({ amount, phone })
            });
            return response;
        } catch (error) {
            throw new Error('Erreur de paiement Orange Money');
        }
    }

    // Geolocation helpers
    static getCurrentPosition() {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Géolocalisation non supportée'));
                return;
            }

            navigator.geolocation.getCurrentPosition(
                position => resolve({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                }),
                error => reject(error),
                { enableHighAccuracy: true, timeout: 10000 }
            );
        });
    }

    // Chat functionality
    static initChat(containerId, userType = 'client') {
        const container = document.getElementById(containerId);
        if (!container) return;

        const messages = this.getStorage(`chat_${userType}`) || [];
        this.renderMessages(container, messages);

        // Setup real-time messaging (WebSocket in production)
        this.setupChatListeners(container, userType);
    }

    static renderMessages(container, messages) {
        const messagesHtml = messages.map(msg => `
            <div class="message ${msg.sender === 'me' ? 'user' : 'other'}">
                <div class="message-content">
                    <p>${msg.text}</p>
                    <span class="message-time">${this.formatTime(msg.timestamp)}</span>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = messagesHtml;
        container.scrollTop = container.scrollHeight;
    }

    static setupChatListeners(container, userType) {
        const input = container.parentElement.querySelector('input[type="text"]');
        const sendBtn = container.parentElement.querySelector('.send-btn');

        const sendMessage = () => {
            const text = input.value.trim();
            if (!text) return;

            const message = {
                text,
                sender: 'me',
                timestamp: Date.now()
            };

            const messages = this.getStorage(`chat_${userType}`) || [];
            messages.push(message);
            this.setStorage(`chat_${userType}`, messages);

            this.renderMessages(container, messages);
            input.value = '';

            // Simulate response (replace with real WebSocket)
            setTimeout(() => {
                const response = {
                    text: 'Message reçu, nous vous répondrons bientôt.',
                    sender: 'other',
                    timestamp: Date.now()
                };
                messages.push(response);
                this.setStorage(`chat_${userType}`, messages);
                this.renderMessages(container, messages);
            }, 1000);
        };

        sendBtn.addEventListener('click', sendMessage);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }

    static formatTime(timestamp) {
        return new Date(timestamp).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Product management
    static getProducts(category = 'all', boosted = false) {
        // Simulated product data - replace with API call
        const products = [
            {
                id: 1,
                name: 'Montre Élégante Femme',
                creator: 'CreatorMode',
                price: 25000,
                image: '../images/montre-femme.jpg',
                category: 'accessoires',
                boosted: true,
                rating: 4.8,
                views: 245
            },
            {
                id: 2,
                name: 'Sac à Main Premium',
                creator: 'LuxuryBags',
                price: 45000,
                image: '../images/sac.jpg',
                category: 'accessoires',
                boosted: false,
                rating: 4.6,
                views: 156
            },
            {
                id: 3,
                name: 'Chaussures Femme',
                creator: 'StyleFeet',
                price: 35000,
                image: '../images/chaussure-femme.jpg',
                category: 'chaussures',
                boosted: true,
                rating: 4.7,
                views: 198
            },
            {
                id: 4,
                name: 'Bijou Élégant',
                creator: 'JewelryArt',
                price: 15000,
                image: '../images/bijou.jpg',
                category: 'accessoires',
                boosted: false,
                rating: 4.5,
                views: 89
            }
        ];

        let filtered = products;

        if (category !== 'all') {
            filtered = filtered.filter(p => p.category === category);
        }

        if (boosted) {
            filtered = filtered.filter(p => p.boosted);
        }

        // Sort boosted products first
        return filtered.sort((a, b) => b.boosted - a.boosted);
    }

    // Cart management
    static getCart() {
        return this.getStorage('cart') || [];
    }

    static addToCart(productId, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ productId, quantity, addedAt: Date.now() });
        }

        this.setStorage('cart', cart);
        this.updateCartUI();
        this.showNotification('Produit ajouté au panier');
    }

    static removeFromCart(productId) {
        const cart = this.getCart().filter(item => item.productId !== productId);
        this.setStorage('cart', cart);
        this.updateCartUI();
        this.showNotification('Produit retiré du panier');
    }

    static updateCartQuantity(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.productId === productId);
        
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeFromCart(productId);
                return;
            }
        }

        this.setStorage('cart', cart);
        this.updateCartUI();
    }

    static updateCartUI() {
        const cart = this.getCart();
        const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        const cartCountElements = document.querySelectorAll('.cart-count');
        cartCountElements.forEach(el => el.textContent = cartCount);
    }

    static clearCart() {
        this.setStorage('cart', []);
        this.updateCartUI();
    }

    // Order management
    static createOrder(orderData) {
        const order = {
            id: 'EL' + Date.now(),
            ...orderData,
            status: 'pending',
            createdAt: Date.now()
        };

        const orders = this.getStorage('orders') || [];
        orders.push(order);
        this.setStorage('orders', orders);

        return order;
    }

    static getOrders() {
        return this.getStorage('orders') || [];
    }

    static updateOrderStatus(orderId, status) {
        const orders = this.getOrders();
        const order = orders.find(o => o.id === orderId);
        
        if (order) {
            order.status = status;
            order.updatedAt = Date.now();
            this.setStorage('orders', orders);
        }
    }
}

// Initialize cart UI on page load
document.addEventListener('DOMContentLoaded', () => {
    Utils.updateCartUI();
});

// Global modal close functionality
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-close') || 
        e.target.closest('.modal-close')) {
        const modal = e.target.closest('.modal');
        if (modal) {
            Utils.closeModal(modal.id);
        }
    }
    
    if (e.target.classList.contains('modal')) {
        Utils.closeModal(e.target.id);
    }
});

// Export for use in other files
window.Utils = Utils;