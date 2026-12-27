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

for (const bloc of document.querySelectorAll('h2, article, #etapes li, .trajet, .carte, details, form, address')) {
  bloc.classList.add('cache');
  // Les cartes d'une même rangée arrivent l'une après l'autre
  const rang = Array.from(bloc.parentElement.children).indexOf(bloc);
  bloc.style.transitionDelay = (bloc.matches('article, li, details') ? rang * 0.12 : 0) + 's';
  bloc.addEventListener('transitionend', function () {
    bloc.style.transitionDelay = '0s';
  }, { once: true });
  observateur.observe(bloc);
}


// Barre de progression et bouton pour remonter
const barre = document.getElementById('progression');
const haut = document.querySelector('.haut');

function suivreDefilement() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  barre.style.transform = 'scaleX(' + (total > 0 ? window.scrollY / total : 0) + ')';
  haut.classList.toggle('montre', window.scrollY > 700);
}

window.addEventListener('scroll', suivreDefilement, { passive: true });
suivreDefilement();


// Les chiffres comptent jusqu'à leur valeur
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const attente = document.documentElement.classList.contains('vu') ? 0 : 2600;

  for (const chiffre of document.querySelectorAll('[data-compteur]')) {
    const fin = Number(chiffre.dataset.compteur);
    const depart = fin > 1000 ? fin - 60 : 0;
    chiffre.textContent = depart;

    setTimeout(function () {
      const debut = performance.now();

      requestAnimationFrame(function avancer(temps) {
        const part = Math.max(0, Math.min(1, (temps - debut) / 1600));
        chiffre.textContent = Math.round(depart + (fin - depart) * part);
        if (part < 1) {
          requestAnimationFrame(avancer);
        }
      });
    }, attente);
  }
}
