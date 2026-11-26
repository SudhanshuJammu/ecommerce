document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("products-list");
    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("category");

    function renderProducts() {
        const keyword = searchInput.value.toLowerCase();
        const category = categorySelect.value;

        const filtered = products.filter(p => {
            const matchName = p.name.toLowerCase().includes(keyword);
            const matchCat = category === "All" || p.category === category;
            return matchName && matchCat;
        });

        container.innerHTML = filtered.map(p => `
            <div class="card">
                <img src="${p.image}" alt="${p.name}">
                <small>${p.category}</small>
                <h3>${p.name}</h3>
                <p class="price">₹${p.price}</p>
                <a href="product-detail.html?id=${p.id}" class="btn btn-yellow">View</a>
                <button onclick="addToCart(${p.id})" class="btn btn-orange">Add to Cart</button>
            </div>
        `).join("");
    }

    searchInput.addEventListener("input", renderProducts);
    categorySelect.addEventListener("change", renderProducts);
    renderProducts();
});