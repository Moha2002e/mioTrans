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
