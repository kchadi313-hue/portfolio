var form = document.getElementById("form-contact");

function erreur(id, texte) {
  document.getElementById("erreur-" + id).textContent = texte;
  document.getElementById(id).classList.add("invalide");
}

function lancerConfettis() {
  var couleurs = ["#ff3b3b", "#ffb000", "#3bff6a", "#3bc3ff", "#c43bff", "#ff5fb0"];
  for (var i = 0; i < 90; i++) {
    var c = document.createElement("span");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = couleurs[Math.floor(Math.random() * couleurs.length)];
    c.style.animationDuration = 2 + Math.random() * 2 + "s";
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(function (el) { el.remove(); }, 4500, c);
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var nom = document.getElementById("nom").value.trim();
  var prenom = document.getElementById("prenom").value.trim();
  var email = document.getElementById("email").value.trim();
  var objet = document.getElementById("objet").value;
  var message = document.getElementById("message").value.trim();

  // on efface les anciens messages
  var ids = ["nom", "prenom", "email", "objet", "message"];
  for (var i = 0; i < ids.length; i++) {
    document.getElementById("erreur-" + ids[i]).textContent = "";
    document.getElementById(ids[i]).classList.remove("invalide");
  }
  document.getElementById("message-succes").textContent = "";

  var valide = true;

  // NOM : ne doit pas être vide
  if (nom === "") {
    erreur("nom", "Le nom est obligatoire : la case est vide.");
    valide = false;
  }

  // PRÉNOM : ne doit pas être vide
  if (prenom === "") {
    erreur("prenom", "Le prénom est obligatoire : la case est vide.");
    valide = false;
  }

  // EMAIL : pas vide + doit contenir @ + un point après le @
  if (email === "") {
    erreur("email", "L'email est obligatoire : la case est vide.");
    valide = false;
  } else if (email.indexOf("@") === -1) {
    erreur("email", "L'email doit contenir le symbole @.");
    valide = false;
  } else if (email.indexOf(".", email.indexOf("@")) === -1) {
    erreur("email", "L'email doit contenir un point après le @ (ex : nom@gmail.com).");
    valide = false;
  } else if (email.indexOf(" ") !== -1) {
    erreur("email", "L'email ne doit pas contenir d'espace.");
    valide = false;
  }

  // OBJET : il faut choisir une option
  if (objet === "") {
    erreur("objet", "Veuillez choisir un objet.");
    valide = false;
  }

  // MESSAGE : pas vide + au moins 20 caractères
  if (message === "") {
    erreur("message", "Le message est obligatoire : la case est vide.");
    valide = false;
  } else if (message.length < 20) {
    erreur("message", "Le message doit contenir au moins 20 caractères (" + message.length + "/20).");
    valide = false;
  }

  // TOUT EST BON
  if (valide === true) {
    document.getElementById("message-succes").textContent = "🎉 Félicitations ! Votre message a bien été envoyé.";
    lancerConfettis();
    form.reset();
  }
});