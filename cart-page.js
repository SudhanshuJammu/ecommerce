function renderCart() {
    const list = document.getElementById("cart-items");
    const totalEl = document.getElementById("cart-total");
    const cart = getCart();

    if (cart.length === 0) {
        list.innerHTML = "<p>Your cart is empty.</p>";
        totalEl.innerHTML = "";
        return;
    }

    list.innerHTML = cart.map(item => `
        <div class="cart-row">
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} x ${item.qty}</p>
            </div>
            <div>
                <button onclick="changeQty(${item.id}, -1)">-</button>
                <span> ${item.qty} </span>
                <button onclick="changeQty(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})" style="margin-left:10px; color:red;">Remove</button>
            </div>
        </div>
    `).join("");

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    totalEl.innerHTML = `
        <h3>Total: ₹${total}</h3>
        <button onclick="placeOrder()" class="btn btn-orange">Checkout</button>
    `;
}

function changeQty(id, delta) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeItem(id);
        return;
    }
    saveCart(cart);
    renderCart();
}

function removeItem(id) {
    const cart = getCart().filter(i => i.id !== id);
    saveCart(cart);
    renderCart();
}

function placeOrder() {
    alert("Order placed successfully!");
    localStorage.removeItem("cart");
    updateBadge();
    renderCart();
}

document.addEventListener("DOMContentLoaded", renderCart);