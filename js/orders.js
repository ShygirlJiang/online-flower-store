// Simulate fetching orders from localStorage or an API
document.addEventListener("DOMContentLoaded", function() {
  // In a real app, this would fetch from localStorage/API
  const mockOrders = [
    { id: "ORD-20251010", items: [] }, // Match mock data in orders.html
    { id: "ORD-20251005", items: [] }
  ];

  const orderHistoryEl = document.getElementById("order-history");
  const emptyOrdersEl = document.getElementById("empty-orders");

  // If no orders (demo: always show mock orders; adjust for real logic)
  if (mockOrders.length === 0) {
    orderHistoryEl.innerHTML = "";
    emptyOrdersEl.style.display = "block";
  }
});
