const addProduct = () => {
  const product = document.getElementById('product').value;
  const quantity = parseInt(document.getElementById('quantity').value);
  
  displayProduct(product, quantity);
  addProductsInCart(product, quantity);

  document.getElementById('product').value = '';
  document.getElementById('quantity').value = '';
}

const createCart = () => {
  let cart = {}; 

  const cartJSON = localStorage.getItem('cart');

  if(cartJSON) {
    cart = JSON.parse(cartJSON);
  }

  return cart;
}

const addProductsInCart = (product, quantity) => {
  const cart = createCart();

  if(cart[product]) {
    cart[product] += quantity;
  }
  else {
  cart[product] = quantity;
  }

  const cartJSON = JSON.stringify(cart);
  localStorage.setItem('cart', cartJSON);
}

const displayProduct = (product, quantity) => {
  const li = document.createElement('li');
  li.innerText = `${product} : ${quantity}`;

  const productContainer = document.getElementById('product-container');
  productContainer.appendChild(li);
}

const displayStoredProducts = () => {
  const cart = createCart();

  for(let product in cart) {
    const quantity = cart[product];
    displayProduct(product, quantity);
  }
}
displayStoredProducts();