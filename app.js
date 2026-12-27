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


// Formulaire de devis
const devis = document.getElementById('devis');
const retour = document.getElementById('retour');

const reponses = {
  fr: {
    envoi: 'Envoi en cours…',
    ok: 'Merci, votre demande est envoyée.',
    erreur: "L'envoi a échoué. Écrivez-nous à mitiotrans113@gmail.com ou par WhatsApp."
  },
  es: {
    envoi: 'Enviando…',
    ok: 'Gracias, su solicitud se ha enviado.',
    erreur: 'El envío ha fallado. Escríbanos a mitiotrans113@gmail.com o por WhatsApp.'
  }
};

devis.addEventListener('submit', async function (event) {
  event.preventDefault();

  const texte = Array.from(devis.querySelectorAll('label')).map(function (label) {
    return label.querySelector('span').textContent + ' : ' + label.querySelector('input, textarea').value.trim();
  }).join('\n');

  if (event.submitter && event.submitter.value === 'whatsapp') {
    window.open('https://wa.me/212600513605?text=' + encodeURIComponent(texte), '_blank', 'noopener');
    return;
  }

  const messages = reponses[document.documentElement.lang];
  const donnees = Object.fromEntries(new FormData(devis));
  donnees._subject = 'Demande de devis - ' + donnees.nom;
  donnees._template = 'table';

  // Ne pas envoyer deux fois pendant l'attente
  const boutonEnvoyer = devis.querySelector('button[value="email"]');
  boutonEnvoyer.disabled = true;
  retour.textContent = messages.envoi;

  try {
    // FormSubmit transmet le formulaire à notre adresse e-mail
    const reponse = await fetch('https://formsubmit.co/ajax/mitiotrans113@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(donnees)
    });
    const resultat = await reponse.json();

    if (!reponse.ok || String(resultat.success) !== 'true') {
      throw new Error(resultat.message);
    }

    devis.reset();
    retour.textContent = messages.ok;
  } catch (erreur) {
    retour.textContent = messages.erreur;
  }

  boutonEnvoyer.disabled = false;
});


// Animation d'entrée : un clic la passe, et elle ne se rejoue pas dans le même onglet
const intro = document.getElementById('intro');
const video = document.querySelector('.hero-video');

intro.addEventListener('click', function () {
  intro.remove();
  video.currentTime = 0;
});

// La vidéo repart du début quand l'écran d'entrée se lève
intro.addEventListener('animationend', function (event) {
  if (event.animationName === 'lever') {
    video.currentTime = 0;
  }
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
