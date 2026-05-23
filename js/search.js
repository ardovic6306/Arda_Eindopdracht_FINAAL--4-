/* ZOEKFUNCTIE - werkt op elke pagina */

async function initSearch() {

  const input =
  document.querySelector(
    ".search-box input"
  );

  if (!input) return;

  /* Producten laden via fetch */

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
      "Zoekfunctie: data laden mislukt:",
      err
    );

    return;

  }

  /* Resultatenlijst aanmaken */

  const resultBox =
  document.createElement("ul");

  resultBox.classList.add("search-results");

  resultBox.style.cssText = `
    position: absolute;
    background: white;
    border: 1px solid #ccc;
    border-radius: 8px;
    list-style: none;
    padding: 8px 0;
    margin: 0;
    z-index: 1000;
    width: 220px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    display: none;
  `;

  /* Zoekbalk krijgt position relative */

  const searchBox =
  document.querySelector(".search-box");

  searchBox.style.position = "relative";

  searchBox.appendChild(resultBox);

  /* Zoeken bij typen */

  input.addEventListener("input", () => {

    const query =
    input.value.trim().toLowerCase();

    resultBox.innerHTML = "";

    if (!query) {

      resultBox.style.display = "none";

      return;

    }

    const matches =
    products.filter((p) =>
      p.name.toLowerCase()
      .includes(query) ||
      p.shortDescription.toLowerCase()
      .includes(query)
    );

    if (matches.length === 0) {

      resultBox.style.display = "none";

      return;

    }

    matches.forEach((product) => {

      const li =
      document.createElement("li");

      li.style.cssText = `
        padding: 10px 16px;
        cursor: pointer;
        font-size: 14px;
        color: black;
      `;

      li.textContent = product.name;

      li.addEventListener(
        "mouseenter",
        () => li.style.background = "#f5f0e8"
      );

      li.addEventListener(
        "mouseleave",
        () => li.style.background = ""
      );

      li.addEventListener("click", () => {

        window.location.href =
        "../html/itemDetail.html?id=" + product.id;

      });

      resultBox.appendChild(li);

    });

    resultBox.style.display = "block";

  });

  /* Sluit resultaten bij klik buiten */

  document.addEventListener("click", (e) => {

    if (e.target !== input) {

      resultBox.style.display = "none";

    }

  });

}

document.addEventListener(
  "DOMContentLoaded",
  initSearch
);
