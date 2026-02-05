class DietProfileResultCard extends HTMLElement {
  constructor() {
    super();
    this.drawer = null;
    this.drawerButton = this.querySelector("[data-action='toggle-drawer']");
    this.drawerCloseButton = this.querySelector("[data-dp-drawer]");
    this.backdrop = null;
  }

  connectedCallback() {
    this.drawer = this.querySelector(".dp-drawer");
    this.backdrop = document.querySelector("[data-backdrop]");
    this.drawerButton.addEventListener("click", this.toggleDrawer.bind(this));
    this.backdrop.addEventListener("click", this.hideDrawer.bind(this));
    this.drawerCloseButton.addEventListener(
      "click",
      this.hideDrawer.bind(this),
    );
  }

  toggleDrawer() {
    // set data-active attribute or remove it
    if (this.drawer.hasAttribute("data-active")) {
      this.drawer.removeAttribute("data-active");
      this.backdrop.removeAttribute("data-active");
      freezeBody(false);
    } else {
      this.drawer.setAttribute("data-active", "");
      this.backdrop.setAttribute("data-active", "");
      freezeBody(true);
    }
  }

  hideDrawer() {
    this.drawer.removeAttribute("data-active");
    this.backdrop.removeAttribute("data-active");
    freezeBody(false);
  }
}

customElements.define("dp-result-card", DietProfileResultCard);
