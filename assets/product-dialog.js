class ProductDialog extends HTMLElement {
  constructor() {
    super();
    this.button = this.querySelector("button[data-product-dialog]");
    this.backdrop = document.querySelector("[data-product-dialog-backdrop]");
  }

  connectedCallback() {
    console.log("backdrop", this.backdrop);
    this.button.addEventListener("click", this.handleClick.bind(this));
    this.backdrop.addEventListener("click", this.handleClick.bind(this));
  }

  handleClick() {
    this.removeAttribute("data-active");
    if (!isMobile()) {
      this.backdrop.removeAttribute("data-active", "");
    }
    setTimeout(() => {
      this.remove();
      freezeBody(false);
    }, 300);
  }
}

customElements.define("product-dialog", ProductDialog);
