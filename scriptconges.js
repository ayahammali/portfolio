document.getElementById("conge-form").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const conge = {
      nom: document.getElementById("nom").value,
      departement: document.getElementById("departement").value,
      dateDebut: document.getElementById("dateDebut").value,
      dateFin: document.getElementById("dateFin").value,
      type: document.getElementById("type").value
    };
  
    let conges = JSON.parse(localStorage.getItem("congesEmployes")) || [];
    conges.push(conge);
    localStorage.setItem("congesEmployes", JSON.stringify(conges));
  
    document.getElementById("message").textContent = "✅ Congé enregistré avec succès.";
    document.getElementById("conge-form").reset();
  });