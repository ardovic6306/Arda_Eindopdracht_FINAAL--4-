/* HOMEPAGE - BESTSELLERS UIT JSON */

async function initHomepage() {

  const preview =
  document.querySelector(".product-preview");

  if (!preview) return;

  try {

    /* Bonus 1 + 2: data uit data.json via fetch met foutafhandeling */

    const response =
    await fetch("../data/data.json");

    if (!response.ok)
      throw new Error("HTTP " + response.status);

    const products =
    await response.json();

    /* Eerste 3 producten als bestsellers */

    const bestsellers =
    products.slice(0, 3);

    preview.innerHTML = "";

    bestsellers.forEach((product, index) => {

      const link =
      document.createElement("a");

      /* Bonus 3: link naar itemDetail.html?id=X */

      link.href =
      "../html/itemDetail.html?id=" + product.id;

      link.classList.add("preview-card-link");
      link.classList.add("preview-card");

      if (index === 0)
        link.classList.add("large-card");

      link.innerHTML = `

        <img src="${product.image}"
             alt="${product.name}">

        <div class="card-info">

          <div>

            <h3>${product.name}</h3>

            <p>${product.shortDescription}</p>

          </div>

          <span>€${product.price.toLocaleString("nl-BE")}</span>

        </div>

      `;

      preview.appendChild(link);

    });

  } catch (err) {

    console.error(
      "Fout bij laden bestsellers:",
      err
    );

  }

}

document.addEventListener(
  "DOMContentLoaded",
  initHomepage
);
