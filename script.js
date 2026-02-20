const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Display products
function displayProducts(productList) {

    productContainer.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}">
            <div class="product-title">${product.name}</div>
            <div class="product-price">₹${product.price}</div>
            <div class="product-category">${product.category}</div>
            <button>Add to Cart</button>
        `;

        productContainer.appendChild(card);

    });
}

// Filter products
function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    const filtered = products.filter(product => {

        const matchesSearch = product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            product.category === categoryValue;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filtered);
}

// Event listeners
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Initial load
displayProducts(products);
