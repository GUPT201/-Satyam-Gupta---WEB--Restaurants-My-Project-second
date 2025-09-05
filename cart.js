// Cart functionality for Indian Food Restaurant with integrated Place Order feature
class Cart {
    constructor() {
        this.items = [];
        this.loadFromStorage();
        this.updateUI();
    }

    // Add item to cart
    addItem(item) {
        const existingItem = this.items.find(cartItem =>
            cartItem.id === item.id && cartItem.name === item.name
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: 1
            });
        }

        this.saveToStorage();
        this.updateUI();
        this.showNotification(`${item.name} added to cart!`);
    }

    // Remove item from cart
    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.saveToStorage();
        this.updateUI();
    }

    // Update item quantity
    updateQuantity(itemId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeItem(itemId);
            return;
        }

        const item = this.items.find(item => item.id === itemId);
        if (item) {
            item.quantity = newQuantity;
            this.saveToStorage();
            this.updateUI();
        }
    }

    // Get total items count
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // Get total price
    getTotalPrice() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Clear cart
    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.updateUI();
    }

    // Save to localStorage
    saveToStorage() {
        localStorage.setItem('cartItems', JSON.stringify(this.items));
    }

    // Load from localStorage
    loadFromStorage() {
        const savedItems = localStorage.getItem('cartItems');
        if (savedItems) {
            this.items = JSON.parse(savedItems);
        }
    }

    // Update UI elements
    updateUI() {
        this.updateCartCount();
        this.updateCartModal();
    }

    // Update cart count in navigation
    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const count = this.getTotalItems();
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'block' : 'none';
        }
    }

    // Update cart modal content
    updateCartModal() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');

        if (!cartItemsContainer || !cartTotal) return;

        // Clear existing items
        cartItemsContainer.innerHTML = '';

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align: center; color: #7f8c8d; font-style: italic; padding: 20px;">Your cart is empty</p>';
            cartTotal.textContent = 'Total: ₹0.00';
            return;
        }

        // Add cart items
        this.items.forEach(item => {
            const itemElement = this.createCartItemElement(item);
            cartItemsContainer.appendChild(itemElement);
        });

        // Update total
        cartTotal.textContent = `Total: ₹${this.getTotalPrice().toFixed(2)}`;
    }

    // Create cart item element
    createCartItemElement(item) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)} each</p>
                <div class="quantity-controls">
                    <button class="decrease-qty" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-qty" data-id="${item.id}">+</button>
                    <button class="remove-btn" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;

        // Add event listeners
        const decreaseBtn = itemDiv.querySelector('.decrease-qty');
        const increaseBtn = itemDiv.querySelector('.increase-qty');
        const removeBtn = itemDiv.querySelector('.remove-btn');

        decreaseBtn.addEventListener('click', () => {
            this.updateQuantity(item.id, item.quantity - 1);
        });

        increaseBtn.addEventListener('click', () => {
            this.updateQuantity(item.id, item.quantity + 1);
        });

        removeBtn.addEventListener('click', () => {
            this.removeItem(item.id);
            this.showNotification(`${item.name} removed from cart!`);
        });

        return itemDiv;
    }

    // Show notification
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 12px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1001;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Checkout: Show order summary and send order data to backend
    checkout() {
        if (this.items.length === 0) {
            this.showNotification('Your cart is empty!');
            return;
        }

        // Show order summary in modal
        this.showOrderSummary();
    }

    // Show order summary in the cart modal
    showOrderSummary() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');

        if (!cartItemsContainer || !cartTotal) return;

        // Clear existing items
        cartItemsContainer.innerHTML = '';

        // Create order summary header
        const header = document.createElement('h3');
        header.textContent = 'Order Summary';
        cartItemsContainer.appendChild(header);

        // List each item with quantity and price
        this.items.forEach(item => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-summary-item';
            orderItem.textContent = `${item.name} x ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`;
            cartItemsContainer.appendChild(orderItem);
        });

        // Show total
        cartTotal.textContent = `Total: ₹${this.getTotalPrice().toFixed(2)}`;

        // Add confirm and cancel buttons
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'order-actions';

        const confirmBtn = document.createElement('button');
        confirmBtn.textContent = 'Confirm Order';
        confirmBtn.className = 'confirm-order-btn';
        confirmBtn.addEventListener('click', () => this.submitOrder());

        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cancel';
        cancelBtn.className = 'cancel-order-btn';
        cancelBtn.addEventListener('click', () => this.updateCartModal());

        actionsDiv.appendChild(confirmBtn);
        actionsDiv.appendChild(cancelBtn);

        cartItemsContainer.appendChild(actionsDiv);
    }

    // Submit order data to backend (placeholder)
    submitOrder() {
        // Prepare order data
        const orderData = {
            items: this.items,
            total: this.getTotalPrice()
        };

        // For now, just log the order data and clear cart
        console.log('Order submitted:', orderData);
        this.showNotification('Order placed successfully!');

        // Clear cart after order
        this.clearCart();

        // Close cart modal
        closeCartModal();
    }
}

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Create global cart instance
    window.cart = new Cart();

    // Add cart icon to navigation
    addCartIconToNav();

    // Add event listeners for add to cart buttons
    setupAddToCartButtons();

    // Setup cart modal
    setupCartModal();
});

// Add cart icon to navigation
function addCartIconToNav() {
    const nav = document.querySelector('nav ul');
    if (nav) {
        const cartLi = document.createElement('li');
        cartLi.innerHTML = `
            <div class="cart-icon" onclick="openCartModal()">
                <i class="fas fa-shopping-cart"></i>
                <span class="cart-count" style="display: none;">0</span>
            </div>
        `;
        nav.appendChild(cartLi);
    }
}

// Setup add to cart buttons
function setupAddToCartButtons() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn')) {
            e.preventDefault();

            // Get menu item data from the button's parent card
            const menuCard = e.target.closest('.menu-card');
            if (menuCard) {
                const itemData = {
                    id: menuCard.dataset.id || Date.now().toString(),
                    name: menuCard.querySelector('.menu-card-title').textContent,
                    price: parseFloat(menuCard.querySelector('.menu-card-price').textContent.replace('$', '').replace('₹', '')),
                    image: menuCard.querySelector('.menu-card-img').src
                };

                window.cart.addItem(itemData);
            }
        }
    });
}

// Setup cart modal
function setupCartModal() {
    // Create modal HTML
    const modalHTML = `
        <div id="cart-modal">
            <div id="cart-modal-content">
                <button id="close-cart-btn" onclick="closeCartModal()">&times;</button>
                <h2>Your Shopping Cart</h2>
                <div id="cart-items"></div>
                <div id="cart-total">Total: ₹0.00</div>
                <div class="cart-actions">
                    <button id="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
                    <button id="checkout-btn" onclick="checkout()">Place Order</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Close modal when clicking outside
    document.getElementById('cart-modal').addEventListener('click', function(e) {
        if (e.target.id === 'cart-modal') {
            closeCartModal();
        }
    });
}

// Global functions for modal control
function openCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'block';
        window.cart.updateCartModal();
    }
}

function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        window.cart.clearCart();
        window.cart.showNotification('Cart cleared!');
    }
}

function checkout() {
    window.cart.checkout();
}

// Add notification animations to CSS
const notificationStyles = `
@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
