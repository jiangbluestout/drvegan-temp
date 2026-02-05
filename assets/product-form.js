class ProductForm extends HTMLElement {
  constructor() {
    super();
    this.form = this.querySelector("form");
    this.product_name = this.getAttribute("product-name");
    this.max_per_order = this.getAttribute("max-per-order");
    this.variant_id = this.form.querySelector('input[name="id"]');
    this.options = this.form.querySelectorAll('input[name="options"]');
    this.quantity = this.form.querySelector('input[name="quantity"]');
    this.sellingPlan = this.form.querySelector('input[name="selling_plan"]');
    this.quantitySelectors = this.form.querySelectorAll(
      'button[type="button"]',
    );
    this.form.addEventListener("submit", (event) => {
      this.handleSubmit(event);
    });
  }

  connectedCallback() {
    if (this.options.length) {
      this.options.forEach((option) => {
        option.addEventListener("change", (event) => {
          switch (event.target.dataset.change) {
            case "selling_plan":
              this.sellingPlan.value = event.target.value;
              break;
            case "variant":
              this.variant_id.value = event.target.value;
              break;
          }
        });
      });
      this.options[0].checked = true;
      this.options[0].dataset.change === "selling_plan"
        ? (this.sellingPlan.value = this.options[0].value)
        : (this.variant_id.value = this.options[0].value);
    }
    if (this.quantitySelectors.length) {
      this.quantitySelectors.forEach((button) => {
        button.addEventListener("click", (event) => {
          const action = event.target.dataset.action;
          switch (action) {
            case "decrement":
              this.decrementQuantity(event);
              break;
            case "increment":
              this.incrementQuantity(event);
              break;
          }
        });
      });
    }
  }

  decrementQuantity(event) {
    this.quantity.value = parseInt(this.quantity.value) - 1;
    this.changeButtonText();
    event.target.blur();
  }

  incrementQuantity(event) {
    this.quantity.value = parseInt(this.quantity.value) + 1;
    this.changeButtonText();
    event.target.blur();
  }

  async handleSubmit(event) {
    event.preventDefault();
    event.submitter.setAttribute("data-loading", "");
    const formData = new FormData(this.form);
    const response = await fetch(window.Shopify.routes.cart_add_url, {
      method: "POST",
      body: formData,
    });
    const { sections } = await response.json();
    for (const [key, value] of Object.entries(sections)) {
      document.querySelector(`#${key}`).innerHTML =
        new DOMParser().parseFromString(
          value,
          "text/html",
        ).body.firstChild.innerHTML;
    }

    const cartDrawerEl = document.querySelector("cart-drawer");
    if (cartDrawerEl) {
      cartDrawerEl.openDrawer();
    }

    const productCard = this.closest("product-card");
    if (productCard) {
      const closeDialogButton = productCard.querySelector('button[data-action="close-dialog"]');
      if (closeDialogButton) closeDialogButton.click(); // close the popup
    }

    const bannerHtml = `
    <style>
    @media (max-width: 768px) {
      #confirmation-banner {
        display: none;
      }
    }
   </style>
    <div id="confirmation-banner" class="bg-gray-800 rounded-xl shadow-lg max-w-3xl mx-auto fixed max-md:inset-x-4 max-lg:inset-x-6 inset-x-8 max-md:bottom-4 max-lg:bottom-6 bottom-8 flex items-center p-4 z-50 opacity-0 transition-opacity data-[active]:opacity-100">        
      <p class="text-sm font-medium text-white pr-4">
        ${this.product_name} added to basket!
      </p>
      <a href="${window.Shopify.routes.cart_url}" class="ml-auto text-sm font-medium text-teal whitespace-nowrap">View basket</a>
    </div>
    `;

    const banner = document.createElement("div");
    banner.innerHTML = bannerHtml;
    document.body.appendChild(banner);
    setTimeout(() => {
      document
        .querySelector("#confirmation-banner")
        .setAttribute("data-active", "");
    }, 100);
    setTimeout(() => {
      banner.remove();
    }, 2500);
    this.productFormReset(event);
  }

  productFormReset(event) {
   
    if(!this.form.classList.contains('template-electrolytes')) {
      this.form.reset();
    }
    
    event.submitter.removeAttribute("data-loading");
    if (this.max_per_order) {
      event.submitter.disabled = true;
    }
    if(!this.form.classList.contains('template-electrolytes')) {
      if (this.options.length) {
        this.options[0].checked = true;
      }
    }
    this.changeButtonText();
  }

  changeButtonText() {
    this.querySelector("[data-quantity]").innerHTML = this.hasAttribute(
      "subscription-only",
    )
      ? `Subscribe`
      : `Add ${this.quantity.value} to basket`;
    if (this.quantitySelectors.length) {
      if (this.quantity.value === "1") {
        this.quantitySelectors[0].disabled = true;
      } else {
        this.quantitySelectors[0].disabled = false;
      }
    }
  }
}

customElements.define("product-form", ProductForm);
