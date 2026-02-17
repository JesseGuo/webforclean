// Sample product data
const products = [
    { 
        id: 1, 
        name: "Compatible with vileda Ultramax Spray Microfibre", 
        price: 0.84, 
        image: "./images/vileda.jpg", 
        images: ["./images/vileda.jpg", "./images/vileda 2.jpg",],
        description: "Microfiber Floor Mop Pads Replacement for Vileda Ultramax Spray Microfibre"
    },
    { 
        id: 2, 
        name: "Compatible with Swiffer Wet Jet", 
        price: 0.63, 
        image: "./images/swiffer.jpg", 
        images: ["./images/swiffer-1.jpg", "./images/swiffer-3.jpg"],
        description: "Compatible with Swiffer Wetjet Wet Spray Mop", 
        features: []
    },
    { 
        id: 3, 
        name: "Compatible with Sleeve VILEDA Spin & Clean 161822", 
        price: 0.77, 
        image: "./images/Sleeve VILEDA.jpg", 
        images: ["./images/Sleeve VILEDA-1.jpg","./images/Sleeve VILEDA-2.jpg"],
        description: "Compatible with Sleeve VILEDA Spin & Clean 161822" 
    },
    { 
        id: 4, 
        name: "Compatible with Vileda Ultramat/UltraMax XL", 
        price: 0.98, 
        image: "./images/UltraMax XL.jpg", 
        images: ["./images/UltraMax XL.jpg", "./images/UltraMax XL 2.jpg"],
        description: "Compatible with Vileda Ultramat/UltraMax XL"
    },
    { 
        id: 5, 
        name: "Compatible with Shark S7000AMZ S7001 T2 T21 U6002", 
        price: 0.67, 
        image: "./images/Shark S7000AMZ.jpg", 
        images: ["./images/Shark S7000AMZ-1.jpg","./images/Shark S7000AMZ-2.jpg"],
        description: "Compatible with Shark S7000AMZ S7001 T2 T21 U6002" 
    },
    { 
        id: 6, 
        name: "Compatible with  Rowenta RY7xxx, RY8xxx Replacement", 
        price: 1.95, 
        image: "./images/Rowenta.jpg", 
        images: [],
        description: "Compatible with Rowenta RY7xxx, RY8xxx Replacement"
    },
    { 
        id: 7, 
        name: "Compatible with  Promist MAX Spray Mop", 
        price: 0.97, 
        image: "./images/Promist MAX Spray Mop.jpg", 
        images: [],
        description: "Compatible with  Promist MAX Spray Mop"
    },
    { 
        id: 8, 
        name: "Compatible with  Schenley steam mop", 
        price: 0.5, 
        image: "./images/schenley2.jpg", 
        images: [],
        description: "Compatible with Schenley steam mop" 
    },
    { 
        id: 9, 
        name: "Compatible with  Bissell SpinWave SmartSteam Scrubbing Steam Mop 3897A", 
        price: 1, 
        image: "./images/Bissell SpinWave SmartSteam Scrubbing Steam Mop 3897A .jpeg", 
        images: ["./images/Bissell-1.jpg"],
        description: "Bissell SpinWave SmartSteam Scrubbing Steam Mop 3897A " 
    },
    { 
        id: 10, 
        name: "Compatible with  Leifheit Profi Floor Wiper ", 
        price: 1, 
        image: "./images/leifheit.jpg", 
        images: [],
        description: "Leifheit Profi Floor Wiper, 42" 
    },
    { 
        id: 11, 
        name: "Compatible with  Polti Vaporetto Kit Vaporflexi", 
        price: 0.8, 
        image: "./images/Polti Vaporetto Kit Vaporflexi Brush.jpg", 
        images: ["./images/Polti Vaporetto Kit Vaporflexi Brush.jpg","./images/Polti-2.jpg"],
        description: "Polti Vaporetto Kit Vaporflexi Brush，Vaporetto Pro" 
    }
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
            // 构建多图HTML（如果有额外图片则渲染，无则隐藏）
            let extraImagesHtml = '';
            if (product.images && product.images.length > 0) {
                extraImagesHtml = `
                    <div class="product-extra-images">
                        <h3>More Product Images</h3>
                        <div class="extra-images-grid">
                            ${product.images.map(img => `
                                <img src="${img}" alt="${product.name} - additional view" class="extra-product-image">
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            // 渲染详情页完整HTML（包含主图 + 多图）
            productDetailContainer.innerHTML = `
                <div class="product-detail-content">
                    <!-- 主图 -->
                    <div class="product-main-image-wrapper">
                        <img src="${product.image}" alt="${product.name}" class="product-detail-image">
                    </div>
                    
                    <!-- 产品信息 -->
                    <div class="product-detail-info">
                        <h2>${product.name}</h2>
                        <p class="product-detail-price">$${product.price.toFixed(2)}</p>
                        <p class="product-detail-description">${product.description}</p>
                        <a href="index.html" class="btn">Back to Products</a>
                    </div>
                </div>
                
                <!-- 新增：多图区域 -->
                ${extraImagesHtml}
            `;

            // 新增：点击多图切换主图
            if (product.images && product.images.length > 0) {
                setTimeout(() => { // 延迟确保DOM已渲染
                    const extraImages = document.querySelectorAll('.extra-product-image');
                    const mainImage = document.querySelector('.product-detail-image');
                    extraImages.forEach(img => {
                        img.addEventListener('click', () => {
                            mainImage.src = img.src; // 切换主图为点击的缩略图
                        });
                    });
                }, 100);
            }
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
