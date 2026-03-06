const form = document.getElementById("preferences-form");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").checked;
  const sms = document.getElementById("sms").checked;
  const push = document.getElementById("push").checked;

  // Simuler sauvegarde des préférences
  console.log("Préférences sauvegardées :", { email, sms, push });

  confirmation.classList.remove("hidden");

  // Masquer le message après 3 secondes
  setTimeout(() => {
    confirmation.classList.add("hidden");
  }, 3000);
});