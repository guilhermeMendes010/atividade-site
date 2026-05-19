const filterButtons = document.querySelectorAll('.nav-item');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    productCards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.style.display = show ? 'block' : 'none';
    });
  });
});

const openCartBtn = document.getElementById('openCart');
const closeCartBtn = document.getElementById('closeCart');
const cartPanel = document.getElementById('cartPanel');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const buyButtons = document.querySelectorAll('.buy-btn');

const cart = [];

openCartBtn.addEventListener('click', () => cartPanel.classList.add('open'));
closeCartBtn.addEventListener('click', () => cartPanel.classList.remove('open'));

buyButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    cart.push({ name: card.dataset.name, price: Number(card.dataset.price) });
    renderCart();
  });
});

function renderCart() {
  cartItemsEl.innerHTML = '';
  if (!cart.length) {
    cartItemsEl.innerHTML = '<li class="cart-item">Carrinho vazio.</li>';
  } else {
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'cart-item';
      li.innerHTML = `<span>${item.name} - R$ ${item.price}</span><button class="remove-item" data-index="${index}">X</button>`;
      cartItemsEl.appendChild(li);
    });
  }

  document.querySelectorAll('.remove-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      cart.splice(Number(btn.dataset.index), 1);
      renderCart();
    });
  });

  const total = cart.reduce((sum, i) => sum + i.price, 0);
  cartCountEl.textContent = cart.length;
  cartTotalEl.textContent = `R$ ${total}`;
}

renderCart();
