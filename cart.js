function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
}

function addToCart(id) {
    const cart = getCart();
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart(cart);
    alert(product.name + " added to cart!");
}

function updateBadge() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.qty, 0);
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = count;
}

document.addEventListener("DOMContentLoaded", updateBadge);