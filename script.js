const productName = "SmartFit Pro Watch";
let price = 129;
let discount = 28;

// GST add karte hain (18%)
let priceAfterDiscount = price - (price * discount / 100);
let gst = priceAfterDiscount * 0.18;
let totalPrice = priceAfterDiscount + gst;

console.log("Product:", productName);
console.log("Discount ke baad:", "$" + priceAfterDiscount.toFixed(2));
console.log("GST (18%):", "$" + gst.toFixed(2));
console.log("Final total:", "$" + totalPrice.toFixed(2));

function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'en'
  }, 'google_translate_element');
}

function loadCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

let cart = [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productName, price, image) {
  cart = loadCart();
  const existingProduct = cart.find(item => item.name === productName);
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ name: productName, price: parseFloat(price.replace('$', '')), image: image, quantity: 1 });
  }
  saveCart();
  alert(`${productName} added to cart!`);
}

function attachSearch() {
  const searchInput = document.getElementById('searchInput');
  const products = document.querySelectorAll('.product-card');
  if (!searchInput || products.length === 0) return;

  searchInput.addEventListener('keyup', function () {
    const searchValue = searchInput.value.toLowerCase();

    products.forEach((product) => {
      const productName = product.querySelector('h3').textContent.toLowerCase();

      if (productName.includes(searchValue)) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
}

function attachLanguageSelector() {
  const languageSelect = document.getElementById('languageSelect');
  if (!languageSelect) return;

  languageSelect.addEventListener('change', function () {
    const lang = this.value;

    const interval = setInterval(() => {
      const combo = document.querySelector('.goog-te-combo');

      if (combo) {
        combo.value = lang;
        combo.dispatchEvent(new Event('change'));
        clearInterval(interval);
      }
    }, 500);
  });
}

function attachAddToCartButtons() {
  document.querySelectorAll('.add-cart-btn').forEach(btn => {
    if (btn.textContent.trim().toLowerCase() === 'add to cart') {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        const productCard = this.closest('.product-card');
        const name = productCard.querySelector('h3').textContent;
        const price = productCard.querySelector('.price').textContent;
        const image = productCard.querySelector('img').src;
        addToCart(name, price, image);
      });
    }
  });
}

function init() {
  cart = loadCart();
  attachSearch();
  attachLanguageSelector();
  attachAddToCartButtons();
  attachThemeToggle();

  if (document.querySelector('.cart-items')) {
    displayCart();
  }
}

document.addEventListener('DOMContentLoaded', init);

function displayCart() {
  const cartItems = document.querySelector('.cart-items');
  if (!cartItems) return;

  cartItems.innerHTML = ''; // Clear existing

  let total = 0;
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${item.image}" />
      <div class="cart-info">
        <h3>${item.name}</h3>
        <p class="price">$${item.price.toFixed(2)}</p>
        <div class="cart-actions">
          <button class="decrease">-</button>
          <span>${item.quantity}</span>
          <button class="increase">+</button>
          <button class="remove">Remove</button>
        </div>
      </div>
    `;
    cartItems.appendChild(cartItem);
  });

  // Update total
  const totalElement = document.querySelector('.cart-summary p');
  if (totalElement) {
    totalElement.innerHTML = `Total: <strong>$${total.toFixed(2)}</strong>`;
  }

  // Add event listeners for quantity and remove
  document.querySelectorAll('.increase').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = this.closest('.cart-item').querySelector('h3').textContent;
      const item = cart.find(i => i.name === name);
      item.quantity += 1;
      saveCart();
      displayCart();
    });
  });

  document.querySelectorAll('.decrease').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = this.closest('.cart-item').querySelector('h3').textContent;
      const item = cart.find(i => i.name === name);
      if (item.quantity > 1) {
        item.quantity -= 1;
        saveCart();
        displayCart();
      }
    });
  });

  document.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', function() {
      const name = this.closest('.cart-item').querySelector('h3').textContent;
      cart = cart.filter(i => i.name !== name);
      saveCart();
      displayCart();
    });
  });
}

// Theme Toggle Functionality
function attachThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Load saved theme or use system preference
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
  });
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('themeToggle').textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
    document.getElementById('themeToggle').textContent = '🌙';
    localStorage.setItem('theme', 'light');
  }
}