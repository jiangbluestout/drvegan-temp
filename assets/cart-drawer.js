class CartDrawer extends HTMLElement {
  constructor() {
    super();
    this._onDocumentToggleClick = this._onDocumentToggleClick.bind(this);
    this._onElementClick = this._onElementClick.bind(this);
    this._onBackdropClick = this._onBackdropClick.bind(this);
  }

  connectedCallback() {
    // One delegated listener on the element for internal close buttons
    this.addEventListener("click", this._onElementClick, { passive: true });

    // Stable external controls
    document.addEventListener("click", this._onDocumentToggleClick, { passive: true });

    // Backdrop might live outside the drawer; delegate at document level
    document.addEventListener("click", this._onBackdropClick, { passive: true });
  }

  disconnectedCallback() {
    this.removeEventListener("click", this._onElementClick);
    document.removeEventListener("click", this._onDocumentToggleClick);
    document.removeEventListener("click", this._onBackdropClick);
  }

  _onDocumentToggleClick(e) {
    // Any element that should open the drawer (e.g. #toggle-cart)
    const toggle = e.target.closest("#toggle-cart");
    if (toggle) this.openDrawer();
  }

  _onBackdropClick(e) {
    const backdrop = e.target.closest("[data-backdrop]");
    if (backdrop) this.closeDrawer();
  }

  _onElementClick(e) {
    // Any element inside the drawer that should close it
    const closeBtn = e.target.closest("[data-cart-drawer]");
    if (closeBtn && this.contains(closeBtn)) {
      this.closeDrawer();
    }
  }

  openDrawer() {
    this.setAttribute("data-active", "");
    if (isMobile()) {
      freezeBody(true);
    } else {
      const backdrop = document.querySelector("[data-backdrop]");
      backdrop?.setAttribute("data-active", "");
    }
  }

  closeDrawer() {
    this.removeAttribute("data-active");
    if (isMobile()) {
      freezeBody(false);
    } else {
      const backdrop = document.querySelector("[data-backdrop]");
      backdrop?.removeAttribute("data-active");
    }
  }
}

customElements.define("cart-drawer", CartDrawer);


if(location.href.includes("pages/sara-cox") || location.href.includes("pages/sarah-parishs-essentials") ) {
  async function refreshCartSections() {
    const sections = [
      'cart-item-count',
      'cart-subtotal',
      'cart-item-list',
      'cart-upsells'
    ];

 
    const res = await fetch(`/cart?sections=cart-item-count,cart-subtotal,cart-item-list,cart-upsells`, {
      credentials: 'same-origin'
    });

    const data = await res.json();

    const parser = new DOMParser();

    sections.forEach(section => {
      const html = data[section];
      if (!html) return;

      const container = document.querySelector(`#${section}`);
      if (!container) return;

      const doc = parser.parseFromString(html, 'text/html');
      const content = doc.body.firstElementChild || doc.body;

      container.innerHTML = content.innerHTML || content.textContent;
    });

    const cartDrawerEl = document.querySelector("cart-drawer");
    if (cartDrawerEl) {
      cartDrawerEl.openDrawer();
    }
  }

  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name && entry.name.includes('/cart/add')) {
          refreshCartSections()
        }
      }
    });

    observer.observe({ entryTypes: ['resource'] });
  }
}