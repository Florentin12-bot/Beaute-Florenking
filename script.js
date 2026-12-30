// Lire les rendez-vous déjà enregistrés
let client = JSON.parse(localStorage.getItem("rdv")) || [];
function sauvegarder() {
  localStorage.setItem("rdv", JSON.stringify(client));
}
// PAGE FORMULAIRE
const form = document.getElementById("formClient");
if (form) {
  const select = document.getElementById("services");
  select.addEventListener("change", function () {
    let total = 0;
    for (let option of select.selectedOptions) {
      total += Number(option.dataset.prix);
    }
    document.getElementById("Total").textContent = total + " FCFA";
  });
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let rdv = { prix: document.getElementById("Total").textContent,
      Nom: document.getElementById("Nom").value,
      Prenom: document.getElementById("Prenom").value,
      Numero: document.getElementById("Numero").value,
      services: Array.from(select.selectedOptions)
        .map(o => o.value).join(", "),
      date: document.getElementById("date").value,
      heure: document.getElementById("heure").value
    };
    if (Object.values(rdv).includes("")) {
      alert("Veuillez remplir tous les champs.");
      return;
    }
    client.push(rdv);
    sauvegarder();
    window.location.href = "liste-rendez-vous.html";
  });
}

// PAGE LISTE
function afficherClient() {
  const liste = document.getElementById("listeClient");
  if (!liste) return;
  liste.innerHTML = "";
  let lignes = "";
  client.forEach(function (c, index) {
    lignes += `
      <div class="client">
      <tr>
          <td>${index + 1}</td>
        <td>${c.Nom}</td>
        <td>${c.Prenom}</td>
        <td>${c.Numero}</td>
        <td>${c.services}</td>
        <td>${c.date}</td>
        <td>${c.heure}</td>
         <td>${c.prix || "-"}</td>
        <td>
        <button onclick="modifierClient(${index})">Modifier</button>
        <button onclick="supprimerClient(${index})">Supprimer</button>
        </td>
        </tr>
      </div>`;
  });
  liste.innerHTML=`
  <table>
  <tr>
  <th> N°</th>
  <th> Nom</th>
  <th> Prenom</th>
  <th> Numero</th>
  <th> services</th>
  <th>date</th>
  <th> heure</th>
<th> Prix</th>
<th> Option</th>
</tr>
${lignes}
</table>`;
}
function modifierClient(index) {
  for (let champ in client[index]) {
    let valeur = prompt("Nouveau " + champ + " :", client[index][champ]);
    if (valeur !== null && valeur.trim() !== "") {
      client[index][champ] = valeur;
    }
  }
  sauvegarder();
  afficherClient();
}
function supprimerClient(index) {
  if (confirm("Voulez-vous supprimer ce rendez-vous ?")) {
    client.splice(index, 1);
    sauvegarder();
   
  }
}
 afficherClient();






