if (typeof Swiper !== 'undefined') {
  new Swiper('.mySwiper', {
    loop: true,
    navigation: {
      nextEl: '#next',
      prevEl: '#prev',
    },
  });
}

const cartIcons = document.querySelectorAll('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');
const cardList = document.querySelector('.card-list');
const cartList = document.querySelector('.cart-list');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const checkoutBtn = document.querySelector('.checkout-btn');
const newsletterForm = document.querySelector('.input-container');
const emailInput = document.querySelector('#email');


cartIcons.forEach((cartIcon) => {
  cartIcon.addEventListener('click', (event) => {
    event.preventDefault();
    cartTab?.classList.add('cart-tab-active');
  });
});

closeBtn?.addEventListener('click', (event) => {
  event.preventDefault();
  cartTab?.classList.remove('cart-tab-active');
});

hamburger?.addEventListener('click', () => {
  const isOpen = mobileMenu?.classList.toggle('mobile-menu-active');
  hamburger.setAttribute('aria-expanded', String(Boolean(isOpen)));
  hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

mobileMenu?.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('mobile-menu-active');
    hamburger?.setAttribute('aria-expanded', 'false');
  });
});

checkoutBtn?.addEventListener('click', (event) => {
  event.preventDefault();
  if (cartProduct.length === 0) {
    alert('Your cart is empty.');
    return;
  }
  alert(`Checkout ready! Your total is ${document.querySelector('.cart-total')?.textContent ?? '₹0.00'}.`);
});

newsletterForm?.addEventListener('submit', (event) => {
  event.preventDefault();
});

document.querySelector('.input-container .btn')?.addEventListener('click', (event) => {
  event.preventDefault();
  if (!emailInput?.checkValidity()) {
    emailInput?.reportValidity();
    return;
  }
  alert(`Thanks! Updates will be sent to ${emailInput.value}.`);
  emailInput.value = '';
});

let productList = [];
let cartProduct = [];

const showCards = () => {
  productList.forEach((product) => {
    const orderCard = document.createElement('div');
    orderCard.classList.add('order-card');

    orderCard.innerHTML = `
      <div class="card-image" >
         <img src="${product.image}" alt="${product.name}" style="border-radius: 40px; width: 90%; height: auto;">
      </div>
      <h4>${product.name}</h4>
      <h4 class="price">${product.price}</h4>
      <a href="#" class="btn card-btn">Add to Cart</a>
    `;

    cardList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector('.card-btn');
    cardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert(`${product.name} has been added to the cart!`);
      addToCart(product);
    });
  });
};

const addToCart = (product) => {
  const existingProduct = cartProduct.find((item) => item.id === product.id);
  if (existingProduct) {
    alert(`You have already added ${product.name} to the cart!`);
    return;
  }

  const cartEntry = { ...product, quantity: 1 };
  cartProduct.push(cartEntry);
  const price = Number(String(product.price).replace(/[^\d.]/g, ''));

  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML = `
    <div class="item-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">${product.price}</h4>
    </div>
    <div class="flex">
        <a href="#" class="quantity-btn minus">
          <i class="fa-solid fa-minus"></i>
        </a>
        <h4 class="quantity-value">${cartEntry.quantity}</h4>
        <a href="#" class="quantity-btn plus">
          <i class="fa-solid fa-plus"></i>
      </a>
    </div>
  `;
  cartList.appendChild(cartItem);

  const plusBtn = cartItem.querySelector('.plus');
  const minusBtn = cartItem.querySelector('.minus');
  const quantityValue = cartItem.querySelector('.quantity-value');
  const itemTotal = cartItem.querySelector('.item-total');
  const updateCart = () => {
    quantityValue.textContent = cartEntry.quantity;
    itemTotal.textContent = `₹${(price * cartEntry.quantity).toFixed(2)}`;

    const total = cartProduct.reduce(
      (sum, item) =>
        sum + Number(String(item.price).replace(/[^\d.]/g, '')) * item.quantity,
      0
    );
    document.querySelector('.cart-total').textContent = `₹${total.toFixed(2)}`;
    document.querySelectorAll('.cart-value').forEach((value) => {
      value.textContent = cartProduct.reduce((sum, item) => sum + item.quantity, 0);
    });
  };

  plusBtn.addEventListener('click', (event) => {
    event.preventDefault();
    cartEntry.quantity++;
    updateCart();
  });

  minusBtn.addEventListener('click', (event) => {
    event.preventDefault();
    if (cartEntry.quantity === 1) {
      cartProduct = cartProduct.filter((item) => item.id !== cartEntry.id);
      cartItem.remove();
    } else {
      cartItem.classList.add('slide-out');
      cartEntry.quantity--;
    }
    updateCart();
  });

  updateCart();
};

const initApp = () => {
  if (!cardList) {
    return;
  }

  fetch('products.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load products: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) {
        throw new Error('Product data must be an array');
      }
      productList = data;
      showCards();
    })
    .catch((error) => {
      console.error(error);
      cardList.innerHTML = '<p class="para">Menu items could not be loaded. Please refresh the page.</p>';
    });
};
initApp();