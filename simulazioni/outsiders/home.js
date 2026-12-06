/* Home della simulazione: carosello hero, righe gusti, griglia prodotti, tabs. */
(function () {
  const { A, PRODOTTI: P, card, link } = window.KURA;
  const $ = (s) => document.querySelector(s);

  const stage = $("[data-stage]"), title = $("[data-title]"), sub = $("[data-sub]");
  stage.innerHTML = P.map((p) => `<a class="slide" href="${link(p)}"><img src="${A}bottiglie/bottiglia-${p.slug}.webp" alt="Bottiglia KURA ${p.nome}"></a>`).join("");
  const slides = [...stage.children];
  let i = 0, t;
  const show = () => {
    slides.forEach((s, k) => { s.className = "slide is-" + ((k - i + P.length) % P.length); });
    title.style.opacity = 0;
    setTimeout(() => { title.textContent = P[i].titolo; sub.textContent = P[i].profilo + " — " + P[i].desc.split(".")[0] + "."; title.style.opacity = 1; }, 180);
  };
  const reset = () => { clearInterval(t); t = setInterval(() => { i = (i + 1) % P.length; show(); }, 4500); };
  $("[data-next]").onclick = () => { i = (i + 1) % P.length; show(); reset(); };
  $("[data-prev]").onclick = () => { i = (i - 1 + P.length) % P.length; show(); reset(); };
  show(); reset();

  $("[data-rows]").innerHTML = P.map((p) => `
    <article class="row">
      <div class="row__img" style="--c-bg:${p.bg}"><img class="bg" src="${A}img/etichetta-${p.slug}.webp" alt=""><img class="pers" src="${A}personaggi/personaggio-${p.slug}.png" alt="Personaggio ${p.nome}" loading="lazy"></div>
      <div class="row__txt"><span class="eyebrow">${p.profilo}</span><h3>${p.nome}</h3><p>${p.desc}</p><a class="arrow-link" href="${link(p)}">Scopri</a></div>
    </article>`).join("");

  $("[data-grid]").innerHTML = P.map((p, k) => card(p, k === 0 ? "Novità" : "")).join("");

  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", x === b));
    document.querySelectorAll("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== b.dataset.tab; });
  }));
})();
