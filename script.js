const products = [
    {
        id: 1,
        name: "Classic Men's Shirt",
        category: "Men",
        price: 1250,
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
    },
    {
        id: 2,
        name: "Premium Women's Dress",
        category: "Women",
        price: 2200,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },
    {
        id: 3,
        name: "Modern Men's Jacket",
        category: "Men",
        price: 2800,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600"
    },
    {
        id: 4,
        name: "Elegant Handbag",
        category: "Accessories",
        price: 1800,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 5,
        name: "Women's Casual Outfit",
        category: "Women",
        price: 1950,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
    },
    {
        id: 6,
        name: "Classic Wrist Watch",
        category: "Accessories",
        price: 3200,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 7,
        name: "Men's Casual Outfit",
        category: "Men",
        price: 1650,
        image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=600"
    },
    {
        id: 8,
        name: "Women's Fashion Look",
        category: "Women",
        price: 2450,
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600"
    }
];

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("stylehub-cart") || "[]");

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortProducts = document.getElementById("sortProducts");

function formatPrice(price) {
    return "৳" + price.toLocaleString("en-BD");
}

function displayProducts() {
    let filtered = products.filter(product => {
        const categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(
                searchInput.value.toLowerCase()
            );

        return categoryMatch && searchMatch;
    });

    if (sortProducts.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortProducts.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    productGrid.innerHTML = "";

    if (filtered.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    filtered.forEach(product => {
        productGrid.innerHTML += `
            <article class="product-card">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-info">
                    <small>${product.category}</small>
                    <h3>${product.name}</h3>
                    <div class="product-price">
                        ${formatPrice(product.price)}
                    </div>
                    <button class="add-cart" data-id="${product.id}">
                        ADD TO CART +
                    </button>
                </div>
            </article>
        `;
    });
}

function saveCart() {
    localStorage.setItem("stylehub-cart", JSON.stringify(cart));
    updateCart();
}

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping bag is empty.</p>";
        return;
    }

    cart.forEach(item => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <p>${formatPrice(item.price)} × ${item.quantity}</p>
                    <button data-remove="${item.id}">Remove</button>
                </div>
            </div>
        `;
    });
}

productGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-id]");

    if (!button) return;

    addToCart(Number(button.dataset.id));
});

document.getElementById("cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-remove]");

    if (!button) return;

    removeFromCart(Number(button.dataset.remove));
});

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        displayProducts();
    });
});

document.querySelectorAll(".category-card").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        document.querySelectorAll(".filter-btn").forEach(item => {
            item.classList.toggle(
                "active",
                item.dataset.category === selectedCategory
            );
        });

        displayProducts();
        document.getElementById("shop").scrollIntoView();
    });
});

searchInput.addEventListener("input", displayProducts);
sortProducts.addEventListener("change", displayProducts);

document.getElementById("searchToggle").addEventListener("click", () => {
    document.getElementById("searchBox").classList.toggle("show");
    searchInput.focus();
});

document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("show");
    });
});

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    alert("Checkout system will be connected with the backend later.");
});

displayProducts();
updateCart();
