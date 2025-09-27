// Récupérer le nom depuis l'URL
const params = new URLSearchParams(window.location.search);
const nomStagiaire = params.get("nom");



// Traitement du formulaire
document.getElementById("encadrement-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const fiche = {
    stagiaire: nomStagiaire,
    encadrant: document.getElementById("encadrant").value,
    remarques: document.getElementById("remarques").value,
    note: document.getElementById("note").value
  };

  const fiches = JSON.parse(localStorage.getItem("fichesEncadrement")) || [];
  fiches.push(fiche);
  localStorage.setItem("fichesEncadrement", JSON.stringify(fiches));

  document.getElementById("message").textContent = "✅ Fiche enregistrée avec succès.";
  this.reset();
  t.getElementById("stagiaire-info").textContent = `Stagiaire concerné : ${nomStagiaire}`;

});
