var form = document.getElementById("form-contact");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var nom = document.getElementById("nom").value;
  var prenom = document.getElementById("prenom").value;
  var email = document.getElementById("email").value;
  var objet = document.getElementById("objet").value;
  var message = document.getElementById("message").value;

  document.getElementById("erreur-nom").textContent = "";
  document.getElementById("erreur-prenom").textContent = "";
  document.getElementById("erreur-email").textContent = "";
  document.getElementById("erreur-objet").textContent = "";
  document.getElementById("erreur-message").textContent = "";
  document.getElementById("message-succes").textContent = "";

  var valide = true;

  if (nom.trim() === "") {
    document.getElementById("erreur-nom").textContent = "Le nom est obligatoire.";
    valide = false;
  }

  if (prenom.trim() === "") {
    document.getElementById("erreur-prenom").textContent = "Le prénom est obligatoire.";
    valide = false;
  }

  if (email.trim() === "") {
    document.getElementById("erreur-email").textContent = "L'email est obligatoire.";
    valide = false;
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    document.getElementById("erreur-email").textContent = "Email invalide.";
    valide = false;
  }

  if (objet === "") {
    document.getElementById("erreur-objet").textContent = "Choisissez un objet.";
    valide = false;
  }

  if (message.trim().length < 20) {
    document.getElementById("erreur-message").textContent = "Le message doit contenir au moins 20 caractères.";
    valide = false;
  }

  if (valide === true) {
    document.getElementById("message-succes").textContent = "Merci ! Votre message a bien été envoyé.";
    form.reset();
  }
});
