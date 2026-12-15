
/* AI-assisted (ChatGPT), checked by me */

// Store cart products
const cart = [];

// Add a product to the cart
function addToCart(product) {
    console.log("Cart function called:", product.name);

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }
    console.log("Current cart:", cart);

    renderCart();
}

// Calculate total price
function getCartTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].qty;
    }

    return total;
}

// Update cart display
function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);

    document.getElementById("cart-count").textContent = count;

    document.getElementById("cart-total").textContent =
        "₹" + getCartTotal().toFixed(2);
}
