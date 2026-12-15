
/* AI-assisted (ChatGPT), checked by me */

// Store all products here
let products = [];

// Load products from the JSON file
async function loadProducts() {
    const status = document.getElementById("status");

    try {
        status.textContent = "Loading products...";

        const response = await fetch("data/products.json");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        products = await response.json();

        console.log(products);
        displayProducts(products);
        status.textContent = "Products loaded successfully!";

    } catch (error) {
        console.error(error);
        
        status.textContent =
            "Sorry, products could not be loaded. Please refresh.";
    }
}

// Run the function when the page loads
loadProducts();

/* AI-assisted (ChatGPT), checked by me */

// Display products on the webpage
function displayProducts(productList) {
    const productGrid = document.getElementById("product-grid");

    productGrid.innerHTML = "";
    const resultCount = document.getElementById("result-count");

    resultCount.textContent =
          `Showing ${productList.length} of ${products.length} products`;
    if (productList.length === 0) {
    resultCount.textContent = "No products match your search.";
    return;
}
    productList.forEach(product => {
        const card = document.createElement("article");

        card.innerHTML = `
            <img
                src="https://placehold.co/300x200?text=${product.id}"
                alt="${product.name}"
            >

            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price.toFixed(2)}</p>

            ${
                product.inStock
                ? '<button type="button">Add to cart</button>'
                : '<p>Out of stock</p><button type="button" disabled>Add to cart</button>'
            }
        `;
        const addButton = card.querySelector("button");

        if (product.inStock) {
            addButton.addEventListener("click", function () {
                console.log("Clicked product:", product.name);
                addToCart(product);
        });
}
        productGrid.appendChild(card);
    });
}


/* AI-assisted (ChatGPT), checked by me */

// Store the selected category
let selectedCategory = "All";

// Filter products using search and category
function applyFilters() {
    const searchText = document
        .getElementById("search-input")
        .value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Search functionality
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", applyFilters);

// Category button functionality
const filterButtons = document
    .getElementById("filter-buttons")
    .querySelectorAll("button");

filterButtons.forEach(button => {
    button.setAttribute("aria-pressed", "false");

    if (button.textContent.trim() === "All") {
        button.setAttribute("aria-pressed", "true");
    }

    button.addEventListener("click", function () {
        selectedCategory = button.textContent.trim();

        filterButtons.forEach(btn => {
            btn.setAttribute("aria-pressed", "false");
        });

        button.setAttribute("aria-pressed", "true");

        applyFilters();
    });
});
   

