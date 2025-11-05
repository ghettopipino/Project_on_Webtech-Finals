document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const orderItems = document.getElementById("order-items");
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  const form = document.getElementById("checkout-form");
  const confirmation = document.getElementById("confirmation-message");
  const shippingFee = 10;
  let subtotal = 0;

  // Show cart items or empty message
  if (cart.length === 0) {
    orderItems.innerHTML = `<div class="empty-cart-message">🛍️ Your cart is empty</div>`;
  } else {
    cart.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("order-item");
      div.innerHTML = `
        <p>${item.name} × ${item.quantity}</p>
        <span>₱${(item.price * item.quantity).toLocaleString()}</span>
      `;
      orderItems.appendChild(div);
      subtotal += item.price * item.quantity;
    });
    subtotalEl.textContent = `₱${subtotal.toLocaleString()}`;
    totalEl.textContent = `₱${(subtotal + shippingFee).toLocaleString()}`;
  }

  // Form submit
  form.addEventListener("submit", e => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Clear cart and hide checkout
    localStorage.removeItem("cart");
    form.reset();
    const checkoutGrid = document.querySelector(".checkout-grid");
    if (checkoutGrid) checkoutGrid.style.display = "none";

    // Show confirmation message
    confirmation.classList.remove("hidden");
    confirmation.scrollIntoView({ behavior: "smooth" });
  });
});
