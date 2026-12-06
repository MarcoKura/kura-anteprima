/* Scheda prodotto della simulazione: legge ?p=slug e compila la pagina. */
(function () {
  const K = window.KURA;
  const slug = new URLSearchParams(location.search).get("p") || K.PRODOTTI[0].slug;
  const p = K.TUTTI.find((x) => x.slug === slug) || K.PRODOTTI[0];
  const $ = (s) => document.querySelector(s);
  document.title = p.nome + " · KURA · simulazione tema Outsiders";

  $("[data-crumb]").textContent = p.titolo;
  $("[data-profilo]").textContent = p.profilo;
  $("[data-nome]").textContent = p.nome;
  $("[data-desc]").textContent = p.desc;
  $("[data-gusto]").innerHTML = `<p>${p.desc}</p>`;
  $("[data-ingr]").innerHTML = p.ingredienti.map((x) => `<li>${x}</li>`).join("");

  /* formati e prezzo */
  const formati = p.kit ? [{ id: "kit", nome: "4 bottiglie", prezzo: p.prezzo }]
    : [{ id: "singola", nome: "Bottiglia singola", prezzo: p.prezzo }, { id: "box6", nome: "Box da 6", prezzo: 21.9 }];
  $("[data-formati]").insertAdjacentHTML("beforeend", formati.map((f, i) =>
    `<label><input type="radio" name="formato" value="${f.id}" ${i ? "" : "checked"}><span>${f.nome}</span></label>`).join(""));
  const prezzo = () => {
    const f = formati.find((x) => x.id === document.querySelector("input[name=formato]:checked").value);
    const abb = document.querySelector("input[name=tipo]:checked").value === "abbonamento";
    $("[data-freq]").hidden = !abb;
    $("[data-prezzo]").textContent = K.eur(f.prezzo * (abb ? 0.85 : 1));
  };
  document.querySelectorAll("input[name=formato], input[name=tipo]").forEach((r) => r.addEventListener("change", prezzo));
  prezzo();

  /* quantità e aggiunta */
  const qty = $("[data-qty]");
  document.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { qty.value = Math.max(1, (+qty.value || 1) + +b.dataset.q); }));
  $("[data-pdp-add]").addEventListener("click", () => K.aggiungi(p.nome, Math.max(1, +qty.value || 1)));

  /* galleria orizzontale */
  const imgs = p.kit
    ? [[K.A + "img/hero-desktop.webp", "I quattro personaggi KURA"], [K.A + "img/hero-mobile.webp", ""], ...K.PRODOTTI.map((x) => [K.foto(x), "Bottiglia " + x.nome])]
    : [[K.foto(p), "Bottiglia KURA " + p.nome], [K.illu(p), "Etichetta " + p.nome], [K.pers(p), "Personaggio " + p.personaggio], [K.A + "img/hero-desktop.webp", "Il mondo KURA"]];
  const gal = $("[data-gal]");
  gal.innerHTML = imgs.map(([src, alt], i) => `<figure class="gal__item${i === 2 && !p.kit ? " gal__item--pers" : ""}" style="--c-bg:${p.bg}"><img src="${src}" alt="${alt}" ${i ? 'loading="lazy"' : ""}></figure>`).join("");
  const items = [...gal.children];
  const idx = () => Math.round(gal.scrollLeft / items[0].offsetWidth);
  const label = () => ($("[data-gi]").textContent = `${Math.min(items.length, idx() + 1)} / ${items.length}`);
  gal.addEventListener("scroll", () => requestAnimationFrame(label));
  document.querySelectorAll("[data-g]").forEach((b) => b.addEventListener("click", () => {
    const n = Math.max(0, Math.min(items.length - 1, idx() + +b.dataset.g));
    gal.scrollTo({ left: items[n].offsetLeft - items[0].offsetLeft, behavior: "smooth" });
  }));
  label();

  /* personaggio */
  $("[data-char-bg]").style.setProperty("--c-bg", p.bg);
  $("[data-pers]").src = K.pers(p);
  $("[data-pers-nome]").innerHTML = `<span class="tbd" style="white-space:normal">${p.personaggio}</span>`;

  /* prova anche: gli altri gusti */
  $("[data-tiles]").innerHTML = K.PRODOTTI.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => `
    <a class="tile" href="${K.link(x)}" style="--c-bg:${x.bg}">
      <img src="${K.pers(x)}" alt="" loading="lazy">
      <div><span class="eyebrow">${x.profilo}</span><h3>${x.titolo}</h3><span class="arrow-link">Scopri</span></div>
    </a>`).join("");
})();
