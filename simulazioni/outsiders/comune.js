/* Simulazione Outsiders: dati prodotti e parti comuni (barra, intestazione, footer, popup, carrello). */
window.KURA = (function () {
  const A = "../../assets/";
  const PRODOTTI = [
    { slug: "luppolo-pompelmo", nome: "Luppolo & Pompelmo rosa", titolo: "Luppolo & Pompelmo", cat: "gusti", profilo: "Amaro · agrumato", bg: "#dcf0f5", prezzo: 3.9,
      desc: "Luppolo Nectaron in dry-hopping e pompelmo rosa. Amara quanto basta, agrumata fino in fondo. Per chi ama le IPA ma stasera resta lucido.",
      ingredienti: ["Luppolo Nectaron (dry-hopping)", "Pompelmo rosa", "Tè nero Assam e tè verde Sencha bio"], personaggio: "Il sognatore" },
    { slug: "zenzero-bergamotto", nome: "Zenzero, Bergamotto & Mandarino", titolo: "Zenzero & Bergamotto", cat: "gusti", profilo: "Speziata · agrumata", bg: "#e2f0d6", prezzo: 3.9,
      desc: "Zenzero fresco che pizzica, bergamotto e mandarino che profumano. La più agrumata della famiglia.",
      ingredienti: ["Zenzero fresco", "Bergamotto", "Mandarino", "Tè nero Assam e tè verde Sencha bio"], personaggio: "L'esploratore" },
    { slug: "guava-passion-fruit", nome: "Guava & Frutto della passione", titolo: "Guava & Passion fruit", cat: "gusti", profilo: "Tropicale · delicata", bg: "#ece0f8", prezzo: 3.9,
      desc: "Guava rosa e passion fruit. Tropicale, morbida, con una punta acida nel finale.",
      ingredienti: ["Guava", "Frutto della passione", "Tè nero Assam e tè verde Sencha bio"], personaggio: "La lettrice" },
    { slug: "mango-peperoncino", nome: "Mango, Lime & Peperoncino", titolo: "Mango & Peperoncino", cat: "gusti", profilo: "Fruttata · piccante", bg: "#dde3fb", prezzo: 3.9,
      desc: "Mango maturo, lime e un colpo di peperoncino nel finale. Dolce all'attacco, piccante in chiusura.",
      ingredienti: ["Mango", "Lime", "Peperoncino", "Tè nero Assam e tè verde Sencha bio"], personaggio: "Il rocker di città" },
  ];
  const KIT = { slug: "kit-assaggio", nome: "Kit assaggio · 4 gusti", titolo: "Kit assaggio", cat: "box", profilo: "Tutti e quattro", bg: "#f0dcc8", prezzo: 15.9, kit: true,
    desc: "Non sai quale scegliere? Prendile tutte. Una bottiglia per ogni personaggio: assaggi, voti, scegli la tua.",
    ingredienti: ["1 × Luppolo & Pompelmo rosa", "1 × Zenzero, Bergamotto & Mandarino", "1 × Guava & Frutto della passione", "1 × Mango, Lime & Peperoncino"], personaggio: "Tutta la banda" };
  const TUTTI = [...PRODOTTI, KIT];
  const eur = (n) => n.toFixed(2).replace(".", ",") + " €";
  const foto = (p) => (p.kit ? A + "img/hero-desktop.webp" : A + "bottiglie/bottiglia-" + p.slug + ".webp");
  const illu = (p) => (p.kit ? A + "img/hero-mobile.webp" : A + "img/etichetta-" + p.slug + ".webp");
  const pers = (p) => A + "personaggi/personaggio-" + (p.kit ? "luppolo-pompelmo" : p.slug) + ".png";
  const link = (p) => "prodotto.html?p=" + p.slug;

  function card(p, badge) {
    return `<article class="pcard" data-cat="${p.cat}" data-prezzo="${p.prezzo}" data-nome="${p.nome}">
      <a class="pcard__media" href="${link(p)}">${badge ? `<span class="badge">${badge}</span>` : ""}
        <img src="${foto(p)}" alt="${p.nome}" loading="lazy"><img class="alt" src="${illu(p)}" alt="" loading="lazy"></a>
      <button class="btn btn--block" data-add="${p.nome}">Aggiungi rapido</button>
      <small class="vendor">KURA</small><h3><a href="${link(p)}" style="text-decoration:none">${p.nome}</a></h3>
      <div class="price"><span class="tbd">${eur(p.prezzo)}</span></div>
    </article>`;
  }

  /* parti comuni */
  const top = `<div class="topbar"><span>Spedizione gratuita in tutta Italia sopra i 59 €</span>
    <span class="count">Lancio KURA tra <b data-cd="g">00</b> G : <b data-cd="h">00</b> H : <b data-cd="m">00</b> MIN : <b data-cd="s">00</b> SEC</span></div>
    <header class="header"><div class="wrap">
      <button class="burger" type="button" data-burger aria-expanded="false">Menu</button>
      <nav aria-label="Principale" data-nav><a href="index.html#gusti">Gusti</a><a href="shop.html">Shop</a><a href="index.html#storia">Chi siamo</a><a href="index.html#journal">Journal</a><a href="../../rivenditori.html">Rivenditori</a></nav>
      <a class="logo" href="index.html" aria-label="KURA, home"><img src="${A}img/logo-completo-nero.png" alt="KURA 蔵"></a>
      <div class="acts"><a class="hide-m" href="#">Cerca</a><a class="hide-m" href="#">Account</a><a href="#" data-bag>Carrello: <span data-count>0</span></a></div>
    </div></header>`;
  const foot = `<footer class="footer"><div class="wrap">
    <div class="grid">
      <div><h4>Newsletter</h4><p>−10% sul primo ordine, nuovi gusti ed edizioni limitate.</p><form data-nl><input type="email" placeholder="La tua email" required aria-label="Email"><button class="btn" style="background:#fff;color:#060606">Iscriviti</button></form></div>
      <div><h4>Shop</h4><ul>${TUTTI.map((p) => `<li><a href="${link(p)}">${p.titolo}</a></li>`).join("")}</ul></div>
      <div><h4>KURA</h4><ul><li><a href="../../come-la-facciamo.html">Come la facciamo</a></li><li><a href="../../chi-siamo.html">Chi siamo</a></li><li><a href="../../faq.html">FAQ</a></li><li><a href="../../rivenditori.html">Rivenditori</a></li></ul></div>
      <div><h4>Contatti</h4><ul><li>info@kura.it</li><li>San Benedetto del Tronto</li><li><span class="tbd">Instagram</span></li></ul></div>
    </div>
    <div class="big">KURA 蔵</div></div></footer>
    <div class="pop" hidden data-pop><div class="pop__box" role="dialog" aria-label="Sconto primo ordine">
      <button class="pop__close" type="button" data-close>Chiudi</button><img src="${A}img/hero-desktop.webp" alt="">
      <div class="pop__body"><h3>−10% sul primo ordine</h3><form data-nl><input type="email" placeholder="E-mail" required aria-label="Email"><button class="btn btn--block">Iscriviti</button></form></div>
    </div></div>
    <div class="toast" role="status"></div>
    <div class="note"><b>Simulazione</b> con lo stile del tema Outsiders (preset Wrong). I campi gialli sono segnaposto. <a href="../../confronto.html">Confronta le versioni</a></div>`;

  document.querySelector("[data-top]").outerHTML = top;
  document.querySelector("[data-foot]").outerHTML = foot;

  /* menu mobile */
  const nav = document.querySelector("[data-nav]"), burger = document.querySelector("[data-burger]");
  burger.addEventListener("click", () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); burger.textContent = o ? "Chiudi" : "Menu"; });

  /* carrello finto */
  let n = 0; try { n = +sessionStorage.getItem("kura-n") || 0; } catch (e) {}
  const count = document.querySelector("[data-count]"); count.textContent = n;
  const toast = document.querySelector(".toast");
  function aggiungi(nome, q) {
    n += q || 1; count.textContent = n; try { sessionStorage.setItem("kura-n", n); } catch (e) {}
    toast.textContent = nome + " aggiunto al carrello"; toast.classList.add("show");
    clearTimeout(toast._h); toast._h = setTimeout(() => toast.classList.remove("show"), 2000);
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-add]"); if (b && !b.hasAttribute("data-pdp-add")) aggiungi(b.dataset.add); });
  document.querySelectorAll("[data-nl]").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); f.innerHTML = "<p><b>Fatto!</b> Il codice sconto è in arrivo via mail.</p>"; }));

  /* countdown al lancio (data segnaposto) */
  const lancio = new Date("2026-12-01T10:00:00+01:00"), pad = (x) => String(x).padStart(2, "0");
  const tick = () => {
    let d = Math.max(0, lancio - new Date()) / 1000;
    const g = Math.floor(d / 86400); d -= g * 86400; const h = Math.floor(d / 3600); d -= h * 3600; const m = Math.floor(d / 60); const s = Math.floor(d - m * 60);
    [["g", g], ["h", h], ["m", m], ["s", s]].forEach(([k, v]) => { document.querySelector(`[data-cd="${k}"]`).textContent = pad(v); });
  };
  tick(); setInterval(tick, 1000);

  /* popup newsletter dopo 6 secondi, una volta per sessione */
  const pop = document.querySelector("[data-pop]");
  let visto = false; try { visto = !!sessionStorage.getItem("kura-pop"); } catch (e) {}
  if (!visto) setTimeout(() => { pop.hidden = false; }, 6000);
  const chiudi = () => { pop.hidden = true; try { sessionStorage.setItem("kura-pop", "1"); } catch (e) {} };
  document.querySelector("[data-close]").onclick = chiudi;
  pop.addEventListener("click", (e) => { if (e.target === pop) chiudi(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") chiudi(); });

  return { A, PRODOTTI, KIT, TUTTI, eur, foto, illu, pers, link, card, aggiungi };
})();
