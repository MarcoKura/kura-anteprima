/* Shop della simulazione: griglia con filtro per categoria e ordinamento. */
(function () {
  const { A, TUTTI, card } = window.KURA;
  const grid = document.querySelector("[data-grid]");
  const abbonamento = `<article class="pcard pcard--promo" data-cat="abbonamento" data-prezzo="0" data-nome="Abbonamento">
    <a class="pcard__media" href="prodotto.html?p=luppolo-pompelmo"><span class="badge">−15%</span><img src="${A}img/hero-mobile.webp" alt="" loading="lazy">
      <div class="promo__txt"><h3>Abbonamento</h3><p>Ogni 2 o 4 settimane, cambi gusti o disdici quando vuoi.</p></div></a>
    <a class="btn btn--block" href="prodotto.html?p=luppolo-pompelmo">Scegli il gusto</a>
    <small class="vendor">KURA</small><h3>Abbonamento KURA</h3><div class="price">da <span class="tbd">3,32 €</span> a bottiglia</div>
  </article>`;
  grid.innerHTML = TUTTI.map((p, k) => card(p, p.kit ? "Per iniziare" : k === 0 ? "Novità" : "")).join("") + abbonamento;
  const cards = [...grid.children];
  cards.forEach((c, k) => (c.dataset.ordine = k));

  let filtro = "tutti", ordine = "consigliati";
  const aggiorna = () => {
    const visibili = cards.filter((c) => filtro === "tutti" || c.dataset.cat === filtro);
    cards.forEach((c) => (c.hidden = !visibili.includes(c)));
    const cmp = {
      consigliati: (a, b) => a.dataset.ordine - b.dataset.ordine,
      "prezzo-asc": (a, b) => a.dataset.prezzo - b.dataset.prezzo,
      "prezzo-desc": (a, b) => b.dataset.prezzo - a.dataset.prezzo,
      nome: (a, b) => a.dataset.nome.localeCompare(b.dataset.nome, "it"),
    }[ordine];
    [...cards].sort(cmp).forEach((c) => grid.appendChild(c));
    document.querySelector("[data-n]").textContent = visibili.length + (visibili.length === 1 ? " prodotto" : " prodotti");
    document.querySelector("[data-vuoto]").hidden = visibili.length > 0;
  };
  document.querySelectorAll("[data-filtro]").forEach((b) => b.addEventListener("click", () => {
    filtro = b.dataset.filtro;
    document.querySelectorAll("[data-filtro]").forEach((x) => x.setAttribute("aria-selected", x === b));
    aggiorna();
  }));
  document.querySelector("[data-ordina]").addEventListener("change", (e) => { ordine = e.target.value; aggiorna(); });
  aggiorna();
})();
