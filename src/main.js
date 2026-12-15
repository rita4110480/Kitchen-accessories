import { fetchKitchenProducts } from "./products-api";
import { renderProducts, showError } from "./render-functions";

const loadBtn = document.querySelector('.load-btn');


loadBtn.addEventListener('click', () => {
    fetchKitchenProducts()
        .then((response) => renderProducts(response.data.products))
        .catch(() => showError("Could not load products. Try again later."));
});