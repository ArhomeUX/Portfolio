/* Menu sur téléphone.
   Sans ce fichier, le menu reste simplement toujours visible. */

const entete = document.querySelector(".entete");
const boutonMenu = document.querySelector(".entete__bouton");

if (entete && boutonMenu) {
  const changerMenu = (ouvert) => {
    entete.classList.toggle("entete--ouvert", ouvert);
    boutonMenu.setAttribute("aria-expanded", String(ouvert));
  };

  // Le script fonctionne : on affiche le bouton et on replie le menu.
  entete.classList.add("entete--repliable");
  boutonMenu.hidden = false;

  boutonMenu.addEventListener("click", () => {
    changerMenu(boutonMenu.getAttribute("aria-expanded") !== "true");
  });

  // La touche Échap referme le menu et ramène sur le bouton.
  entete.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && entete.classList.contains("entete--ouvert")) {
      changerMenu(false);
      boutonMenu.focus();
    }
  });
}
