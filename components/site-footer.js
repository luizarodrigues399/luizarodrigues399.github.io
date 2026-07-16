class SiteFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = ` 
        <footer>
          <div class="container d-flex align-items-center p-2">
              <div class="politica-privacidade">
                  <img alt="logo" class="icone-politica-privacidade" src="./img/politica-privacidade.png"> 
                  <a href='https://www.linkedin.com/in/luizarodrigues399' class="fw-bold">Política de privacidade</a>
              </div>
              <hr class="d-none d-lg-block vertical">
          
              <p class="m-0 text-center">Luiza Rodrigues @ 2026 Todos os direitos reservados</p>
          </div>
      </footer>
       `;
    }
}

customElements.define('site-footer', SiteFooter);