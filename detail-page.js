document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("product-detail");
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));
    const product = products.find(p => p.id === id);

    if (!product) {
        container.innerHTML = "<p>Product not found.</p>";
        return;
    }

    container.innerHTML = `
        <div class="detail-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="detail-info">
                <small>${product.category}</small>
                <h1>${product.name}</h1>
                <p class="price">₹${product.price}</p>
                <p>${product.description}</p>
                <button onclick="addToCart(${product.id})" class="btn btn-orange">Add to Cart</button>
                <a href="products.html" class="btn btn-yellow">Back to Products</a>
            </div>
        </div>
    `;
});