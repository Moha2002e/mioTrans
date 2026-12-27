const bouton = document.getElementById('langue');
const textes = document.querySelectorAll('[data-es]');

// Garder le texte français pour pouvoir y revenir
for (const element of textes) {
  element.dataset.fr = element.textContent;
}

function changerLangue(langue) {
  for (const element of textes) {
    element.textContent = element.dataset[langue];
  }

  document.documentElement.lang = langue;
  bouton.textContent = langue === 'fr' ? 'Español' : 'Français';
  bouton.lang = langue === 'fr' ? 'es' : 'fr';
  localStorage.setItem('langue', langue);
}

bouton.addEventListener('click', function () {
  changerLangue(document.documentElement.lang === 'fr' ? 'es' : 'fr');
});

changerLangue(localStorage.getItem('langue') === 'es' ? 'es' : 'fr');


// Formulaire de devis : ouvre WhatsApp ou la messagerie avec le texte prérempli
document.getElementById('devis').addEventListener('submit', function (event) {
  event.preventDefault();

  const champs = this.querySelectorAll('label');
  const texte = Array.from(champs).map(function (label) {
    return label.querySelector('span').textContent + ' : ' + label.querySelector('input, textarea').value.trim();
  }).join('\n');

  if (event.submitter && event.submitter.value === 'whatsapp') {
    window.open('https://wa.me/212600513605?text=' + encodeURIComponent(texte), '_blank', 'noopener');
  } else {
    window.location.href = 'mailto:mitiotrans113@gmail.com?subject=' + encodeURIComponent('Demande de devis')
      + '&body=' + encodeURIComponent(texte);
  }
});


// Animation d'entrée : un clic la passe, et elle ne se rejoue pas dans le même onglet
const intro = document.getElementById('intro');
intro.addEventListener('click', function () {
  intro.remove();
});
sessionStorage.setItem('intro', 'vue');


// Les blocs apparaissent quand on arrive dessus
const observateur = new IntersectionObserver(function (entrees) {
  for (const entree of entrees) {
    if (entree.isIntersecting) {
      entree.target.classList.add('visible');
      entree.target.classList.remove('cache');
      observateur.unobserve(entree.target);
    }
  }
});

for (const bloc of document.querySelectorAll('h2, article, #etapes li, .trajet, .fiche, form, address')) {
  bloc.classList.add('cache');
  observateur.observe(bloc);
}
