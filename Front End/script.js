// Simuler l'heure de ramassage
const pickupTimeElement = document.getElementById("pickup-time");

// Exemple de données dynamiques
const pickupSchedule = [
  { day: "Lundi", time: "7h00" },
  { day: "Mercredi", time: "8h30" },
  { day: "Vendredi", time: "6h45" }
];

// Choisir le prochain jour (exemple simplifié)
const nextPickup = pickupSchedule[0];
pickupTimeElement.textContent = `${nextPickup.day} à ${nextPickup.time}`;