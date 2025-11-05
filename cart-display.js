document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cart-items");
  const emptyMsg = document.getElementById("empty-cart-message");
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("total");
  const shippingCost = 10;
  const checkoutBtn = document.getElementById("checkout-btn");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const updateCartDisplay = () => {
    if (cart.length === 0) {
      cartContainer.innerHTML = "";
      cartContainer.appendChild(emptyMsg);
      emptyMsg.style.display = "flex";
      subtotalEl.textContent = "₱0.00";
      totalEl.textContent = "₱0.00";
      return;
    }

    emptyMsg.style.display = "none";
    cartContainer.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);
      const itemTotal = price * quantity;
      subtotal += itemTotal;

      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="item-details">
          <h3>${item.name}</h3>
          <p>₱${price.toLocaleString()}</p>
          <div class="quantity-control">
            <button class="decrease" data-id="${item.id}">-</button>
            <span>${quantity}</span>
            <button class="increase" data-id="${item.id}">+</button>
          </div>
        </div>
        <div class="item-price">₱${itemTotal.toLocaleString()}</div>
        <button class="remove-btn" data-id="${item.id}">Remove</button>
      `;
      cartContainer.appendChild(div);
    });

    subtotalEl.textContent = `₱${subtotal.toLocaleString()}`;
    totalEl.textContent = `₱${(subtotal + shippingCost).toLocaleString()}`;

    addCartEventListeners();
  };

  const addCartEventListeners = () => {
    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.onclick = e => {
        const id = e.target.dataset.id;
        cart = cart.filter(i => i.id !== id);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartDisplay();
      };
    });

    document.querySelectorAll(".increase").forEach(btn => {
      btn.onclick = e => {
        const item = cart.find(i => i.id === e.target.dataset.id);
        if (item) item.quantity++;
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartDisplay();
      };
    });

    document.querySelectorAll(".decrease").forEach(btn => {
      btn.onclick = e => {
        const item = cart.find(i => i.id === e.target.dataset.id);
        if (item && item.quantity > 1) item.quantity--;
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartDisplay();
      };
    });
  };

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("🛒 Your cart is empty!");
      return;
    }
    // ✅ Keep cart items and go to Checkout page
    window.location.href = "Checkout.html";
  });

  updateCartDisplay();
});
