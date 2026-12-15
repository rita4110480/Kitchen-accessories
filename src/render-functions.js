const productList = document.querySelector('.product-list');

export const renderProducts = (products) => {
  const markup = products
    .map(products => `<li>${products.title}: ${products.price} USD</li>`)
    .join('');

    productList.insertAdjacentHTML('beforeend', markup);
};

const errorText = document.querySelector('.error');

export const showError = (message) => {
    errorText.textContent = message;
};


//Distructurisation
    // .map(({title, price}) => `<li>${title}: ${price} USD</li>`)
    // .join('');