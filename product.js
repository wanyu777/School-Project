// Products data and display
const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        price: 79.99,
        image:'image/1.jfif',
        description: 'Premium wireless headphones with noise cancellation and 30-hour battery life.'
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 199.99,
        image: 'image/2.jfif',
        description: 'Feature-rich smartwatch with fitness tracking, heart rate monitor, and smartphone connectivity.'
    },
    {
        id: 3,
        name: 'Laptop Stand',
        price: 49.99,
        image: 'image/3.jfif',
        description: 'Ergonomic aluminum laptop stand with adjustable height and ventilation design.'
    },
    {
        id: 4,
        name: 'Mechanical Keyboard',
        price: 129.99,
        image:'image/5.jfif',
        description: 'RGB backlit mechanical keyboard with Cherry MX switches and programmable keys.'
    },
    {
        id: 5,
        name: 'Wireless Mouse',
        price: 39.99,
        image: 'image/4.jfif',
        description: 'Ergonomic wireless mouse with precision tracking and long battery life.'
    },
    {
        id: 6,
        name: 'USB-C Hub',
        price: 34.99,
        image: 'image/6.jfif',
        description: 'Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader support.'
    },
    {
        id: 7,
        name: 'Monitor Stand',
        price: 59.99,
        image: 'image/7.jfif',
        description: 'Sleek monitor stand with storage compartments and cable management.'
    },
    {
        id: 8,
        name: 'Desk Lamp',
        price: 44.99,
        image: 'image/8.jfif',
        description: 'LED desk lamp with adjustable brightness and color temperature control.'
    },

    {
        id: 9,
        name: 'smart Phone',
        price: 44.99,
        image: 'image/OIP lap.webp',
        description: ' Smart '
    }
];

// Display products on page load
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    checkLoginStatus();
});

function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x300?text=Product+Image'">
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">CFA${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    return card;
}



// Make products array available globally for cart.js
window.products = products;
