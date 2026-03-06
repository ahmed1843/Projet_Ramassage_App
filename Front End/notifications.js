const notifications = [
  "Ramassage prévu demain à 7h",
  "Prochain passage : Mercredi à 8h30",
  "Ramassage aujourd’hui à 6h45",
  "Modification d’horaire : Vendredi à 7h15"
];

const listContainer = document.getElementById("notifications-list");

notifications.forEach((message) => {
  const div = document.createElement("div");
  div.className = "notification";
  div.textContent = message;
  listContainer.appendChild(div);
});