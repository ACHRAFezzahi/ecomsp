// Product Database
const products = [
    { id: 3, name: "New Balance 550", brand: "New Balance", price: 110.00, img: "https://nb.scene7.com/is/image/NB/u992bb_nb_02_i?$pdpflexf22x$&qlt=80&fmt=webp&wid=880&hei=880" },
    { id: 6, name: "New Balance 990v6", brand: "New Balance", price: 200.00, img: "https://nb.scene7.com/is/image/NB/macr11fv_nb_05_i?$pdpflexf2$&wid=440&hei=440" },
    { id: 10, name: "Adidas Gazelle", brand: "Adidas", price: 115.00, img: "https://upload.wikimedia.org/wikipedia/commons/1/19/Adidas_Gazelle.jpg" },
    { id: 11, name: "New Balance Sneaker", brand: "New Balance", price: 120.00, img: "https://nb.scene7.com/is/image/NB/melps2df_nb_05_i?$pdpflexf2$&wid=440&hei=440" },
    { id: 12, name: "Adidas JI2316", brand: "Adidas", price: 120.00, img: "https://assets.adidas.com/images/w_450,f_auto,q_auto/614fec0a66954ffa93912c38479329bf_9366/JI2316_HM3_hover.jpg" },
    { id: 13, name: "Adidas KI5233", brand: "Adidas", price: 120.00, img: "https://assets.adidas.com/images/w_1880,f_auto,q_auto/85f02d91fe1b4a66ae25514757e78f4c_9366/KI5233_HM1.jpg" },
    { id: 14, name: "Adidas KJ4642", brand: "Adidas", price: 120.00, img: "https://assets.adidas.com/images/w_450,f_auto,q_auto/d787bb5bcffa40e0afb631b773135a2f_faec/KJ4642_HM3_hover.tiff" },
    { id: 15, name: "Adidas B75806", brand: "Adidas", price: 120.00, img: "https://assets.adidas.com/images/w_1880,f_auto,q_auto/3bbecbdf584e40398446a8bf0117cf62_9366/B75806_01_00_standard.jpg" },
    { id: 16, name: "Nike Air Force 1 '07", brand: "Nike", price: 120.00, img: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/b7d9211c-26e7-431a-ac24-b0540fb3c00f/AIR+FORCE+1+%2707.png" },
    { id: 17, name: "Nike Dunk Low SE Street", brand: "Nike", price: 120.00, img: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/5975cb4f-4f19-4f14-880e-e6984ba503a1/WMNS+NIKE+DUNK+LOW+SE+STREET1.png" },
    { id: 18, name: "Nike Air Jordan 1 Mid SE BG", brand: "Nike", price: 120.00, img: "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a0e02b02-5f1c-4e08-a437-a4b3a858a043/AIR+JORDAN+1+MID+SE+BG.png" }
];

let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const closeCart = document.getElementById('closeCart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Display Products
function renderProducts(filter = 'all') {
    productGrid.innerHTML = '';
    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => (p.filter || p.brand) === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <div>
                    <span class="product-brand">${product.brand}</span>
                    <h3 class="product-title">${product.name}</h3>
                    ${product.imageCredit ? `<a class="image-credit" href="${product.imageCreditUrl}" target="_blank" rel="noopener noreferrer">${product.imageCredit}</a>` : ''}
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Filter Functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        renderProducts(filterValue);
    });
});

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
    openCartDrawer();
}

// Update Cart UI
function updateCart() {
    cartItemsContainer.innerHTML = '';
    let totalCount = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    } else {
        cart.forEach(item => {
            totalCount += item.quantity;
            totalPrice += item.price * item.quantity;

            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    cartCount.textContent = totalCount;
    cartTotalPrice.textContent = `$${totalPrice.toFixed(2)}`;
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Drawer Open/Close Controls
function openCartDrawer() {
    cartDrawer.classList.add('open');
    overlay.classList.add('active');
}

function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    overlay.classList.remove('active');
}

cartBtn.addEventListener('click', openCartDrawer);
closeCart.addEventListener('click', closeCartDrawer);
overlay.addEventListener('click', closeCartDrawer);

// Mobile Navbar Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Checkout Simulation
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your purchase! Your sneaker order is confirmed.');
    cart = [];
    updateCart();
    closeCartDrawer();
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});