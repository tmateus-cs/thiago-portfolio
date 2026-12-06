const secoes = document.querySelectorAll("section");
const itensMenu = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
  let posicaoAtual = window.scrollY;

  secoes.forEach((secao) => {
    const alturaSecao = secao.offsetHeight;
    const topoSecao = secao.offsetTop - 150;
    const idSecao = secao.getAttribute("id");

    if (posicaoAtual >= topoSecao && posicaoAtual < topoSecao + alturaSecao) {
      itensMenu.forEach((item) => {
        item.classList.remove("ativo");

        if (item.getAttribute("href") === `#${idSecao}`) {
          item.classList.add("ativo");
        }
      });
    }
  });
});
