// Load cart from localStorage (or start fresh)
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// Update navbar cart count
function updateCartCount() {
  const cartElement = document.getElementById("cartCount");
  if (cartElement) {
    cartElement.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  }
}

// Add item to cart
function addToCart(fruitName,price) {
  const qtyInput = document.getElementById("quantity");
  const quantity = parseInt(qtyInput ? qtyInput.value : 1);
  const itemprice = document.getElementById("cartTotal")

  if (isNaN(quantity) || quantity <= 0) {
    alert("Please enter a valid quantity.");
    return;
  }

  // Check if fruit already in cart
  const existingItem = cart.find(item => item.name === fruitName);
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ name: fruitName, quantity: quantity, price: itemprice });
  }

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
  alert(`${quantity} ${fruitName}(s) added to cart!`);
}

// Run on every page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayCart();
});
// Display cart items on cart.html
function displayCart() {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotalElement = document.getElementById("cartTotal");

  if (!cartItemsContainer) return; // Only run on cart.html

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p class='text-muted'>Your cart is empty.</p>";
    cartTotalElement.textContent = "Total: ₹0";
    return;
  }

  let total = 0;
  let html = `<table class="table table-bordered">
                <thead>
                  <tr>
                    <th>Fruit</th>
                    <th>Quantity</th>
                  </tr>
                </thead>
                <tbody>`;

  cart.forEach(item => {
    html += `<tr>
              <td>${item.name}</td>
              <td>${item.quantity}</td>
             </tr>`;
    // Optional: Add price logic here if available
  });

  html += "</tbody></table>";

  cartItemsContainer.innerHTML = html;
  cartTotalElement.textContent = `Total Items: ${cart.reduce((sum, i) => sum + i.quantity, 0)}`;
}

// Clear cart
function clearCart() {
  cart = [];
  localStorage.removeItem("cart");
  updateCartCount();
  displayCart();
}
// Product list
const products = [
  { name: "Mango", page: "Mango.html" },
  { name: "Apple", page: "Apple.html" },
  { name: "Banana", page: "Banana.html" },
  { name: "Orange", page: "Orange.html" },
  { name: "Tomato", page: "Tomato.html" },
  { name: "Potato", page: "Potato.html" },
  { name: "Onion", page: "Onion.html" },
  { name: "Spinach", page: "Spinach.html" },
  { name: "Broccoli", page: "Broccoli.html" },
  { name: "Cabbage", page: "Cabbage.html" },
  { name: "Cucumber", page: "Cucumber.html" },
  { name: "Carrot", page: "Carrot.html" }
];

const searchInput = document.getElementById("searchInput");
const suggestionsBox = document.getElementById("suggestionsBox");

// Simple similarity score (count matching letters at start)
function similarity(a, b) {
  a = a.toLowerCase();
  b = b.toLowerCase();
  let score = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) score++;
    else break;
  }
  return score;
}

// Show autocomplete suggestions
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  suggestionsBox.innerHTML = "";

  if (query.length === 0) {
    suggestionsBox.style.display = "none";
    return;
  }

  const filtered = products.filter(p => p.name.toLowerCase().includes(query));

  if (filtered.length > 0) {
    filtered.forEach(p => {
      const li = document.createElement("li");
      li.classList.add("list-group-item", "list-group-item-action");
      li.textContent = p.name;
      li.addEventListener("click", () => {
        window.location.href = p.page;
      });
      suggestionsBox.appendChild(li);
    });
    suggestionsBox.style.display = "block";
  } else {
    // No match → Suggest "Did you mean?"
    let bestMatch = null;
    let bestScore = 0;
    products.forEach(p => {
      const score = similarity(query, p.name);
      if (score > bestScore) {
        bestScore = score;
        bestMatch = p;
      }
    });

    if (bestMatch && bestScore > 0) {
      const li = document.createElement("li");
      li.classList.add("list-group-item", "list-group-item-warning");
      li.textContent = `Did you mean: ${bestMatch.name}?`;
      li.addEventListener("click", () => {
        window.location.href = bestMatch.page;
      });
      suggestionsBox.appendChild(li);
      suggestionsBox.style.display = "block";
    } else {
      const li = document.createElement("li");
      li.classList.add("list-group-item", "list-group-item-danger");
      li.textContent = "Couldn't find any product";
      suggestionsBox.appendChild(li);
      suggestionsBox.style.display = "block";
    }
  }
});

// Hide suggestions when clicking outside
document.addEventListener("click", (e) => {
  if (!searchInput.contains(e.target)) {
    suggestionsBox.style.display = "none";
  }
});

// Handle search submit
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const query = searchInput.value.toLowerCase();
  const match = products.find(p => p.name.toLowerCase() === query);

  if (match) {
    window.location.href = match.page;
  } else {
    alert("No exact match found. Please refine your search.");
  }
});
// Select all product images
const productImages = document.querySelectorAll(".product-card img");

productImages.forEach(img => {
  // Get array of image sources from data attribute
  const images = img.dataset.images.split(",");
  let index = 0;

  // Change image every 3 seconds for this product
    setInterval(() => {
        setInterval(() => {
            // Start fade-out
            img.classList.add("fade-out");

            // After fade-out, change image and fade-in
            setTimeout(() => {
                index = (index + 1) % images.length;
                img.src = images[index];
                img.classList.remove("fade-out");
            }, 1800); // match CSS transition duration
        }, 3000);
        });
});
