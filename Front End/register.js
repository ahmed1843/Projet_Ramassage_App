const registerForm = document.getElementById("register-form");
const registerConfirmation = document.getElementById("register-confirmation");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const prenom = document.getElementById("prenom").value;
  const nom = document.getElementById("nom").value;
  const telephone = document.getElementById("telephone").value;

  // Simulation d'enregistrement (à connecter au back-end plus tard)
  console.log("Utilisateur enregistré :", { prenom, nom, telephone });

  registerConfirmation.classList.remove("hidden");
  registerForm.reset();

});
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const prenom = document.getElementById("prenom").value;
  const nom = document.getElementById("nom").value;
  const telephone = document.getElementById("telephone").value;

  console.log("Utilisateur enregistré :", { prenom, nom, telephone });

  registerConfirmation.classList.remove("hidden");
  registerForm.reset();

  // ✅ Redirection automatique après 2 secondes
  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
});