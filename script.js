const timerElement = document.querySelector(".timer strong");

if (timerElement) {
    let secondsLeft = 9 * 60 * 60 + 59 * 60 + 59;

    const renderTimer = () => {
        const hours = String(Math.floor(secondsLeft / 3600)).padStart(1, "0");
        const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
        const seconds = String(secondsLeft % 60).padStart(2, "0");

        timerElement.textContent = `${hours}:${minutes}:${seconds}`;
    };

    renderTimer();

    window.setInterval(() => {
        if (secondsLeft > 0) {
            secondsLeft -= 1;
            renderTimer();
        }
    }, 1000);
}

const products = window.PRODUCTS || [];
const productGrid = document.querySelector("[data-product-grid]");

const setImage = (imageElement, imagePath, altText) => {
    if (!imageElement) {
        return;
    }

    imageElement.alt = altText;

    if (imagePath) {
        imageElement.src = imagePath;
    } else {
        imageElement.removeAttribute("src");
    }
};

if (productGrid) {
    productGrid.innerHTML = products.map((product) => {
        const originalPrice = product.originalPrice
            ? `<span class="original-price">${product.originalPrice}</span>`
            : "";
        const image = product.image
            ? `<img src="${product.image}" alt="${product.title} 상품 이미지">`
            : `<img alt="${product.title} 상품 이미지">`;

        return `
            <a class="product-card" href="detail.html?id=${product.id}">
                <div class="product-image">
                    ${image}
                </div>
                <h2>${product.title}</h2>
                <div class="product-meta">
                    ${originalPrice}
                    <span class="price">${product.price}</span>
                    <span class="rating">${product.rating}</span>
                </div>
            </a>
        `;
    }).join("");
}

const productId = new URLSearchParams(window.location.search).get("id") || products[0]?.id;
const product = products.find((item) => item.id === productId);

if (product) {
    const setText = (selector, value) => {
        const element = document.querySelector(selector);

        if (element) {
            element.textContent = value;
        }
    };

    const productImage = document.querySelector("[data-product-image]");
    const detailImage = document.querySelector("[data-detail-image]");

    document.title = `${product.title} | 띵즈에프터`;
    setText("[data-product-title]", product.title);
    setText("[data-product-rating]", product.rating);
    setText("[data-product-review]", product.review);
    setText("[data-product-price]", product.price);
    setText("[data-product-delivery]", product.delivery);
    setText("[data-product-pickup]", product.pickup);
    setText("[data-product-purpose]", product.purpose);
    setText("[data-product-size]", product.size);
    setText("[data-product-howto]", product.howto);

    setImage(productImage, product.image, `${product.title} 상품 이미지`);
    setImage(detailImage, product.detailImage, `${product.title} 상세 이미지`);
}
