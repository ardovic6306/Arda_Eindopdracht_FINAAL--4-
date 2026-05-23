/* BONUS 3 - DYNAMISCHE DETAILPAGINA VIA URL PARAMETER */

/* Haal het id op uit de URL: itemDetail.html?id=2 */

async function initItemDetail() {

  /* URL uitlezen zonder URLSearchParams */

  const url =
  window.location.href;

  const idString =
  url.split("?id=")[1];

  const id =
  parseInt(idString);

  /* Geen geldig id in de URL */

  if (!id) {

    document.querySelector("main")
    .innerHTML =
    "<p style='padding:40px'>Geen product gevonden.</p>";

    return;

  }

  /* Data laden uit JSON via fetch */

  let products = [];

  try {

    const response =
    await fetch("../data/data.json");

    if (!response.ok)
      throw new Error(
        "HTTP " + response.status
      );

    products =
    await response.json();

  } catch (err) {

    console.error(
      "Fout bij laden productdata:",
      err
    );

    document.querySelector("main")
    .innerHTML =
    "<p style='padding:40px'>Product kon niet geladen worden.</p>";

    return;

  }

  /* Zoek het juiste product op id */

  const product =
  products.find((p) =>
  p.id === id);

  if (!product) {

    document.querySelector("main")
    .innerHTML =
    "<p style='padding:40px'>Product niet gevonden.</p>";

    return;

  }

  /* PAGINATITEL */

  document.title =
  product.name + " | EliteCars";

  /* AFBEELDING */

  document.querySelector(".product-img")
  .src = product.image;

  document.querySelector(".product-img")
  .alt = product.name;

  document.querySelector(".product-figcaption")
  .textContent = product.name;

  /* INFO */

  document.querySelector(".product-title")
  .textContent = product.name;

  document.querySelector(".product-description")
  .textContent = product.description;

  document.querySelector(".product-material")
  .textContent = product.material;

  document.querySelector(".product-dimensions")
  .textContent = product.dimensions;

  document.querySelector(".product-price")
  .textContent =
  "€" + product.price.toLocaleString("nl-BE");

  /* CART */

  const cartButton =
  document.querySelector(".cart-button");

  cartButton.addEventListener("click", () => {

    let cart =
    JSON.parse(
    localStorage.getItem("cart")
    ) || [];

    const existing =
    cart.find((item) =>
    item.id === product.id);

    if (existing) {

      existing.quantity++;

    } else {

      cart.push({

        id: product.id,

        name: product.name,

        image: product.image,

        price: product.price,

        quantity: 1

      });

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );

    alert("Toegevoegd aan winkelmandje");

  });

  /* WISHLIST */

  const wishlistButton =
  document.querySelector(".wishlist-button");

  wishlistButton.addEventListener("click", () => {

    let wishlist =
    JSON.parse(
    localStorage.getItem("wishlist")
    ) || [];

    const exists =
    wishlist.find((item) =>
    item.id === product.id);

    if (!exists) {

      wishlist.push({

        id: product.id,

        name: product.name,

        image: product.image,

        price: product.price

      });

      localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
      );

      alert("Toegevoegd aan wishlist");

    } else {

      alert("Staat al in je wishlist");

    }

  });

}

document.addEventListener(
  "DOMContentLoaded",
  initItemDetail
);
