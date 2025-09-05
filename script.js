console.log('Public script loaded successfully!');

// Shopping Cart State Management
let cart = [];
let cartTotal = 0;

// Initialize cart from localStorage
function initializeCart() {
    const savedCart = localStorage.getItem('restaurant-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay();
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('restaurant-cart', JSON.stringify(cart));
}

// Add item to cart
function addToCart(itemName, itemPrice, itemImage) {
    const existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: itemName,
            price: parseFloat(itemPrice),
            image: itemImage,
            quantity: 1
        });
    }

    saveCart();
    updateCartDisplay();
    showMessage(`Added ${itemName} to cart!`);
}

// Remove item from cart
function removeFromCart(itemName) {
    cart = cart.filter(item => item.name !== itemName);
    saveCart();
    updateCartDisplay();
}

// Update item quantity
function updateQuantity(itemName, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(itemName);
        return;
    }

    const item = cart.find(item => item.name === itemName);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartDisplay();
    }
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');

    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }

    if (cartItems) {
        cartItems.innerHTML = '';
        cartTotal = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            cartTotal += itemTotal;

            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>₹${item.price} x ${item.quantity} = ₹${itemTotal.toFixed(2)}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${item.name}', ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.name}', ${item.quantity + 1})">+</button>
                        <button onclick="removeFromCart('${item.name}')" class="remove-btn">Remove</button>
                    </div>
                </div>
            `;
            cartItems.appendChild(cartItemElement);
        });
    }

    if (cartTotalElement) {
        cartTotalElement.textContent = `₹${cartTotal.toFixed(2)}`;
    }
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
    updateCartDisplay();
    showMessage('Cart cleared!');
}

// Show cart modal
function showCart() {
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Hide cart modal
function hideCart() {
    const cartModal = document.getElementById('cart-modal');
    if (cartModal) {
        cartModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Show message function
function showMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'info-box success';
    messageDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        ${message}
    `;
    document.body.appendChild(messageDiv);

    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 3000);
}

// Function to refresh samosa image
function refreshSamosaImage() {
    const samosaImages = document.querySelectorAll('.generated-samosa');
    samosaImages.forEach(img => {
        // Add timestamp to URL to prevent caching
        const timestamp = new Date().getTime();
        img.src = `/api/generate-samosa?t=${timestamp}`;
    });
}

// Function to handle image loading errors
function handleImageError(img) {
    console.log('Image failed to load, showing placeholder');
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlNhbW9zYSBJbWFnZTwvdGV4dD48L3N2Zz4=';
}

// Add interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s ease';
        });
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Hamburger menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('nav ul');
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('open');
        });
    }

    // Add error handling for generated images
    const generatedImages = document.querySelectorAll('.generated-samosa');
    generatedImages.forEach(img => {
        img.addEventListener('error', () => handleImageError(img));
    });

    // Navigation functionality
    setupNavigation();

    // Search functionality
    setupSearch();

    // Category filtering functionality
    setupCategoryFiltering();

    // Initialize shopping cart
    initializeCart();

    console.log('All interactive elements initialized, including navigation, search, cart, and image handlers');
});

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('search');
    const searchBtn = document.getElementById('search-btn');
    const menuCards = document.querySelectorAll('.menu-card');
    
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        menuCards.forEach(card => {
            const title = card.querySelector('.menu-card-title').textContent.toLowerCase();
            const description = card.querySelector('.menu-card-desc').textContent.toLowerCase();
            
            if (searchTerm === '' || title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Category filtering functionality
function setupCategoryFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            menuCards.forEach(card => {
                const cardCategory = card.parentElement.id; // Assuming the category is the id of the parent div
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Navigation functionality
function setupNavigation() {
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section, .menu-category[id]');
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Smooth scroll to section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update URL hash without scrolling
                history.pushState(null, null, '#' + targetId);
                
                // Update active state
                updateActiveNavLink(targetId);
            }
        });
    });
    
    // Update active nav link based on scroll position
    function updateActiveNavLink(activeId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + activeId) {
                link.classList.add('active');
            }
        });
    }
    
    // Intersection Observer to update active nav link on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateActiveNavLink(entry.target.id);
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        if (section.id) {
            observer.observe(section);
        }
    });
    
    // Set initial active state based on URL hash
    if (window.location.hash) {
        const initialId = window.location.hash.substring(1);
        updateActiveNavLink(initialId);
    }
}


const foodCategories = {
        "Samosa": "Snacks",
        "Paneer Tikka Roll": "Snacks",
        "Paneer Cheese Vada Pav": "Snacks",
        "Chicken 65": "Snacks",
        "Vegetable Pakora": "Snacks",

        "Paneer Butter Masala": "Curries",
        "Chana Masala": "Curries",
        "Malai Kofta": "Curries",
        "Baingan Bharta": "Curries",
        "Butter Chicken": "Curries",
        "Chicken Tikka Masala": "Curries",
        "Lamb Rogan Josh": "Curries",
        "Fish Curry": "Curries",

        "Naan": "Breads",
        "Roti/Chapati": "Breads",
        "Paratha": "Breads",
        "Kulcha": "Breads",

        "Chicken Biryani": "Rice & Biryani",
        "Vegetable Biryani": "Rice & Biryani",
        "Vegetable Pulao": "Rice & Biryani",
        "Jeera Rice": "Rice & Biryani",

        "Gulab Jamun": "Desserts",
        "Rasmalai": "Desserts",
        "Kheer": "Desserts",
        "Jalebi": "Desserts",

        "Masala Chai": "Drinks",
        "Mango Lassi": "Drinks",
        "Nimbu Pani": "Drinks",
        "Badam Milk": "Drinks"
    };

    function searchFood() {
        const searchInput = document.getElementById("search-box").value.trim();
        const category = foodCategories[searchInput];

        if (category) {
            document.getElementById("result").innerHTML = `
                <h3>✅ ${searchInput}</h3>
                <p><b>Category:</b> ${category}</p>
                <button onclick="confirmOrder('${searchInput}', '${category}')">Book Order</button>
            `;
        } else {
            document.getElementById("result").innerHTML = "<p>❌ Item not found. Please try again.</p>";
        }
    }

    function confirmOrder(item, category) {
        alert(`Your order for ${item} (${category}) has been confirmed ✅`);
    }
    document.getElementById("search-btn").addEventListener("click", searchFood);

    document.getElementById("search-box").addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            searchFood();
        }   
    });