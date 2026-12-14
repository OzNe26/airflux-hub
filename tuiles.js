/* Airflux Hub : tuiles ajoutées sans re-chiffrer l'accueil.
   Chargé par idle.js sur la page d'accueil du hub, une fois le contenu déchiffré.
   Chaque tuile est insérée après une tuile existante (repérée par son lien). */
(function () {
  'use strict';
  var BASE = 'https://ozne26.github.io/airflux-hub/';
  var T = [
    {
      href: BASE + 'leasecom/', after: '/tournee/',
      k: 'location leasecom loyer financement leasing crédit-bail barème coefficient mensuel trimestriel prélèvement maintenance proposition commerciale devis historique pdf',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gls1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3f7e"/><stop offset="1" stop-color="#121b38"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gls1)"/><rect x="13" y="11" width="28" height="38" rx="5" fill="#fff"/><path d="M19 21h16M19 28h16M19 35h9" stroke="#b7c0e8" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="43" r="11" fill="#f5c400"/><path d="M48 38.5a6 6 0 1 0 0 9M38.5 41.5h7M38.5 44.5h7" stroke="#1e2d5a" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
      h3: 'Location Leasecom', tag: 'Loyer · Proposition',
      p: 'Le loyer de location au barème Leasecom (mensuel ou trimestriel, maintenance comprise) et la proposition commerciale prête à imprimer pour le client.',
      chips: ['Barème', 'Historique', 'PDF']
    },
    {
      href: BASE + 'qualite-air/', after: '/froid/',
      k: 'qualité air comprimé iso 8573 8573-1 classe particules eau huile point de rosée filtre filtration charbon actif sécheur adsorption agroalimentaire pharmacie peinture',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gqa1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3cc6b0"/><stop offset="1" stop-color="#0f766e"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gqa1)"/><path d="M26 12c0 0-12 14-12 23a12 12 0 0 0 24 0c0-9-12-23-12-23z" fill="#fff"/><path d="M20 36a6 6 0 0 0 6 6" stroke="#0f766e" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="36" y="34" width="18" height="18" rx="5" fill="#1e3560"/><path d="M41 43l3 3 6-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      h3: 'Qualité d’air', tag: 'ISO 8573-1 · Traitement',
      p: 'La classe de qualité d’air qu’il faut au client selon son activité, ce qu’elle veut dire, et la chaîne de filtres et de sécheur à lui proposer.',
      chips: ['Classe 1.4.1', 'Filtration', 'Sécheur']
    },
    {
      href: BASE + 'audit/', after: '/rdv/',
      k: 'audit salle des compresseurs local compresseur visite diagnostic pré-diagnostic checklist contrôle photos rapport pdf salesforce constat rendez-vous',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gau1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b9cf6"/><stop offset="1" stop-color="#3b4bb8"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gau1)"/><rect x="14" y="13" width="30" height="38" rx="5" fill="#fff"/><rect x="22" y="9" width="14" height="8" rx="3" fill="#1e3560"/><path d="M20 26l3 3 5-5M20 38l3 3 5-5" stroke="#3b4bb8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 27h7M32 39h7" stroke="#b7c0e8" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="44" r="10" fill="#e8332a"/><path d="M41.5 44.5l3 3 6-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      h3: 'Audit salle des compresseurs', tag: 'Sur place · Photos',
      p: 'Tu fais le tour du local point par point avec photos : les pistes d’amélioration, le rapport PDF pour le client et la note Salesforce se font tout seuls.',
      chips: ['Checklist', 'Rapport PDF', 'Salesforce']
    }
  ];

  function add() {
    var done = 0;
    T.forEach(function (t) {
      if (document.querySelector('a.card[href="' + t.href + '"]')) { done++; return; }
      var ref = document.querySelector('a.card[href$="' + t.after + '"]');
      if (!ref) return;
      var c = ref.cloneNode(true);
      c.setAttribute('href', t.href);
      c.setAttribute('data-k', t.k);
      c.removeAttribute('id');
      var ico = c.querySelector('.ico'); if (ico) ico.innerHTML = t.ico;
      var h = c.querySelector('h3'); if (h) h.textContent = t.h3;
      var g = c.querySelector('.tag'); if (g) g.textContent = t.tag;
      var p = c.querySelector('p'); if (p) p.textContent = t.p;
      var ch = c.querySelector('.chips');
      if (ch) ch.innerHTML = t.chips.map(function (x) { var s = document.createElement('span'); s.className = 'chip'; s.textContent = x; return s.outerHTML; }).join('');
      ref.parentNode.insertBefore(c, ref.nextSibling);
      done++;
    });
    if (done) {
      // mise à jour des compteurs « N outils » de chaque section
      document.querySelectorAll('section').forEach(function (s) {
        var cnt = s.querySelector('.cnt'), grid = s.querySelector('.grid');
        if (cnt && grid) { var n = grid.querySelectorAll('.card').length; cnt.textContent = n + ' outil' + (n > 1 ? 's' : ''); }
      });
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }
    return done === T.length;
  }

  var tries = 0;
  (function run() {
    if (add() || ++tries > 40) return;
    setTimeout(run, 150);
  })();
})();
