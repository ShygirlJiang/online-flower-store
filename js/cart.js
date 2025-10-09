// Function to render cart items from LocalStorage
function renderCartItems() {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = `<p class="text-muted">Your cart is empty. <a href="../index.html">Browse flowers</a> to add items.</p>`;
    cartTotalEl.textContent = "$0.00";
    checkoutBtn.disabled = true;
    return;
  }

  // Render each cart item
  let cartHTML = `<table class="table table-striped">
    <thead>
      <tr>
        <th>Product</th>
        <th>Price</th>
        <th>Quantity</th>
        <th>Subtotal</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>`;

  let total = 0;

  cartItems.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    cartHTML += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>
          <input type="number" class="quantity-input form-control" min="1" value="${item.quantity}" 
                 data-index="${index}">
        </td>
        <td>$${subtotal.toFixed(2)}</td>
        <td>
          <button class="btn btn-danger delete-item" data-index="${index}">Remove</button>
        </td>
      </tr>
    `;
  });

  cartHTML += `</tbody></table>`;
  cartItemsContainer.innerHTML = cartHTML;
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
  checkoutBtn.disabled = false;

  // Add event listeners for quantity change and delete
  document.querySelectorAll(".quantity-input").forEach(input => {
    input.addEventListener("change", handleQuantityChange);
  });

  document.querySelectorAll(".delete-item").forEach(btn => {
    btn.addEventListener("click", handleDeleteItem);
  });
}

// Handle quantity change
function handleQuantityChange(e) {
  const index = parseInt(e.target.dataset.index);
  const newQuantity = parseInt(e.target.value);
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (newQuantity >= 1 && index >= 0 && index < cart.length) {
    cart[index].quantity = newQuantity;
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCartItems();
  }
}

// Handle delete item
function handleDeleteItem(e) {
  const index = parseInt(e.target.dataset.index);
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (index >= 0 && index < cart.length) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCartItems();
  }
}

// Initialize cart on page load
document.addEventListener("DOMContentLoaded", renderCartItems);

// Checkout button event
document.getElementById("checkout-btn")?.addEventListener("click", function() {
  alert("Checkout functionality will be implemented later!");
  // Later: Redirect to order confirmation page
});
