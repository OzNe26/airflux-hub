/* Airflux Hub : tuiles ajoutées sans re-chiffrer l'accueil.
   Chargé par idle.js sur la page d'accueil du hub, une fois le contenu déchiffré.
   Chaque tuile est insérée après une tuile existante (repérée par son lien). */
(function () {
  'use strict';
  var BASE = 'https://ozne26.github.io/airflux-hub/';
  var T = [
    {
      href: BASE + 'dimensionnement/', after: '/reservoirs/',
      k: 'dimensionnement cuve réservoir volume tuyauterie diamètre dn perte de charge réseau groupe froid sécheur puissance frigorifique eau glacée qualité d’air iso 8573 classe filtration point de rosée',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gdm1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a5fa8"/><stop offset="1" stop-color="#1e3560"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gdm1)"/><path d="M14 46L46 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M14 46l4-1-3-3zM46 14l-4 1 3 3z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M22 50h22M50 22v22" stroke="#9fb3db" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="46" r="8" fill="#e8332a"/><path d="M42.5 46h7M46 42.5v7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
      h3: 'Dimensionnement', tag: 'Cuve · Tuyauterie · Froid · Air',
      p: 'Les 4 calculs de dimensionnement réunis en onglets : cuve, diamètre de tuyauterie, groupe froid et qualité d’air ISO 8573-1.',
      chips: ['Cuve', 'Tuyauterie', 'Groupe froid', 'Qualité d’air']
    },
    {
      href: BASE + 'leasecom/', after: '/economies/',
      k: 'location leasecom loyer financement leasing crédit-bail barème coefficient mensuel trimestriel prélèvement maintenance proposition commerciale devis historique pdf',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gls1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3f7e"/><stop offset="1" stop-color="#121b38"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gls1)"/><rect x="13" y="11" width="28" height="38" rx="5" fill="#fff"/><path d="M19 21h16M19 28h16M19 35h9" stroke="#b7c0e8" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="43" r="11" fill="#f5c400"/><path d="M48 38.5a6 6 0 1 0 0 9M38.5 41.5h7M38.5 44.5h7" stroke="#1e2d5a" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>',
      h3: 'Location Leasecom', tag: 'Loyer · Proposition',
      p: 'Le loyer de location au barème Leasecom (mensuel ou trimestriel, maintenance comprise) et la proposition commerciale prête à imprimer pour le client.',
      chips: ['Barème', 'Historique', 'PDF']
    },
    {
      href: BASE + 'audit/', after: '/rdv/',
      k: 'audit salle des compresseurs local compresseur visite diagnostic pré-diagnostic checklist contrôle photos rapport pdf salesforce constat rendez-vous',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gau1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b9cf6"/><stop offset="1" stop-color="#3b4bb8"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gau1)"/><rect x="14" y="13" width="30" height="38" rx="5" fill="#fff"/><rect x="22" y="9" width="14" height="8" rx="3" fill="#1e3560"/><path d="M20 26l3 3 5-5M20 38l3 3 5-5" stroke="#3b4bb8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 27h7M32 39h7" stroke="#b7c0e8" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="44" r="10" fill="#e8332a"/><path d="M41.5 44.5l3 3 6-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      h3: 'Audit salle des compresseurs', tag: 'Sur place · Photos',
      p: 'Tu fais le tour du local point par point avec photos : les pistes d’amélioration, le rapport PDF pour le client et la note Salesforce se font tout seuls.',
      chips: ['Checklist', 'Rapport PDF', 'Salesforce']
    },
    {
      href: BASE + 'suivi/', after: '/rdv/',
      k: 'suivi prospection objectifs appels rdv rendez-vous devis clients bilan statistiques tableau de bord avance retard relances rappels 2027',
      ico: '<svg viewBox="0 0 64 64"><defs><linearGradient id="gsu1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a5fa8"/><stop offset="1" stop-color="#1e3560"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#gsu1)"/><rect x="14" y="36" width="8" height="14" rx="2.5" fill="#9fb3db"/><rect x="28" y="27" width="8" height="23" rx="2.5" fill="#fff"/><rect x="42" y="18" width="8" height="32" rx="2.5" fill="#fff"/><path d="M12 24h40" stroke="#e8332a" stroke-width="3.5" stroke-linecap="round"/></svg>',
      h3: 'Suivi prospection', tag: 'Appels · Objectifs',
      p: 'Note chaque appel en quelques secondes, suis tes objectifs de la semaine et du mois, et sors ton bilan.',
      chips: ['Objectifs', 'Rappels', 'Bilan']
    }
  ];

  /* Studio 3D : la tuile de l'accueil chiffré est marquée « indisponible », on la rend active ici. */
  var STUDIO = {
    href: BASE + 'studio/',
    k: 'studio 3d installation centrale air comprimé compresseur cuve sécheur azote eau glacée vide catalogue plan rendu isométrique métré chiffrage dxf autocad fiche client',
    tag: 'Centrales en 3D',
    p: 'Construire une centrale en 3D de A à Z : catalogue d’équipements, tuyauterie, métré, chiffrage, calculs et fiche client.',
    chips: ['Catalogue', 'Métré', 'Fiche client']
  };
  function studio() {
    if (document.querySelector('a.card[href="' + STUDIO.href + '"]')) return true;
    var off = Array.prototype.find.call(document.querySelectorAll('.card.off'), function (c) {
      var h = c.querySelector('h3'); return h && h.textContent.trim() === 'Studio 3D';
    });
    if (!off) return false;
    var a = document.createElement('a');
    a.className = 'card';
    a.href = STUDIO.href;
    a.setAttribute('data-k', STUDIO.k);
    a.innerHTML = off.innerHTML;
    a.querySelector('.tag').textContent = STUDIO.tag;
    a.querySelector('p').textContent = STUDIO.p;
    a.querySelector('.chips').innerHTML = STUDIO.chips.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('');
    var o = a.querySelector('.open');
    o.className = 'open';
    o.innerHTML = 'Ouvrir <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    off.parentNode.replaceChild(a, off);
    return true;
  }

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

  /* Section « Finance & économie » : créée sur le modèle d'une section existante,
     elle regroupe Location Leasecom et le Simulateur d'économies d'énergie. */
  var FIN = {
    id: 'sec-finance',
    titre: 'Finance & économie',
    desc: 'Location, financement, économies d’énergie et coût des fuites à chiffrer pour le client.',
    cartes: [BASE + 'leasecom/', '/economies/', '/calculateur-fuites'],
    ico: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5a4.5 4.5 0 1 0 0 7M7 10.8h6M7 13.4h6"/></svg>'
  };
  function carte(h) { return document.querySelector(h.indexOf('http') === 0 ? 'a.card[href="' + h + '"]' : 'a.card[href*="' + h + '"]'); }
  function feuilles(root, grid) {
    var out = [];
    root.querySelectorAll('*').forEach(function (e) {
      if (grid.contains(e) || e === grid || e.closest('svg') || e.tagName === 'svg' || e.tagName === 'BUTTON' || e.closest('button')) return;
      if (e.children.length && !Array.prototype.every.call(e.children, function (c) { return c.tagName === 'svg' || c.tagName === 'SVG' || c.tagName === 'BR'; })) return;
      if ((e.textContent || '').trim()) out.push(e);
    });
    return out;
  }
  function texte(e, t) {
    var n = Array.prototype.find.call(e.childNodes, function (x) { return x.nodeType === 3 && x.nodeValue.trim(); });
    if (n) n.nodeValue = t; else e.appendChild(document.createTextNode(t));
  }
  function section() {
    if (document.getElementById(FIN.id)) return true;
    var leas = carte(FIN.cartes[0]), eco = carte(FIN.cartes[1]);
    if (!leas || !eco) return false;
    var modele = leas.closest('section'), apres = eco.closest('section');
    if (!modele || !apres) return false;
    var s = modele.cloneNode(true);
    s.querySelectorAll('[id]').forEach(function (e) { e.removeAttribute('id'); });
    s.id = FIN.id;
    s.setAttribute('data-sec', s.getAttribute('data-sec') || '');
    s.dataset.id = FIN.titre; // sinon la copie garde le nom de la section modèle
    var grid = s.querySelector('.grid');
    if (!grid) return false;
    grid.innerHTML = '';
    grid.removeAttribute('style');
    // flèches de carrousel éventuelles : inutiles avec 2 outils
    s.querySelectorAll('button').forEach(function (b) { if (!grid.contains(b)) b.style.display = 'none'; });
    s.querySelectorAll('.dots').forEach(function (d) { if (!grid.contains(d)) d.style.display = 'none'; });
    // titre, description et icône de la section
    var f = feuilles(s, grid).filter(function (e) { return !e.classList.contains('cnt'); });
    var h = s.querySelector('h1,h2,h3,h4');
    if (h && grid.contains(h)) h = null;
    var tit = h || f[0];
    if (tit) texte(tit, FIN.titre);
    var d = f.filter(function (e) { return e !== tit && !tit.contains(e) && !e.contains(tit); })[0];
    if (d) texte(d, FIN.desc);
    var svg = Array.prototype.find.call(s.querySelectorAll('svg'), function (x) { return !grid.contains(x) && !x.closest('button'); });
    if (svg) svg.outerHTML = FIN.ico;
    grid.appendChild(leas);
    grid.appendChild(eco);
    var fui = carte(FIN.cartes[2]); if (fui) grid.appendChild(fui);
    apres.parentNode.insertBefore(s, apres); // juste au-dessus de Technique
    return true;
  }
  // Sections sans en-tête (3 outils ou moins, ex. Documents) : on ajoute le compteur « x outils »
  function entetes() {
    document.querySelectorAll('section').forEach(function (s) {
      if (s.querySelector('.cnt')) return;
      var h = s.firstElementChild;
      if (!h || h.tagName !== 'H2' || !s.querySelector('.grid')) return;
      var sh = document.createElement('div'); sh.className = 'sh';
      var arr = document.createElement('div'); arr.className = 'arr';
      var cnt = document.createElement('span'); cnt.className = 'cnt';
      arr.appendChild(cnt);
      s.insertBefore(sh, h); sh.appendChild(h); sh.appendChild(arr);
    });
  }
  function compteurs() {
    entetes();
    document.querySelectorAll('section').forEach(function (s) {
      var cnt = s.querySelector('.cnt'), grid = s.querySelector('.grid');
      if (cnt && grid) { var n = grid.querySelectorAll('.card').length; cnt.textContent = n + ' outil' + (n > 1 ? 's' : ''); }
    });
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }

  // Relève l'icône de chaque tuile pour l'afficher ensuite dans l'onglet de l'outil (voir ui.js)
  function icones() {
    var m = {};
    document.querySelectorAll('a.card').forEach(function (a) {
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      if (u.origin !== location.origin) return;
      var k = u.pathname.replace(/index\.html$/, '');
      if (k === location.pathname) return;
      var i = a.querySelector('.ico'); if (!i) return;
      var svg = i.querySelector('svg'), img = i.querySelector('img'), src = '';
      if (svg) {
        var c = svg.cloneNode(true);
        c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        c.setAttribute('width', '64'); c.setAttribute('height', '64');
        src = 'data:image/svg+xml,' + encodeURIComponent(c.outerHTML);
      } else if (img && img.src) src = img.src;
      if (src) m[k] = src;
    });
    try { localStorage.setItem('airflux_icones_v1', JSON.stringify(m)); } catch (e) {}
  }

  /* Cloche des nouveautés (accueil) : liste lue dans nouveautes.json, pastille = nombre de nouveautés non lues */
  var CLE_VU = 'airflux_nouveautes_vu';
  function cloche() {
    if (document.getElementById('bell')) return true;
    var gear = document.getElementById('gear');
    if (!gear) return false;
    var b = document.createElement('button');
    b.id = 'bell'; b.type = 'button'; b.className = gear.className; b.title = 'Nouveautés';
    b.setAttribute('aria-label', 'Nouveautés');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span class="bdot" hidden></span>';
    gear.parentNode.insertBefore(b, gear);
    var st = document.createElement('style');
    st.textContent =
      '#bell{position:relative}' +
      '#bell .bdot{position:absolute;top:-5px;right:-5px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#e8332a;color:#fff;font:800 10.5px/18px Montserrat,sans-serif;text-align:center;box-shadow:0 0 0 2px #1e3560}' +
      '#bell .bdot.lu{min-width:10px;width:10px;height:10px;padding:0;top:-2px;right:-2px;border-radius:50%}' +
      '#bell.ring svg{animation:bellRing 1s ease 1}' +
      '@keyframes bellRing{0%,100%{transform:rotate(0)}15%{transform:rotate(14deg)}30%{transform:rotate(-12deg)}45%{transform:rotate(8deg)}60%{transform:rotate(-5deg)}75%{transform:rotate(2deg)}}' +
      '#bellPanel{position:fixed;z-index:3000;width:360px;max-width:calc(100vw - 24px);max-height:min(70vh,560px);display:flex;flex-direction:column;background:#fff;color:#14213a;border-radius:16px;box-shadow:0 18px 50px rgba(18,27,56,.28);overflow:hidden;font-family:Montserrat,system-ui,sans-serif;opacity:0;transform:translateY(-6px);transition:opacity .18s,transform .18s}' +
      '#bellPanel.on{opacity:1;transform:none}' +
      '#bellPanel.dk{background:#17213a;color:#e8edf6}' +
      '#bellPanel .bh{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid rgba(127,140,170,.22)}' +
      '#bellPanel .bh b{font-size:15px;font-weight:800}' +
      '#bellPanel .bh button{border:0;background:transparent;color:inherit;opacity:.6;font:700 12px Montserrat,sans-serif;cursor:pointer}' +
      '#bellPanel .bl{overflow:auto;padding:6px 0}' +
      '#bellPanel .bi{display:block;padding:11px 16px;text-decoration:none;color:inherit;position:relative}' +
      '#bellPanel a.bi:hover{background:rgba(127,140,170,.1)}' +
      '#bellPanel .bi.new::before{content:"";position:absolute;left:6px;top:17px;width:6px;height:6px;border-radius:50%;background:#e8332a}' +
      '#bellPanel .bd{font-size:11px;font-weight:700;letter-spacing:.04em;opacity:.55}' +
      '#bellPanel .bt{font-size:14px;font-weight:800;margin:2px 0 3px}' +
      '#bellPanel .bx{font-size:12.5px;line-height:1.45;opacity:.75}' +
      '#bellPanel .bo{display:inline-block;margin-top:5px;font-size:12px;font-weight:700;color:#e8332a}' +
      '#bellPanel .bv{padding:22px 16px;text-align:center;font-size:13px;opacity:.6}';
    document.head.appendChild(st);

    var items = [], panel = null;
    function vu() { try { return localStorage.getItem(CLE_VU) || ''; } catch (e) { return ''; } }
    function badge() {
      var v = vu(), n = items.filter(function (it) { return it.id > v; }).length, d = b.querySelector('.bdot');
      // point rouge toujours visible : avec le nombre s'il reste des nouveautés non lues, seul sinon
      d.hidden = !items.length; d.textContent = n ? (n > 9 ? '9+' : n) : ''; d.classList.toggle('lu', !n);
      if (n) { b.classList.add('ring'); setTimeout(function () { b.classList.remove('ring'); }, 1100); }
    }
    function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function fermer() {
      if (!panel) return;
      var p = panel; panel = null; p.classList.remove('on');
      setTimeout(function () { p.remove(); }, 180);
      document.removeEventListener('mousedown', dehors, true);
      document.removeEventListener('keydown', echap);
    }
    function dehors(e) { if (panel && !panel.contains(e.target) && !b.contains(e.target)) fermer(); }
    function echap(e) { if (e.key === 'Escape') fermer(); }
    function ouvrir() {
      var v = vu();
      panel = document.createElement('div'); panel.id = 'bellPanel';
      var bg = getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [255, 255, 255];
      if ((+bg[0] + +bg[1] + +bg[2]) / 3 < 90) panel.classList.add('dk');
      panel.innerHTML = '<div class="bh"><b>Nouveautés</b><button type="button">Fermer</button></div><div class="bl">' +
        (items.length ? items.map(function (it) {
          var tag = it.lien ? 'a' : 'div', href = it.lien ? ' href="' + esc(new URL(it.lien, BASE).href) + '"' : '';
          return '<' + tag + ' class="bi' + (it.id > v ? ' new' : '') + '"' + href + '><div class="bd">' + esc(it.date) + '</div><div class="bt">' + esc(it.titre) + '</div><div class="bx">' + esc(it.texte) + '</div>' + (it.lien ? '<span class="bo">Ouvrir →</span>' : '') + '</' + tag + '>';
        }).join('') : '<div class="bv">Aucune nouveauté pour le moment.</div>') + '</div>';
      document.body.appendChild(panel);
      var r = b.getBoundingClientRect(), w = panel.offsetWidth;
      panel.style.top = (r.bottom + 10) + 'px';
      panel.style.left = Math.max(12, Math.min(r.right - w, innerWidth - w - 12)) + 'px';
      requestAnimationFrame(function () { if (panel) panel.classList.add('on'); });
      panel.querySelector('.bh button').addEventListener('click', fermer);
      document.addEventListener('mousedown', dehors, true);
      document.addEventListener('keydown', echap);
      if (items[0]) { try { localStorage.setItem(CLE_VU, items[0].id); } catch (e) {} }
      badge();
    }
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (panel) fermer(); else ouvrir(); });
    addEventListener('resize', fermer);
    fetch(BASE + 'nouveautes.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
      items = (d && d.items || []).slice().sort(function (x, y) { return x.id < y.id ? 1 : -1; });
      badge();
    }).catch(function () {});
    return true;
  }

  /* Les 4 outils réunis dans « Dimensionnement » : leurs tuiles sont retirées de l'accueil */
  var DANS_DIM = ['/reservoirs/', '/tuyauterie/', '/froid/', '/qualite-air/'];
  function regroupe() {
    if (!document.querySelector('a.card[href="' + BASE + 'dimensionnement/"]')) return false;
    DANS_DIM.forEach(function (h) {
      document.querySelectorAll('a.card').forEach(function (a) {
        var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
        if (u.pathname.slice(-h.length) === h) a.remove();
      });
    });
    return true;
  }

  /* Outils retirés de l'accueil (leurs adresses renvoient ailleurs) ; à appeler après add(), qui se repère sur la tuile /rdv/ */
  var RETIRES = ['/relances/', '/rdv/'];
  function retire() {
    document.querySelectorAll('a.card').forEach(function (a) {
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      if (RETIRES.some(function (h) { return u.pathname.slice(-h.length) === h; })) a.remove();
    });
  }

  /* Paramètres > Affichage : le panneau d'origine ne connaît que les sections de l'accueil chiffré.
     On reprend ici la liste pour y inclure toutes les sections présentes (dont celles ajoutées par ce fichier).
     Mêmes réglages enregistrés : airflux_hub_layout_v1 = { order, hide, dark }. */
  var CLE_LAY = 'airflux_hub_layout_v1';
  function layLire() {
    var l = null; try { l = JSON.parse(localStorage.getItem(CLE_LAY)); } catch (e) {}
    l = l || {};
    return { order: Array.isArray(l.order) ? l.order : [], hide: Array.isArray(l.hide) ? l.hide : [], dark: !!l.dark };
  }
  function layEcrire(l) { try { localStorage.setItem(CLE_LAY, JSON.stringify(l)); } catch (e) {} }
  function secs() { return Array.prototype.slice.call(document.querySelectorAll('main [data-sec]')); }
  function secId(s) {
    if (!s.dataset.id) { var h = s.querySelector('h2'); s.dataset.id = h ? h.textContent.trim() : s.id; }
    return s.dataset.id;
  }
  // ordre enregistré ; une section encore inconnue se place juste avant celle qui la suit dans la page
  function layOrdre(l) {
    var ids = secs().map(secId);
    var o = l.order.filter(function (x, i) { return ids.indexOf(x) >= 0 && l.order.indexOf(x) === i; });
    for (var i = ids.length - 1; i >= 0; i--) {
      if (o.indexOf(ids[i]) >= 0) continue;
      var k = i + 1 < ids.length ? o.indexOf(ids[i + 1]) : -1;
      if (k < 0) o.push(ids[i]); else o.splice(k, 0, ids[i]);
    }
    return o;
  }
  function layAppliquer(l) {
    var par = {}, o = layOrdre(l), fin = document.getElementById('empty');
    secs().forEach(function (s) { par[secId(s)] = s; });
    o.forEach(function (id) {
      var s = par[id], p = s.parentNode;
      s.hidden = l.hide.indexOf(id) >= 0;
      p.insertBefore(s, fin && fin.parentNode === p ? fin : null);
    });
    document.body.classList.toggle('dark', l.dark);
    (window.__hubCars || []).forEach(function (f) { try { f(); } catch (e) {} });
    try { window.dispatchEvent(new Event('resize')); } catch (e) {}
  }
  function reglages() {
    var L = document.getElementById('afL'), dark = document.getElementById('afDark'),
      rst = document.getElementById('afRst'), tab = document.querySelector('.stt [data-t="af"]');
    if (!L || !dark || !rst || !tab) return false;
    if (L.dataset.toutes) return true;
    L.dataset.toutes = '1';
    function maj(l) { layEcrire(l); layAppliquer(l); dessiner(); }
    function bouton(txt, titre, off, clic) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ib'; b.textContent = txt; b.title = titre;
      b.setAttribute('aria-label', titre); b.disabled = off; b.onclick = clic;
      return b;
    }
    function dessiner() {
      var l = layLire(), o = layOrdre(l);
      dark.checked = l.dark;
      L.innerHTML = '';
      o.forEach(function (id, i) {
        var cache = l.hide.indexOf(id) >= 0;
        var d = document.createElement('div'); d.className = 'so' + (cache ? ' dim' : '');
        var c = document.createElement('input'); c.type = 'checkbox'; c.className = 'tg'; c.checked = !cache;
        c.title = 'Afficher'; c.setAttribute('aria-label', 'Afficher ' + id);
        c.onchange = function () {
          var n = layLire(); n.hide = n.hide.filter(function (x) { return x !== id; });
          if (!c.checked) n.hide.push(id);
          maj(n);
        };
        var t = document.createElement('span'); t.textContent = id;
        function bouge(v) { return function () { var n = layLire(), q = layOrdre(n); q[i] = q[i + v]; q[i + v] = id; n.order = q; maj(n); }; }
        d.appendChild(c); d.appendChild(t);
        d.appendChild(bouton('\u2191', 'Monter', !i, bouge(-1)));
        d.appendChild(bouton('\u2193', 'Descendre', i === o.length - 1, bouge(1)));
        L.appendChild(d);
      });
    }
    dark.onchange = function () { var l = layLire(); l.dark = dark.checked; maj(l); };
    var origine = rst.onclick;
    rst.onclick = function (e) {
      var d = layLire().dark;
      if (origine) origine.call(rst, e); // remet l'ordre des sections de l'accueil chiffré
      var f = document.getElementById(FIN.id), dim = carte(BASE + 'dimensionnement/'), tec = dim && dim.closest('[data-sec]');
      if (f && tec && tec !== f) tec.parentNode.insertBefore(f, tec); // Finance juste au-dessus de Technique
      maj({ order: [], hide: [], dark: d });
    };
    tab.addEventListener('click', dessiner); // après le dessin d'origine
    layAppliquer(layLire());
    dessiner();
    return true;
  }

  var tries = 0;
  (function run() {
    studio();
    var ok = add();
    var dim = regroupe();
    retire();
    var sec = section();
    if (sec) compteurs();
    var reg = sec && reglages();
    icones();
    var bell = cloche();
    if ((ok && sec && bell && dim && reg) || ++tries > 40) return;
    setTimeout(run, 150);
  })();
})();
