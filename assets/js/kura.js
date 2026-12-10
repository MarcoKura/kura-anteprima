/* KURA — prototipo. Carrello finto, menu, scelte prodotto, form.
   In Shopify il carrello e i form sono gestiti dal tema/Shopify: questo file serve solo a provare il flusso. */
(function () {
  const ROOT = document.documentElement.dataset.root || "";
  const CAT = window.KURA_CATALOGO || {};
  const SOGLIA = window.KURA_SOGLIA_SPEDIZIONE || 59;
  const KEY = "kura-carrello";
  const eur = (n) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });

  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function linePrice(l) {
    const p = CAT[l.id]; if (!p) return 0;
    const v = p.varianti.find((x) => x.id === l.variante) || p.varianti[0];
    const sconto = l.abbonamento ? (1 - p.sconto_abbonamento / 100) : 1;
    return v.prezzo * sconto;
  }

  function render() {
    const n = cart.reduce((s, l) => s + l.qty, 0);
    $$(".cart-count").forEach((el) => { el.textContent = n; el.dataset.count = n; });
    const box = $(".drawer__items"); if (!box) return;
    const tot = cart.reduce((s, l) => s + linePrice(l) * l.qty, 0);
    if (!cart.length) {
      box.innerHTML = '<div class="drawer__empty"><p>Il carrello è vuoto.<br>Kuratevi, c\'è tempo.</p><a class="btn btn--ghost" href="' + ROOT + 'shop.html">Vai allo shop</a></div>';
    } else {
      box.innerHTML = cart.map((l, i) => {
        const p = CAT[l.id]; const v = p.varianti.find((x) => x.id === l.variante) || p.varianti[0];
        /* kit: la composizione scelta, es. "2 × Sesto zenzero" */
        const comp = l.comp ? '<ul class="line__comp">' + Object.keys(l.comp).map((k) => "<li>" + l.comp[k] + " × " + CAT[k].nome + "</li>").join("") + "</ul>" : "";
        return '<div class="line t-' + p.tema + '"><img src="' + ROOT + p.img + '" alt=""><div><div class="line__name">' + p.nome +
          '</div><div class="line__meta">' + v.nome + (l.abbonamento ? " · abbonamento " + l.abbonamento : "") + comp +
          '</div><div class="line__qty"><button data-dq="' + i + '" data-d="-1" aria-label="Diminuisci">−</button>' + l.qty +
          '<button data-dq="' + i + '" data-d="1" aria-label="Aumenta">+</button></div></div><strong>' + eur(linePrice(l) * l.qty) + "</strong></div>";
      }).join("");
    }
    $(".drawer__total span:last-child").textContent = eur(tot);
    const manca = SOGLIA - tot;
    $(".drawer__ship-text").textContent = manca > 0 ? "Ti mancano " + eur(manca) + " per la spedizione gratuita" : "Spedizione gratuita sbloccata ✓";
    $(".drawer__ship .bar i").style.width = Math.min(100, (tot / SOGLIA) * 100) + "%";
  }

  function add(id, variante, qty, abbonamento, comp) {
    const chiave = comp ? JSON.stringify(comp) : "";
    const found = cart.find((l) => l.id === id && l.variante === variante && l.abbonamento === abbonamento && (l.comp ? JSON.stringify(l.comp) : "") === chiave);
    if (found) found.qty += qty; else cart.push(comp ? { id, variante, qty, abbonamento, comp } : { id, variante, qty, abbonamento });
    save(); render(); document.body.classList.add("cart-open");
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-add]");
    if (t) {
      e.preventDefault();
      const p = CAT[t.dataset.add];
      if (p) add(t.dataset.add, p.varianti[0].id, 1, ""); /* un box da 6 */
      return;
    }
    const dq = e.target.closest("[data-dq]");
    if (dq) {
      const l = cart[+dq.dataset.dq]; l.qty += +dq.dataset.d;
      if (l.qty <= 0) cart.splice(+dq.dataset.dq, 1);
      save(); render(); return;
    }
    if (e.target.closest("[data-cart-open]")) { document.body.classList.add("cart-open"); return; }
    if (e.target.closest("[data-cart-close]") || e.target.classList.contains("drawer-bg")) {
      document.body.classList.remove("cart-open", "menu-open"); return;
    }
    if (e.target.closest("[data-menu]")) {
      const open = document.body.classList.toggle("menu-open");
      $("[data-menu]").setAttribute("aria-expanded", open); return;
    }
    if (e.target.closest("[data-checkout]")) {
      toast("Qui parte il checkout Shopify (nel prototipo è disattivato)"); return;
    }
    if (e.target.closest(".proto-badge button")) {
      e.target.closest(".proto-badge").remove();
      try { sessionStorage.setItem("kura-badge", "1"); } catch (err) {}
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.body.classList.remove("cart-open", "menu-open"); });
  try { if (sessionStorage.getItem("kura-badge")) { const b = $(".proto-badge"); if (b) b.remove(); } } catch (err) {}

  /* Shop: filtri per gusto (Amara · Speziata · Tropicale · Fruttata); un secondo clic li toglie */
  $$("[data-filtro-btn]").forEach((b) => b.addEventListener("click", () => {
    const attivo = b.getAttribute("aria-pressed") !== "true";
    $$("[data-filtro-btn]").forEach((x) => x.setAttribute("aria-pressed", String(attivo && x === b)));
    $$("[data-filtro]").forEach((c) => (c.hidden = attivo && c.dataset.filtro !== b.dataset.filtroBtn));
  }));

  /* Pagina prodotto: box da 6, una volta/abbonamento, quantità di box */
  const pdp = $("[data-pdp]");
  const picker = pdp && $("[data-kit-picker]", pdp);
  if (picker) {
    /* Kit assaggio: si scelgono esattamente p.box bottiglie tra i quattro gusti */
    const p = CAT[pdp.dataset.pdp];
    const scelta = {};
    const buyBtn = $("[data-buy]", pdp);
    const totale = () => Object.values(scelta).reduce((s, n) => s + n, 0);
    const aggiorna = () => {
      const n = totale();
      $$("[data-kit-n]", pdp).forEach((el) => (el.textContent = scelta[el.dataset.kitN] || 0));
      $$("[data-kit]", pdp).forEach((b) => (b.disabled = +b.dataset.d > 0 ? n >= p.box : !scelta[b.dataset.kit]));
      $("[data-kit-count]", pdp).innerHTML = "Ne hai scelte <strong>" + n + "</strong> di " + p.box;
      buyBtn.disabled = n !== p.box;
    };
    picker.addEventListener("click", (e) => {
      const b = e.target.closest("[data-kit]"); if (!b) return;
      const id = b.dataset.kit, d = +b.dataset.d;
      if (d > 0 && totale() >= p.box) return;
      scelta[id] = Math.max(0, (scelta[id] || 0) + d);
      if (!scelta[id]) delete scelta[id];
      aggiorna();
    });
    buyBtn.addEventListener("click", () => {
      if (totale() !== p.box) return;
      const comp = {}; Object.keys(CAT).forEach((k) => { if (scelta[k]) comp[k] = scelta[k]; }); /* ordine fisso dei gusti */
      add(p.id, p.varianti[0].id, 1, "", comp);
    });
    aggiorna();
  } else if (pdp) {
    const p = CAT[pdp.dataset.pdp];
    const priceEl = $("[data-price]", pdp);
    const alLitro = $("[data-al-litro]", pdp);
    const qty = $("[data-qty]", pdp);
    const update = () => {
      const tipo = ($("input[name=tipo]:checked", pdp) || {}).value || "una-volta";
      const freq = ($("select[name=frequenza]", pdp) || {}).value || "";
      const v = p.varianti[0];
      const prezzo = v.prezzo * (tipo === "abbonamento" ? 1 - p.sconto_abbonamento / 100 : 1);
      priceEl.textContent = eur(prezzo);
      if (alLitro) alLitro.textContent = eur(prezzo / (p.box * p.litri)) + "/L";
      $$("[data-sticky-price]").forEach((el) => (el.textContent = eur(prezzo)));
      const f = $(".freq", pdp); if (f) f.hidden = tipo !== "abbonamento";
      return { v, tipo, freq };
    };
    pdp.addEventListener("change", update);
    $$("[data-qd]", pdp).forEach((b) => b.addEventListener("click", () => { qty.value = Math.max(1, (+qty.value || 1) + +b.dataset.qd); }));
    const buy = () => { const s = update(); add(p.id, s.v.id, Math.max(1, +qty.value || 1), s.tipo === "abbonamento" ? s.freq : ""); };
    $$("[data-buy]").forEach((b) => b.addEventListener("click", buy));
    update();
    const sticky = $(".sticky-buy"); const main = $("[data-buy]", pdp);
    if (sticky && main && "IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => sticky.classList.toggle("show", !en.isIntersecting && en.boundingClientRect.top < 0)).observe(main);
    }
  }

  /* Galleria (schede prodotto e kit): la miniatura scelta diventa la foto grande */
  const foto = pdp && $("[data-gallery-main]", pdp);
  if (foto) {
    const thumbs = $$("[data-gallery-thumb]", pdp);
    thumbs.forEach((b) => b.addEventListener("click", () => {
      foto.src = $("img", b).src; foto.alt = b.dataset.alt;
      thumbs.forEach((x) => x.setAttribute("aria-current", String(x === b)));
    }));
  }

  /* Freccia "Indietro": se arrivi da un'altra pagina del sito torna lì, altrimenti segue il link (pagina superiore).
     Nelle home compare solo se arrivi da un'altra pagina del sito. */
  let daSito = false;
  try { daSito = !!document.referrer && new URL(document.referrer).origin === location.origin && document.referrer !== location.href; } catch (err) {}
  const back = $("[data-back]");
  if (back) {
    if (back.hasAttribute("data-back-home") && daSito) back.hidden = false;
    back.addEventListener("click", (e) => { if (daSito && history.length > 1) { e.preventDefault(); history.back(); } });
  }

  /* Hero della home: l'animazione parte sempre, su PC e su telefono. Lo stato finisce in data-stato sul <video>. */
  const video = $("[data-hero-video]");
  if (video) {
    const stato = (testo) => video.setAttribute("data-stato", testo);
    const avviso = (testo) => { stato(testo); console.warn("KURA hero video: " + testo); };
    video.muted = true; video.defaultMuted = true; video.playsInline = true;
    stato("in attesa");
    const prova = () => {
      if (!video.paused) return;
      const pr = video.play();
      if (pr && pr.catch) pr.catch((err) => avviso(`play() rifiutato (${err.name}: ${err.message}). Riprovo quando ci sono i dati e al primo tocco, clic o scroll.`));
    };
    video.addEventListener("playing", () => stato("in riproduzione"));
    video.addEventListener("canplay", prova);
    video.addEventListener("error", () => avviso(`errore del video (${video.error ? video.error.code + " " + video.error.message : "sconosciuto"})`));
    const fonti = $$("source", video);
    if (fonti.length) fonti[fonti.length - 1].addEventListener("error", () => { if (!video.currentSrc) avviso("nessun file video caricato (sorgente non trovata o formato non supportato)"); });
    ["pointerdown", "click", "touchstart", "scroll", "keydown"].forEach((ev) => window.addEventListener(ev, prova, { once: true, passive: true }));
    prova();
  }

  /* Form: nel prototipo simulano l'invio */
  $$("form[data-demo]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    f.classList.add("sent");
    const ok = $(".form-ok", f); if (ok) ok.focus();
  }));

  render();
})();
