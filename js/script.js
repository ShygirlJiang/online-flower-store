// Search Functionality (Initial Demo)
document.getElementById("search-btn").addEventListener("click", function() {
  const keyword = document.getElementById("search-input").value.trim();
  alert(`You searched for: "${keyword}". Filtering logic will be implemented later.`);
});

// "Add to Cart" Button (Initial Demo)
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", function() {
    const productName = this.closest(".card").querySelector(".card-title").textContent;
    alert(`"${productName}" has been added to the cart. LocalStorage integration will be implemented later.`);
  });
});
