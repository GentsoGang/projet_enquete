document.getElementById("formEnquete").addEventListener("submit", async (e) => {
  e.preventDefault();

  const suspect = document.getElementById("suspect").value;
  const crime = document.getElementById("crime").value;

  const response = await fetch("/api/enquete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ suspect, crime })
  });

  const data = await response.json();
  document.getElementById("resultat").innerText =
    data.resultat || "Erreur dans l'enquête.";
});
