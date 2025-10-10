// Define flower data (simulate database)
const flowers = [
  { id: 1, name: "Pink Rose Bouquet", price: 19.99, description: "A romantic choice for confessions or anniversaries.", image: "online-flower-store/rose.png" },
  { id: 2, name: "Purple Daisy Bouquet", price: 12.99, description: "Fresh and versatile for any occasion.", image: "online-flower-store/daisy.png" },
  { id: 3, name: "Sunflower Bouquet", price: 15.99, description: "Bright and cheerful, perfect for gifting.", image: "online-flower-store/sunflower.png" },
  { id: 4, name: "Lily Bouquet", price: 17.99, description: "Elegant and fragrant, ideal for formal events.", image: "online-flower-store/lily.png" }
];


// Function to render products
function renderProducts(productsToRender = flowers) {
  const productListEl = document.getElementById("product-list");

  if (productsToRender.length === 0) {
    productListEl.innerHTML = `<div class="col-12 text-center text-muted">No matching products found. Try another keyword.</div>`;
    return;
  }

  let productsHTML = "";
  productsToRender.forEach(flower => {
    productsHTML += `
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
                    data-price="${flower.price}" 
                    data-image="${flower.image}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });

  productListEl.innerHTML = productsHTML;

  // Add "Add to Cart" event listeners
  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", addToCart);
  });
}


// Search Function (Core)
function handleSearch() {
  const keyword = document.getElementById("search-input").value.trim().toLowerCase();
  const filteredFlowers = flowers.filter(flower => 
    flower.name.toLowerCase().includes(keyword) ||  // Match product name
    flower.description.toLowerCase().includes(keyword)  // Match description
  );
  renderProducts(filteredFlowers);  // Render filtered products
}


// Add to Cart function
function addToCart(e) {
  const flowerData = {
    id: parseInt(e.target.dataset.id),
    name: e.target.dataset.name,
    price: parseFloat(e.target.dataset.price),
    image: e.target.dataset.image,
    quantity: 1
  };

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItemIndex = cart.findIndex(item => item.id === flowerData.id);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += 1;
  } else {
    cart.push(flowerData);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${flowerData.name} added to cart!`);
}


// Initialize products on page load & bind search events
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();    
  // Bind search button click event
  document.getElementById("search-btn").addEventListener("click", handleSearch);
  // Allow Enter key to trigger search
  document.getElementById("search-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleSearch();
  });
});
