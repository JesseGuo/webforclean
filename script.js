// Sample product data
const products = [
    // {
    //     id: 1,
    //     name: "Wireless Headphones",
    //     price: 149.99,
    //     description: "High-quality wireless headphones with noise cancellation and 20-hour battery life.",
    //     image: "https://picsum.photos/id/1/500/500",
    //     features: [
    //         "Bluetooth 5.0 connectivity",
    //         "Active noise cancellation",
    //         "20-hour battery life",
    //         "Built-in microphone",
    //         "Foldable design"
    //     ]
    // },
    { id: 1, name: "Compatible with vileda Ultramax Spray Microfibre", price: 0.84, image: "./images/vileda.jpg", description: "Microfiber Floor Mop Pads Replacement for Vileda Ultramax Spray Microfibre"},
    { id: 2, name: "Compatible with Swiffer Wet Jet", price: 0.63, image: "./images/swiffer.jpg", description: "Compatible with Swiffer Wetjet Wet Spray Mop", features: []},
    { id: 3, name: "Compatible with Sleeve VILEDA Spin & Clean 161822", price: 0.77, image: "./images/Sleeve VILEDA.jpg", description: "Compatible with Sleeve VILEDA Spin & Clean 161822" },
    { id: 4, name: "Compatible with Vileda Ultramat/UltraMax XL", price: 0.98, image: "./images/UltraMax XL.jpg", description: "Compatible with Vileda Ultramat/UltraMax XL"},
    { id: 5, name: "Compatible with Shark S7000AMZ S7001 T2 T21 U6002", price: 0.67, image: "./images/Shark S7000AMZ.jpg", description: "Compatible with Shark S7000AMZ S7001 T2 T21 U6002" },
    { id: 6, name: "Compatible with  Rowenta RY7xxx, RY8xxx Replacement", price: 1.95, image: "./images/Rowenta.jpg", description: "Compatible with Rowenta RY7xxx, RY8xxx Replacement"},
    { id: 6, name: "Compatible with  Promist MAX Spray Mop", price: 0.97, image: "./images/Promist MAX Spray Mop.jpg", description: "Compatible with  Promist MAX Spray Mop"},
    { id: 7, name: "Compatible with  Schenley steam mop", price: 0.5, image: "./images/schenley2.jpg", description: "Compatible with Schenley steam mop" },
    { id: 8, name: "Compatible with  Bissell SpinWave SmartSteam Scrubbing Steam Mop 3897A", price: 1, image: "./images/Bissell SpinWave SmartSteam Scrubbing Steam Mop 3897A .jpeg", description: "Bissell SpinWave SmartSteam Scrubbing Steam Mop 3897A " },
    { id: 9, name: "Compatible with  Leifheit Profi Floor Wiper ", price: 1, image: "./images/leifheit.jpg", description: "Leifheit Profi Floor Wiper, 42" },
];

// Function to display products on the main page
function displayProducts() {
    const productsContainer = document.getElementById('products-container');
    
    if (productsContainer) {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <p class="product-description">${product.description.substring(0, 100)}...</p>
                    <a href="product.html?id=${product.id}" class="btn">View Details</a>
                </div>
            `;
            
            productsContainer.appendChild(productCard);
        });
    }
}

// Function to display a single product on the product page
function displayProductDetail() {
    const productDetailContainer = document.getElementById('product-detail');
    
    if (productDetailContainer) {
        // Get product ID from URL query parameter
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        
        // Find the product with the matching ID
        const product = products.find(p => p.id === productId);
        
        if (product) {
            productDetailContainer.innerHTML = `
                <div class="product-detail-content">
                    <img src="${product.image}" alt="${product.name}" class="product-detail-image">
                    <div class="product-detail-info">
                        <h2>${product.name}</h2>
                        <p class="product-detail-price">$${product.price.toFixed(2)}</p>
                        <p class="product-detail-description">${product.description}</p>
                        
                        <a href="index.html" class="btn">Back to Products</a>
                    </div>
                </div>
            `;
        } else {
            productDetailContainer.innerHTML = `<p>Product not found.</p><a href="index.html" class="btn">Back to Products</a>`;
        }
    }
}

// Initialize the appropriate functionality based on the current page
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.endsWith('product.html')) {
        displayProductDetail();
    } else {
        displayProducts();
    }
});
    