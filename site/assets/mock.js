/* Injecte les mockups dans <div data-mock="nom"></div>. Toutes les données sont fictives (exemples). */
(function () {
  const bar = (u) => `<div class="mk-bar"><i></i><i></i><i></i>${u ? `<span class="mk-url">${u}</span>` : ''}</div>`;
  const side = (name, items, on) => `<div class="mk-side"><div class="lg">${name}</div>${items.map((t, i) => `<span class="${i === on ? 'on' : ''}">${t}</span>`).join('')}</div>`;
  const chart = (pts, id) => {
    const d = pts.map((y, i) => `${i ? 'L' : 'M'}${(i * 300 / (pts.length - 1)).toFixed(0)} ${100 - y}`).join(' ');
    const lx = 300, ly = 100 - pts[pts.length - 1];
    return `<svg class="mk-chart" viewBox="-4 0 312 108" role="img" aria-label="Courbe d'exemple"><line class="gd" x1="0" y1="25" x2="300" y2="25"/><line class="gd" x1="0" y1="60" x2="300" y2="60"/><line class="gd" x1="0" y1="100" x2="300" y2="100"/><path class="ar" d="${d} L300 100 L0 100Z"/><path class="ln" d="${d}"/><circle class="dt" cx="${lx}" cy="${ly}" r="4.5"/></svg>`;
  };
  const M = {
    dash: () => `${bar('app.client.fr/pilotage')}<div class="mk-body"><div class="mk-row mk-sp"><span class="mk-h">Acquisition — 90 jours</span><span class="mk-pill acc">Exemple</span></div>
      <div class="mk-kpis" style="margin-top:.8em"><div class="mk-kpi"><span class="mk-sm mk-mut">Demandes</span><b>412</b><em>+38 %</em></div><div class="mk-kpi"><span class="mk-sm mk-mut">Coût par demande</span><b>18 €</b><em>−24 %</em></div><div class="mk-kpi"><span class="mk-sm mk-mut">Visites qui contactent</span><b>4,6 %</b><em>+1,2 pt</em></div></div>
      ${chart([18, 22, 20, 31, 36, 34, 48, 55, 61, 72, 78])}</div>`,
    kpi2: () => `<div class="mk-body"><div class="mk-row mk-sp"><span class="mk-sm mk-mut">Demandes entrantes / semaine</span><span class="mk-pill ok">+62 %</span></div><b style="font-size:2.2em;letter-spacing:-.03em">137</b>
      <div class="mk-bars" style="margin-top:.5em;height:3.2em">${[30, 38, 35, 46, 52, 60, 58, 74, 82, 100].map((h, i) => `<span class="${i > 6 ? 'on' : ''}" style="height:${h}%"></span>`).join('')}</div>
      <div class="mk-row mk-sp" style="margin-top:1em"><span class="mk-sm mk-mut">Visites du site · 30 jours</span><span class="mk-pill ok">+21 %</span></div><b style="font-size:1.5em;letter-spacing:-.02em">3 280</b>
      ${chart([22, 30, 26, 38, 44, 41, 55, 60, 58, 72, 80])}
      <div style="display:grid;gap:.45em;margin-top:.8em">${[['Google', 54], ['Facebook et Instagram', 23], ['Accès direct', 15], ['Autres', 8]].map((r) => `<div class="mk-row mk-sp" style="gap:.6em"><span class="mk-sm mk-mut" style="flex:none;width:9em">${r[0]}</span><i style="flex:1;height:.5em;border-radius:9em;background:var(--_s);position:relative;display:block"><i style="position:absolute;inset:0 auto 0 0;width:${r[1]}%;border-radius:9em;background:var(--_a);display:block"></i></i><span class="mk-sm" style="flex:none;width:2.4em;text-align:right">${r[1]} %</span></div>`).join('')}</div></div>`,
    kpi: () => `<div class="mk-body"><div class="mk-row mk-sp"><span class="mk-sm mk-mut">Demandes entrantes / semaine</span><span class="mk-pill ok">+62 %</span></div><b style="font-size:2.4em;letter-spacing:-.03em">137</b>
      <div class="mk-bars" style="margin-top:.6em">${[30, 38, 35, 46, 52, 60, 58, 74, 82, 100].map((h, i) => `<span class="${i > 6 ? 'on' : ''}" style="height:${h}%"></span>`).join('')}</div></div>`,
    site: (el) => { const n = el.dataset.name || 'Atelier Mertz', t = el.dataset.title || 'Du bois travaillé pour durer.';
      return `${bar((el.dataset.url || 'atelier-mertz.fr'))}<div class="mk-site"><nav><b>${n}</b><span><i>Réalisations</i><i>Atelier</i><i>Contact</i></span></nav>
      <div class="mk-hero"><div><h5>${t}</h5><p class="mk-sm mk-mut" style="margin:0 0 .8em">Sur mesure, fabriquées en atelier, posées par nos équipes.</p><span class="mk-btn">Demander un devis</span></div><div class="mk-ph"></div></div>
      <div class="mk-tiles"><div>Fenêtres</div><div>Escaliers</div><div>Agencement</div></div></div>`; },
    ad: (el) => `<div class="mk-ad"><div class="mk-row" style="padding:.7em .9em"><span class="mk-ava"></span><div><b>${el.dataset.name || 'Atelier Mertz'}</b><div class="mk-sm mk-mut">Sponsorisé</div></div></div>
      <div class="mk-ph"></div><div class="cta"><div><b>Vos fenêtres posées en 1 semaine</b><div class="mk-sm mk-mut">Devis gratuit sous 48 h</div></div><span class="mk-btn">En savoir plus</span></div></div>`,
    serp: () => `<div class="mk-serp"><div class="q"><span>menuisier sur mesure sarrebourg</span><span class="mk-mut">⌕</span></div>
      <div class="r on"><u>atelier-mertz.fr</u><b>Menuiserie sur mesure en Moselle — Atelier Mertz</b><span class="mk-sm mk-mut">Position 1 · était 14ᵉ il y a 5 mois</span></div>
      <div class="r"><div class="mk-skel" style="width:40%"></div><div class="mk-skel" style="width:80%"></div><div class="mk-skel" style="width:65%"></div></div>
      <div class="r"><div class="mk-skel" style="width:35%"></div><div class="mk-skel" style="width:72%"></div></div></div>`,
    brand2: () => `<div class="mk-brand"><div style="background:var(--_i);color:#fff"><b style="font-size:1.9em;letter-spacing:-.04em">mertz<span style="color:var(--_a2)">.</span></b><span class="mk-sm" style="opacity:.6">Logotype</span></div>
      <div style="background:var(--_s)"><b style="font-size:2.2em;line-height:1">Aa</b><span class="mk-sm mk-mut">Typographie</span></div>
      <div style="background:var(--_s)"><div class="mk-sw"><i style="background:var(--_i)"></i><i style="background:var(--_a)"></i><i style="background:var(--_a2)"></i><i style="background:#f3e9dc"></i></div><span class="mk-sm mk-mut" style="margin-top:.5em">Palette</span></div>
      <div style="background:var(--_a2);color:#fff"><b>Carte · Signature · Réseaux</b><span class="mk-sm" style="opacity:.8">Déclinaisons</span></div>
      <div style="background:var(--_s)"><b style="font-size:1.05em;line-height:1.25">« Du bois travaillé pour durer. »</b><span class="mk-sm mk-mut" style="margin-top:.4em">Slogan et ton de voix</span></div>
      <div style="background:var(--_i);color:#fff"><div style="display:flex;gap:.4em;margin-bottom:.5em"><i style="flex:1;height:2.6em;border-radius:.35em;background:#fff;display:block"></i><i style="flex:1;height:2.6em;border-radius:.35em;background:var(--_a2);display:block"></i></div><b>Charte graphique</b><span class="mk-sm" style="opacity:.7">Guide d'utilisation, enseigne, véhicule</span></div></div>`,
    brand: () => `<div class="mk-brand"><div style="background:var(--_i);color:#fff"><b style="font-size:1.9em;letter-spacing:-.04em">mertz<span style="color:var(--_a2)">.</span></b><span class="mk-sm" style="opacity:.6">Logotype</span></div>
      <div style="background:var(--_s)"><b style="font-size:2.2em;line-height:1">Aa</b><span class="mk-sm mk-mut">Typographie</span></div>
      <div style="background:var(--_s)"><div class="mk-sw"><i style="background:var(--_i)"></i><i style="background:var(--_a)"></i><i style="background:var(--_a2)"></i><i style="background:#f3e9dc"></i></div><span class="mk-sm mk-mut" style="margin-top:.5em">Palette</span></div>
      <div style="background:var(--_a2);color:#fff"><b>Carte · Signature · Réseaux</b><span class="mk-sm" style="opacity:.8">Déclinaisons</span></div></div>`,
    flow: () => `<div class="mk-flow"><svg viewBox="0 0 400 150" preserveAspectRatio="none"><path d="M85 38 H115"/><path d="M185 38 H215"/><path d="M285 38 H315"/><path d="M250 55 V95"/><path d="M150 112 H215"/><path d="M285 112 H315"/></svg>
      <div class="mk-nodes"><div class="mk-node"><span class="mk-ico" style="--c:#ff6a3d">✉</span><div><b>Demande</b><small>Formulaire, e-mail</small></div></div>
      <div class="mk-node ai"><span class="mk-ico">IA</span><div><b>Qualifie</b><small>Besoin, budget, délai</small></div></div>
      <div class="mk-node"><span class="mk-ico" style="--c:#12a36d">◎</span><div><b>CRM</b><small>Fiche créée</small></div></div>
      <div class="mk-node"><span class="mk-ico" style="--c:#0b1430">€</span><div><b>Devis</b><small>Brouillon prêt</small></div></div>
      <div class="mk-node" style="grid-column:2"><span class="mk-ico" style="--c:#e0a100">↻</span><div><b>Relance après 3 jours</b><small>Si pas de réponse</small></div></div>
      <div class="mk-node"><span class="mk-ico" style="--c:#7a4de8">#</span><div><b>Équipe</b><small>Notification</small></div></div>
      <div class="mk-node"><span class="mk-ico" style="--c:#12a36d">✓</span><div><b>Agenda</b><small>RDV proposé</small></div></div></div></div>`,
    chat: () => `<div class="mk-row" style="padding:.7em 1em;border-bottom:1px solid var(--_l)"><span class="mk-ava"></span><div><b>Assistant Dreamsbox</b><div class="mk-sm mk-mut">Connecté à vos clients et vos documents</div></div></div>
      <div class="mk-chat"><div class="mk-msg me">Quels devis de plus de 5 000 € attendent une réponse depuis 10 jours ?</div>
      <div class="mk-msg">J'en trouve <b>3</b> pour un total de <b>27 400 €</b>. Le plus ancien : Atelier Morel, envoyé il y a 16 jours.<div class="act"><span class="mk-pill acc">Préparer les relances</span><span class="mk-pill">Voir la liste</span></div></div>
      <div class="mk-msg me">Prépare les relances.</div><div class="mk-msg"><div class="mk-type"><i></i><i></i><i></i></div></div></div>`,
    doc: () => `<div class="mk-doc"><div class="mk-paper"><b>FACTURE N° <mark>F-2291</mark></b><div class="mk-skel" style="width:70%"></div><div class="mk-skel" style="width:50%"></div><p class="mk-sm" style="margin:.7em 0 0">Fournisseur <mark>Bois &amp; Cie</mark><br>Total TTC <mark>1 842,60 €</mark><br>Échéance <mark>30/01</mark></p></div>
      <div><div class="mk-row mk-sp"><b>Lecture automatique</b><span class="mk-pill ok">4 champs</span></div><div class="mk-f"><span>Fournisseur</span><b>Bois &amp; Cie</b></div><div class="mk-f"><span>Montant TTC</span><b>1 842,60 €</b></div><div class="mk-f"><span>Échéance</span><b>30/01</b></div><div class="mk-f"><span>Statut</span><b>Envoyée en compta ✓</b></div></div></div>`,
    crm: () => `<div class="mk-app">${side('Pipeline', ['Affaires', 'Contacts', 'Devis', 'Relances', 'Rapports'], 0)}<div class="mk-main"><div class="mk-row mk-sp"><span class="mk-h">Affaires en cours</span><span class="mk-pill acc">84 600 € en vue</span></div>
      <div class="mk-kan">${[['Nouveau', 4, [['Garage Petit', 'Site + Google', '#ff6a3d'], ['SCI Alba', 'CRM', '#7a4de8']]], ['Qualifié', 3, [['Atelier Morel', '12 400 €', '#1f5bff'], ['Ostéo Rivière', '3 200 €', '#12a36d']]], ['Devis envoyé', 5, [['Transports Kéa', '18 900 €', '#e0a100'], ['Atelier Mertz', '7 500 €', '#ff6a3d']]], ['Gagné', 2, [['Clinique Vétô', '9 800 €', '#12a36d']]]].map(c => `<div class="mk-col"><b>${c[0]}<span>${c[1]}</span></b>${c[2].map(k => `<div class="mk-card" style="--c:${k[2]}"><b>${k[0]}</b><small>${k[1]}</small></div>`).join('')}</div>`).join('')}</div></div></div>`,
    erp: () => `<div class="mk-app">${side('Atelier', ['Commandes', 'Stock', 'Planning', 'Achats', 'Factures'], 0)}<div class="mk-main"><div class="mk-row mk-sp"><span class="mk-h">Commandes</span><span class="mk-btn">+ Nouvelle</span></div>
      <table class="mk-tb"><tr><th>N°</th><th>Client</th><th>Montant</th><th>Statut</th></tr>
      <tr><td>C-1048</td><td>Morel SARL</td><td>4 280 €</td><td><span class="mk-pill ok">Expédiée</span></td></tr><tr><td>C-1049</td><td>Kéa Transports</td><td>12 950 €</td><td><span class="mk-pill warn">En fabrication</span></td></tr>
      <tr><td>C-1050</td><td>Alba Immo</td><td>1 730 €</td><td><span class="mk-pill hot">Stock manquant</span></td></tr><tr><td>C-1051</td><td>Rivière &amp; Fils</td><td>6 400 €</td><td><span class="mk-pill acc">À planifier</span></td></tr></table></div></div>`,
    board: () => `<div class="mk-body"><div class="mk-row mk-sp"><span class="mk-h">Direction — ce mois</span><span class="mk-pill">Mis à jour il y a 4 min</span></div>
      <div class="mk-kpis" style="margin-top:.8em"><div class="mk-kpi"><span class="mk-sm mk-mut">CA facturé</span><b>186 k€</b><em>+12 %</em></div><div class="mk-kpi"><span class="mk-sm mk-mut">Marge</span><b>31 %</b><em>+2 pts</em></div><div class="mk-kpi"><span class="mk-sm mk-mut">Retards</span><b>3</b><em>−5</em></div></div>
      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:.8em;margin-top:.8em;align-items:end"><div>${chart([30, 34, 41, 39, 52, 58, 66, 71])}</div><div><div class="mk-sm mk-mut" style="margin-bottom:.4em">Charge atelier</div>${[['Découpe', 82], ['Montage', 64], ['Pose', 45]].map(g => `<div class="mk-row mk-sp mk-sm"><span>${g[0]}</span><b>${g[1]} %</b></div><div class="mk-gauge" style="margin:.2em 0 .5em"><i style="width:${g[1]}%"></i></div>`).join('')}</div></div></div>`,
    phone: () => `<div class="notch"></div><div class="mk-body" style="padding-top:.6em"><span class="mk-sm mk-mut">Mardi 14 — Tournée</span><div class="mk-h">3 interventions</div>
      <div class="mk-li"><span class="mk-ico" style="--c:#12a36d">✓</span><div><b>Morel — Pose</b><small>8 h 30 · terminé, photos jointes</small></div></div>
      <div class="mk-li" style="outline:1.5px solid var(--_a)"><span class="mk-ico">→</span><div><b>Kéa — SAV</b><small>11 h · 12 min de route</small></div></div>
      <div class="mk-li"><span class="mk-ico" style="--c:#9aa3b5">·</span><div><b>Alba — Métré</b><small>15 h · bon à signer</small></div></div><div class="mk-li"><span class="mk-ico" style="--c:#9aa3b5">·</span><div><b>Dumas — Dépannage</b><small>16 h 30 · pièce commandée</small></div></div>
      <div style="margin-top:.8em;text-align:center"><span class="mk-btn" style="display:block">Faire signer le client</span></div></div>`,
    sig: () => `<div class="mk-body" style="display:grid;grid-template-columns:auto 1fr;gap:1em 1.3em;align-items:center"><span style="font:italic 600 2.2em/1 Georgia,serif;color:#5b8fd6;border-right:2px solid var(--_l);padding-right:1em">Votre logo</span>
      <div><b style="font-style:italic;font-size:1.15em;line-height:1.2;display:block">Votre retour aide les futurs clients à choisir sereinement.</b><span class="mk-btn" style="margin-top:.7em;background:#1f2f7a">Partager votre expérience →</span></div>
      <div style="grid-column:span 2;border-top:1px solid var(--_l);padding-top:.8em;display:flex;gap:.5em;flex-wrap:wrap"><span class="mk-pill">Votre ancienneté</span><span class="mk-pill">Vos labels</span><span class="mk-pill">Vos certifications</span></div></div>`,
    tasks: () => `<div class="mk-body"><div class="mk-row mk-sp"><span class="mk-h">Tâches prises en charge</span><span class="mk-pill ok">11 h gagnées / sem.</span></div>
      ${[['Saisie des factures fournisseurs', '3 h 10'], ['Relances de devis', '2 h 20'], ['Tri et réponses aux e-mails entrants', '2 h 45'], ['Comptes rendus de réunion', '1 h 30'], ['Reporting hebdomadaire', '1 h 15']].map(t => `<div class="mk-f"><span style="opacity:1">✓ ${t[0]}</span><b>${t[1]}</b></div>`).join('')}</div>`
  };
  const cls = { phone: 'mk-phone' };
  document.querySelectorAll('[data-mock]').forEach((el) => {
    const k = el.dataset.mock; if (!M[k]) return;
    el.classList.add('mk'); if (cls[k]) el.classList.add(cls[k]);
    el.innerHTML = M[k](el);
  });
  // apparition douce : l'état de repos reste visible (pas d'opacity:0 sans JS)
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('[data-reveal]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); } });
  }
})();
