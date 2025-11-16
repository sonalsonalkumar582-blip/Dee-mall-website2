// ===============================================
// E-COMMERCE CART AND SEARCH LOGIC
// ===============================================

const products = [
    { id: 1, name: "Smartphone (Pro)", price: 299.99, image: "mobile.jpg" },
    { id: 2, name: "Bluetooth Headphones", price: 14.99, image: "headphone.jpg" },
    { id: 3, name: "Fashion T-Shirt (XL)", price: 9.99, image: "tshirt.jpg" },
    { id: 4, name: "Kitchen Blender Set", price: 34.99, image: "blender.jpg" }
];

let cart = JSON.parse(localStorage.getItem('cart')) || []; 

// Cart and Product Rendering Functions (Keeping it concise)

function handleAddToCart(event) {
    if (!event.target.dataset.id) return;
    const productId = parseInt(event.target.dataset.id);
    const productToAdd = products.find(p => p.id === productId);

    if (productToAdd) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...productToAdd, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        // NOTE: Ensure you are using backticks (`) here
        alert(`${productToAdd.name} has been added to your cart!`); 
    }
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
    // ... (rest of cart update logic)
}

function renderProducts(listToRender = products) {
    const productList = document.getElementById('product-list');
    if (!productList) return;
    productList.innerHTML = ''; 

    listToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <a href="product-detail.html?id=${product.id}" class="product-link">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
            </a>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        `;
        productList.appendChild(productCard);
    });

    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();
    const productList = document.getElementById('product-list');
    
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm)
    );

    if (filteredProducts.length === 0) {
        productList.innerHTML = '<p style="text-align: center; width: 100%; padding: 40px;">No products found matching "' + searchInput.value + '".</p>';
    } else {
        renderProducts(filteredProducts);
    }
}

// ... (renderfullCartpage and Cart/Search Event Listeners setup remain) ...

const cartButton = document.getElementById('cart-button');
const cartPopup = document.getElementById('cart-popup');
if (cartButton && cartPopup) {
    cartButton.addEventListener('click', () => {
        cartPopup.classList.remove('cart-popup-hidden');
        updateCartDisplay(); 
    });
    // Add logic for closing cart popup if needed
}

// ===============================================
// AUTHENTICATION LOGIC (Login & Register)
// ===============================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Login Logic (ID: login-form) ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(event) {
            event.preventDefault(); 
            const emailValue = document.getElementById('email').value; 
            const passwordValue = document.getElementById('password').value;

            try {
                const response = await fetch('http://localhost:3000/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        // Sending email value as 'username' to match backend query
                        username: emailValue, 
                        password: passwordValue
                    })
                });

                const data = await response.json();
                if (response.ok) {
                    localStorage.setItem('userToken', data.token);
                    alert('Login Successful!');
                } else {
                    alert('Login Failed: ' + data.message);
                }
            } catch (error) {
                console.error('Login Network Error:', error);
                alert('Login failed. Check server connection (port 3000) or browser console.');
            }
        });
    }

    // --- Registration Logic (ID: register-form) ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            
            // Debug Test: Check if listener triggers
            console.log("Registration attempt initiated...");
            
            const nameValue = document.getElementById('name').value;
            const emailValue = document.getElementById('reg-email').value; 
            const passwordValue = document.getElementById('reg-password').value;

            try {
                const response = await fetch('http://localhost:3000/api/auth/register', { 
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        // Sending name value as 'username' to match backend requirements
                        username: nameValue, 
                        email: emailValue, 
                        password: passwordValue
                    })
                });

                const data = await response.json();
                if (response.ok) {
                    alert('Registration Successful! Please login now.');
                    window.location.href = '/account.html'; 
                } else {
                    alert('Registration Failed: ' + data.message);
                }
            } catch (error) {
                console.error('Registration Network Error:', error);
                alert('Registration failed. Check server connection (port 3000).');
            }
        });
    }
    
    // Page load initialization
    if (document.getElementById('product-list')) {
        renderProducts();
    }
    updateCartDisplay(); 
});