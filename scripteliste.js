document.getElementById('stagiaire-form').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const nom = document.getElementById('nom').value.trim();
    const telephone = document.getElementById('telephone').value.trim();
    const email = document.getElementById('email').value.trim();
    const ecole = document.getElementById('ecole').value.trim();
    const specialite = document.getElementById('specialite').value.trim();
    const dateDebut = document.getElementById('dateDebut').value;
    const dateFin = document.getElementById('dateFin').value;
    const typeStage = document.getElementById('typeStage').value;
    const embauche = document.getElementById('embauche').value;
  
    const stagiaire = {
      nom: nom,
      telephone: telephone,
      email: email,
      ecole: ecole,
      specialite: specialite,
      dateDebut: dateDebut,
      dateFin: dateFin,
      typeStage: typeStage,
      embauche: embauche
    };
    const typeContent = s.typeStage === "PFE"
    ? <a href="encadrement.html?nom=${encodeURIComponent(s.nom)}">PFE</a>
    : s.typeStage;
  
    let liste = JSON.parse(localStorage.getItem('stagiaires')) || [];
    liste.push(stagiaire);
    localStorage.setItem('stagiaires', JSON.stringify(liste));
  
    document.getElementById('stagiaire-form').reset();
    document.getElementById('message').textContent = "✅ Stagiaire enregistré avec succès !";
  
    // Redirection automatique si le type de stage est PFE
    if (typeStage === "PFE") {
      window.location.href = `encadrement.html?nom=${encodeURIComponent(nom)}`;
    }
    
  });
  