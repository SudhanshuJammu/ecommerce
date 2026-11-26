document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("featured-list");
    const featured = products.filter(p => p.featured);

    container.innerHTML = featured.map(p => `
        <div class="card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p class="price">₹${p.price}</p>
            <a href="product-detail.html?id=${p.id}" class="btn btn-yellow">View</a>
            <button onclick="addToCart(${p.id})" class="btn btn-orange">Add to Cart</button>
        </div>
    `).join("");
});