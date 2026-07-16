class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header>
        <div class='topo'>
          <a href="./">
            <img alt="logo" src="../img/logo-completa.png">
          </a>

            <div class="d-md-none sidebar-botao">
                <button type="button" onclick="toggleSidebar()">☰</button>
            </div>
        </div>

        <nav class='navbar d-none d-md-block'>
            <ul class="m-0">
              <li class="home">
                <a href="./" class="fs-5">
                  <i class="fa fa-home" aria-hidden="true"></i>
                  Home
                </a>
              </li>

              <li class="sobre">
                <a href="../paginas/sobre.html" class="fs-5">
                  <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
                  Sobre
                </a>
              </li>

              <!--<li class="position-relative text-white fs-5 destinos" role="button" onclick="toggleDropDownMenu()">
                  <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                  Destinos
                  <ul class="position-absolute p-0 drop-menu">
                    <li><a href="../paginas/belo-horizonte.html">Belo Horizonte</a></li>
                    <li><a href="../paginas/sao-paulo.html">São Paulo</a></li>
                    <li><a href="../paginas/brasil.html">Brasil</a></li>
                    <li><a href="../paginas/mundo.html">Mundo</a></li>
                  </ul>-->
              </li>

              <li class="contato">
                <a href="../paginas/contato.html" class="fs-5">
                  <i class="fa-solid fa-phone-volume" aria-hidden="true"></i>
                  Contato
                </a>
              </li>
            </ul>
        </nav>
      </header>

      <aside class="sidebar">
        <i class="fa fa-times fa-2x close" aria-hidden="true" onclick="toggleSidebar()"></i>

        <ul>
          <li class="home">
            <i class="fa fa-home pe-2" aria-hidden="true"></i>
            <a href="../paginas/">Home</a>
          </li>

          <hr class="home">

          <li class="sobre">
            <i class="fa-solid fa-circle-info pe-2" aria-hidden="true"></i>
            <a href="../paginas/sobre.html">Sobre</a>
          </li>

          <hr class="sobre">

          <li class="destinos">
            <i class="fa-solid fa-location-dot pe-2" aria-hidden="true"></i>
            <span class='destinos-fonte'>Destinos</span>
            <i class="fa-solid fa-angle-down ps-1"></i>
          </li>
          
          <li class="destinos">
             <ul class="destino-locais">
              <li><a href="../paginas/belo-horizonte.html">Belo Horizonte</a></li>
              <li><a href="../paginas/sao-paulo.html">São Paulo</a></li>
              <li><a href="../paginas/brasil.html">Brasil</a></li>
              <li><a href="../paginas/mundo.html">Mundo</a></li>
             </ul>
          </li>

          <hr class="destinos">

          <li class="contato">
            <i class="fa-solid fa-phone-volume pe-2" aria-hidden="true"></i>
            <a href="../paginas/contato.html">Contato</a>
          </li>
        </ul>
      </aside>
    `;
  }
}

customElements.define('site-header', SiteHeader);

/* customElements = objeto global do navegador (faz parte da Web Components API),
responsavel por gerenciar todos os elementos customizaveis do navegador */

/* site-header = precisa ter hifen (-) para não conflitar com qualquer outro elemento padrão do HTML. 
Exigencia da especificação */

/* SiteHeader = S maiusculo por questões de convenção */

/* connectedCallback() = roda sozinho quando o navegador encontra a tag. Não é para chamar esse metodo, é um metodo
nativo do Web Components */