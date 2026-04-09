// Shopping cart logic
let cart = [];

const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalSpan = document.getElementById('cartTotalPrice');
const cartCountBadge = document.getElementById('cartCountBadge');
const clearCartBtn = document.getElementById('clearCartBtn');
const toastMsg = document.getElementById('toastMsg');

function showToast(message) {
  toastMsg.textContent = message;
  toastMsg.classList.add('show');
  setTimeout(() => toastMsg.classList.remove('show'), 2000);
}

function saveCart() {
  localStorage.setItem('natureCart', JSON.stringify(cart));
  renderCart();
}

function loadCart() {
  const saved = localStorage.getItem('natureCart');
  if (saved) cart = JSON.parse(saved);
  renderCart();
}

function addToCart(productId, name, price) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: productId, name, price: parseFloat(price), quantity: 1 });
  }
  saveCart();
  showToast(`✓ ${name} added`);
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function updateQuantity(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) removeItem(id);
    else saveCart();
  }
}

function renderCart() {
  if (!cartItemsList) return;
  if (cart.length === 0) {
    cartItemsList.innerHTML = '<div class="empty-cart-msg">✨ Your cart is empty. Add nature\'s gifts ✨</div>';
    cartTotalSpan.innerText = '$0.00';
    cartCountBadge.innerText = '0';
    return;
  }
  let total = 0;
  let itemCount = 0;
  cartItemsList.innerHTML = '';
  cart.forEach(item => {
    total += item.price * item.quantity;
    itemCount += item.quantity;
    const cartItemDiv = document.createElement('div');
    cartItemDiv.className = 'cart-item';
    cartItemDiv.innerHTML = `
      <div class="cart-item-info"><h4>${item.name}</h4><div class="cart-item-price">$${item.price.toFixed(2)}</div></div>
      <div class="cart-item-actions">
        <button class="remove-item-btn" data-id="${item.id}">Remove</button>
      </div>
    `;
    cartItemsList.appendChild(cartItemDiv);
  });
  cartTotalSpan.innerText = `$${total.toFixed(2)}`;
  cartCountBadge.innerText = itemCount;
  document.querySelectorAll('.remove-item-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-id');
      removeItem(id);
    });
  });
}

document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = btn.closest('.product-card');
    const id = card.getAttribute('data-id');
    const name = card.getAttribute('data-name');
    const price = card.getAttribute('data-price');
    addToCart(id, name, price);
  });
});

function openCart() { cartSidebar.classList.add('open'); cartOverlay.classList.add('active'); }
function closeCart() { cartSidebar.classList.remove('open'); cartOverlay.classList.remove('active'); }
cartToggleBtn?.addEventListener('click', openCart);
closeCartBtn?.addEventListener('click', closeCart);
cartOverlay?.addEventListener('click', closeCart);
clearCartBtn?.addEventListener('click', () => { cart = []; saveCart(); showToast('Cart cleared'); });
document.getElementById('checkoutMockBtn')?.addEventListener('click', () => { alert('Thank you for your order! 🌿 (demo)'); closeCart(); });
loadCart();