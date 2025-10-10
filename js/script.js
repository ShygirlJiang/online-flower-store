// Define flower data (simulate database)
const flowers = [
  { id: 1, name: "Pink Rose Bouquet", price: 19.99, description: "Romantic choice for anniversaries", image: "assets/images/rose.jpg" },
  { id: 2, name: "Purple Daisy Bouquet", price: 12.99, description: "Fresh and versatile for any occasion", image: "assets/images/daisy.jpg" },
  { id: 3, name: "Sunflower Bouquet", price: 15.99, description: "Bright and cheerful gifting option", image: "assets/images/sunflower.jpg" },
  { id: 4, name: "White Lily Bouquet", price: 17.99, description: "Elegant for formal events", image: "assets/images/lily.jpg" }
];

// Render products to page
function renderProducts(products = flowers) {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  if (products.length === 0) {
    productList.innerHTML = `<div class="col-12 text-center text-muted">No matching products found.</div>`;
    return;
  }

  products.forEach(flower => {
    productList.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card">
          <img src="${flower.image}" class="card-img-top" alt="${flower.name}">
          <div class="card-body">
            <h5 class="card-title">${flower.name}</h5>
            <p class="card-text">${flower.description}</p>
            <p class="card-text font-weight-bold">$${flower.price.toFixed(2)}</p>
            <button class="add-to-cart btn btn-primary" 
                    data-id="${flower.id}" 
                    data-name="${flower.name}" 
                    data-price="${flower.price}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });

  // Re-bind "Add to Cart" events after rendering
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", addToCart);
  });
}

// Search functionality
function handleSearch() {
  const searchInput = document.getElementById("search-input");
  const keyword = searchInput.value.trim().toLowerCase();
  
  // Filter flowers by name or description
  const filteredFlowers = flowers.filter(flower => 
    flower.name.toLowerCase().includes(keyword) || 
    flower.description.toLowerCase().includes(keyword)
  );
  
  renderProducts(filteredFlowers);
}

// Add to Cart function (reused from cart logic)
function addToCart(e) {
  const flower = {
    id: parseInt(e.target.dataset.id),
    name: e.target.dataset.name,
    price: parseFloat(e.target.dataset.price),
    quantity: 1
  };

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItem = cart.find(item => item.id === flower.id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push(flower);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${flower.name} added to cart!`);
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  // Bind search button click event
  document.getElementById("search-btn").addEventListener("click", handleSearch);
  // Optional: Allow Enter key to trigger search
  document.getElementById("search-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSearch();
  });
});
