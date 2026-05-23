/* CONTACTFORMULIER VALIDATIE */

const form =
document.getElementById("contact-form");

const errorEl =
document.getElementById("form-error");

if (form) {

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    errorEl.textContent = "";

    const naam =
    document.getElementById("naam").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const onderwerp =
    document.getElementById("onderwerp").value;

    const bericht =
    document.getElementById("bericht").value.trim();

    /* Validatie */

    if (!naam) {

      errorEl.textContent =
      "Vul je naam in.";

      return;

    }

    const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

      errorEl.textContent =
      "Vul een geldig e-mailadres in.";

      return;

    }

    if (!onderwerp) {

      errorEl.textContent =
      "Kies een optie.";

      return;

    }

    if (!bericht) {

      errorEl.textContent =
      "Schrijf een bericht.";

      return;

    }

    /* Succes */

    form.innerHTML =
    "<p class='form-succes'>✓ Bedankt! Je bericht is verstuurd.</p>";

  });

}
