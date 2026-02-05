class ProductModal extends HTMLElement {
  constructor() {
    super();
    this.modalButtons = document.querySelectorAll('[data-product-modal]');
    this.modalBackdrop = document.querySelector('[data-backdrop]');
  }

  connectedCallback() {
    // this.modalButton.addEventListener('click', this.openModal.bind(this));
    this.modalButtons.forEach((button, index) => {
      index === 0 
      ? button.addEventListener('click', this.openModal.bind(this))
      : button.addEventListener('click', this.closeModal.bind(this));
    });

    this.modalBackdrop.addEventListener('click', this.closeModal.bind(this));
  }

  openModal(event) {
    console.log(event);
    this.setAttribute('data-active', "");
    this.modalBackdrop.setAttribute('data-active', "");
    freezeBody(true);
  }

  closeModal() {
    this.removeAttribute('data-active');
    this.modalBackdrop.removeAttribute('data-active');
    freezeBody(false);
  }
}

customElements.define('product-modal', ProductModal);