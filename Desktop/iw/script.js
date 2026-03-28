let cart = [];
let total = 0;

function addToCart(productName, productPrice) {
  cart.push({
    name: productName,
    price: productPrice
  });

  total += productPrice;
  updateCart();

  showNotification(productName + " added to cart");
}

function removeFromCart(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<li>Your cart is empty.</li>";
    totalPrice.textContent = "Total: $0";
    return;
  }

  for (let i = 0; i < cart.length; i++) {
    const li = document.createElement("li");
    li.innerHTML = `
      ${cart[i].name} - $${cart[i].price}
      <button onclick="removeFromCart(${i})">Remove</button>
    `;
    cartItems.appendChild(li);
  }

  totalPrice.textContent = `Total: $${total}`;
}

document.addEventListener("DOMContentLoaded", function () {
  updateCart();

  const checkoutForm = document.getElementById("checkout-form");

  checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    alert("Order placed successfully!");
    cart = [];
    total = 0;
    updateCart();
    checkoutForm.reset();
  });
});
function showNotification(message) {
  const notification = document.getElementById("notification");

  notification.textContent = message;
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 2000);
}