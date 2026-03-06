const form = document.getElementById("report-form");
const confirmation = document.getElementById("confirmation");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Empêche le rechargement de la page

  // Récupérer les valeurs
  const description = document.getElementById("description").value;
  const location = document.getElementById("location").value;

  // Simuler l’envoi (dans un vrai projet, on enverrait vers le back-end)
  console.log("Signalement envoyé :", { description, location });

  // Afficher confirmation
  confirmation.classList.remove("hidden");

  // Réinitialiser le formulaire
  form.reset();
});