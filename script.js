/* Busca e guarda na memória todos os elementos "<section>" da página e todos os links "<a>" que estão dentro do menu de navegação, para que o código consiga manipulá-los depois.*/
const secoes = document.querySelectorAll("section");
const itensMenu = document.querySelectorAll(".menu a");

/*O evento de rolagem monitora o movimento da página em tempo real para calcular a posição exata do scroll em relação às seções, aplicando um ajuste para compensar o menu fixo. 
A lógica identifica qual seção está visível na tela naquele momento, remove o destaque do menu e acende automaticamente o link correspondente à seção atual. */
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
