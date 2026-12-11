// Data for products
const products = [
    { id: 1, name: "Noise Buds", price: 999, image: "https://m.media-amazon.com/images/I/61ev0qhPNAL._SX522_.jpg" },
    { id: 2, name: "HP Pavilion Laptop", price: 54999, image: "https://m.media-amazon.com/images/I/71Xa4o1DXpL._SX679_.jpg" },
    { id: 3, name: "Smart Watch", price: 2499, image: "https://m.media-amazon.com/images/I/41gUCLLJgzL._SX300_SY300_QL70_FMwebp_.jpg" },
    { id: 4, name: "Men's T-Shirt", price: 499, image: "https://m.media-amazon.com/images/I/713n+TxyfCL._SY879_.jpg" },
    { id: 5, name: "Bluetooth Speaker", price: 1299, image: "https://m.media-amazon.com/images/I/418SigfmUnL._SX679_.jpg" },
    { id: 6, name: "Running Shoes", price: 1999, image: "https://m.media-amazon.com/images/I/61md3szAgLL._SY695_.jpg" },
];

const productsCarousel = document.getElementById('productsCarousel');

// Function to render product cards
function renderProducts() {
    productsCarousel.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        </div>
    `).join('');
}

// Function to handle "Add to Cart" button clicks
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === productId);

    if (product) {
        const cartItem = cart.find(item => item.id === productId);
        if (cartItem) {
            cartItem.qty += 1;
        } else {
            cart.push({ id: productId, qty: 1, product });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }
}

// Function to update the cart count in the header
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.qty, 0);
    document.querySelector('.cart-count').textContent = count;
}

// Event listener for Add to Cart buttons
productsCarousel.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.id);
        addToCart(productId);
    }
});

// Initial render and cart count update
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
});
// Add this to your script.js file
const brandsCarousel = document.getElementById('brandsCarousel');
const leftArrow = document.querySelector('.left-arrow');
const rightArrow = document.querySelector('.right-arrow');

leftArrow.addEventListener('click', () => {
    brandsCarousel.scrollBy({
        left: -brandsCarousel.offsetWidth, // Scrolls left by the width of the carousel
        behavior: 'smooth'
    });
});

rightArrow.addEventListener('click', () => {
    brandsCarousel.scrollBy({
        left: brandsCarousel.offsetWidth, // Scrolls right by the width of the carousel
        behavior: 'smooth'
    });
});