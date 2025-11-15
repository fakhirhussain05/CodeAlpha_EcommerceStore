function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items");

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty!</p>";
    document.getElementById("total").textContent = "";
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    total += item.price;
    return `
      <div class="product-card">
        <h3>${item.name}</h3>
        <p>$${item.price}</p>
      </div>
    `;
  }).join("");

  document.getElementById("total").textContent = "Total: $" + total;
}

function clearCart() {
  localStorage.removeItem("cart");
  loadCart();
}

function checkout() {
  alert("Order placed successfully!");
  localStorage.removeItem("cart");
  loadCart();
}

loadCart();
