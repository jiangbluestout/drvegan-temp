class AddressForm extends HTMLElement {
  constructor() {
    super();
    this.address = this.querySelector("[data-address]");
    this.form = this.querySelector("[data-form]");
    this.editButton = this.querySelector('[data-action="edit"]');
    this.cancelButton = this.querySelector('[data-action="cancel"]');
  }

  connectedCallback() {
    this.editButton.addEventListener("click", () => {
      this.showEditForm();
    });
    this.cancelButton.addEventListener("click", (e) => {
      this.hideEditForm(e);
    });
  }

  showEditForm() {
    this.address.setAttribute("data-active", "");
    this.form.setAttribute("data-active", "");
  }

  hideEditForm(e) {
    e.preventDefault();
    this.address.removeAttribute("data-active");
    this.form.removeAttribute("data-active");
  }
}

customElements.define("address-form", AddressForm);
