/* PRODUCT LINKS - via URL parameter (Bonus 3) */

function getProductPage(id) {

  return "../html/itemDetail.html?id=" + id;

}

/* ELEMENTEN */

const productsGrid =
document.querySelector(".products-grid");

const cartList =
document.querySelector(".cart-list");

const wishlistList =
document.querySelector(".wishlist-list");

const cartTotal =
document.querySelector(".cart-total");

const wishlistTotal =
document.querySelector(".wishlist-total");

/* LOCAL STORAGE */

let cart =
JSON.parse(
localStorage.getItem("cart")
) || [];

let wishlist =
JSON.parse(
localStorage.getItem("wishlist")
) || [];

/* PRODUCTEN RENDEREN */

function renderProducts(products) {

  productsGrid.innerHTML = "";

  products.forEach((product) => {

    const article =
    document.createElement("article");

    article.classList.add("product-card");

    article.innerHTML = `

      <a href="${getProductPage(product.id)}"
         class="product-link">

        <img
          src="${product.image}"
          alt="${product.name}">

      </a>

      <span
        class="heart wishlist-btn"
        data-id="${product.id}">

        ♥

      </span>

      <button
        class="cart-button cart-btn"
        data-id="${product.id}">

        Toevoegen

      </button>

      <div class="product-info">

        <div>

          <h3>
            ${product.name}
          </h3>

          <p>
            ${product.shortDescription}
          </p>

        </div>

        <span>
          €${product.price.toLocaleString("nl-BE")}
        </span>

      </div>

    `;

    productsGrid.appendChild(article);

  });

  addCartEvents(products);

  addWishlistEvents(products);

}

/* CART EVENTS */

function addCartEvents(products) {

  const cartButtons =
  document.querySelectorAll(".cart-btn");

  cartButtons.forEach((button) => {

    button.addEventListener("click", (e) => {

      e.preventDefault();

      const id =
      parseInt(button.dataset.id);

      const product =
      products.find((item) =>
      item.id === id);

      const existing =
      cart.find((item) =>
      item.id === id);

      if (existing) {

        existing.quantity++;

      }

      else {

        cart.push({

          id: product.id,

          name: product.name,

          image: product.image,

          price: product.price,

          quantity: 1

        });

      }

      renderCart();

    });

  });

}

/* WISHLIST EVENTS */

function addWishlistEvents(products) {

  const wishlistButtons =
  document.querySelectorAll(".wishlist-btn");

  wishlistButtons.forEach((button) => {

    button.addEventListener("click", (e) => {

      e.preventDefault();

      const id =
      parseInt(button.dataset.id);

      const product =
      products.find((item) =>
      item.id === id);

      const exists =
      wishlist.find((item) =>
      item.id === id);

      if (!exists) {

        wishlist.push({

          id: product.id,

          name: product.name,

          image: product.image,

          price: product.price

        });

        button.classList.add(
        "active-heart"
        );

      }

      renderWishlist();

    });

  });

}

/* CART */

function renderCart() {

  cartList.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {

    total +=
    item.price * item.quantity;

    const li =
    document.createElement("li");

    li.innerHTML = `

      <span>

        ${item.name}
        (${item.quantity})

      </span>

      <div class="item-right">

        <span>

          €${(item.price * item.quantity).toLocaleString("nl-BE")}

        </span>

        <button
          class="remove-btn"
          data-id="${item.id}">

          ❌

        </button>

      </div>

    `;

    cartList.appendChild(li);

  });

  cartTotal.textContent =
  "€" + total.toLocaleString("nl-BE");

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

  addRemoveCartEvents();

}

/* REMOVE CART */

function addRemoveCartEvents() {

  const removeButtons =
  document.querySelectorAll(".remove-btn");

  removeButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const id =
      parseInt(button.dataset.id);

      cart =
      cart.filter((item) =>
      item.id !== id);

      renderCart();

    });

  });

}

/* WISHLIST */

function renderWishlist() {

  wishlistList.innerHTML = "";

  let total = 0;

  wishlist.forEach((item) => {

    total += item.price;

    const li =
    document.createElement("li");

    li.innerHTML = `

      <span>

        ${item.name}

      </span>

      <div class="item-right">

        <span>

          €${item.price.toLocaleString("nl-BE")}

        </span>

        <button
          class="remove-wishlist-btn"
          data-id="${item.id}">

          ❌

        </button>

      </div>

    `;

    wishlistList.appendChild(li);

  });

  wishlistTotal.textContent =
  "€" + total.toLocaleString("nl-BE");

  localStorage.setItem(
    "wishlist",
    JSON.stringify(wishlist)
  );

  addRemoveWishlistEvents();

}

/* REMOVE WISHLIST */

function addRemoveWishlistEvents() {

  const removeButtons =
  document.querySelectorAll(
  ".remove-wishlist-btn"
  );

  removeButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const id =
      parseInt(button.dataset.id);

      wishlist =
      wishlist.filter((item) =>
      item.id !== id);

      renderWishlist();

      const hearts =
      document.querySelectorAll(".heart");

      hearts.forEach((heart) => {

        if (
          parseInt(heart.dataset.id)
          === id
        ) {

          heart.classList.remove(
          "active-heart"
          );

        }

      });

    });

  });

}

/* START - JSON LADEN via fetch (Bonus 1 + 2) */

async function initShop() {

  if (!productsGrid) return;

  try {

    /* Bonus 2: fetch met foutafhandeling */

    const response =
    await fetch("../data/data.json");

    if (!response.ok)
      throw new Error(
        "Fout bij laden: HTTP " + response.status
      );

    /* Bonus 1: data komt uit data.json */

    const products =
    await response.json();

    renderProducts(products);

    renderCart();

    renderWishlist();

  } catch (err) {

    console.error(
      "Fout bij laden van producten:",
      err
    );

    productsGrid.innerHTML =
    "<p>Producten konden niet geladen worden. Probeer later opnieuw.</p>";

  }

}

document.addEventListener(
  "DOMContentLoaded",
  initShop
);
