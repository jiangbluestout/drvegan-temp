class CollectionFilters extends HTMLElement {
  constructor() {
    super();
    this.url = new URL(location.href);
    this.timeout = null;
    this.filters = this.querySelectorAll("input[type=checkbox]");
    this.closeBtn = this.querySelector("button[data-filters-drawer]");
  }

  connectedCallback() {
    // 1) restore any checked filters from the URL
    const params = new URLSearchParams(this.url.search);
    this.filters.forEach(f => {
      f.checked = params.getAll(f.name).includes(f.value);
      f.addEventListener("change", e => this.handleChange(e));
    });

    // 2) wire up the "close filters" button
    this.closeBtn?.addEventListener("click", () => {
      this.removeAttribute("data-active");
      typeof freezeBody === "function" && freezeBody(false);
    });

  }

  isFilterActive() {
    return Array.from(this.filters).some(f => f.checked);
  }

  stopAjaxinate() {
    if (typeof window.Ajaxinate !== "function") return;
    // destroy existing instances
    window.Ajaxinate.instances?.forEach(i => i?.destroy?.());
    window.Ajaxinate.instances = [];
    // swap out container to clear old listeners
    const container = document.querySelector("#collection-products-grid");
    if (container) {
      const clone = container.cloneNode(true);
      container.parentNode.replaceChild(clone, container);
    }
  }

  handleChange(e) {
    clearTimeout(this.timeout);
    const { name, value, checked } = e.target;

    // rebuild our URLSearchParams for this filter
    this.url = new URL(location.href);
    if (checked) {
      this.url.searchParams.append(name, value);
    } else {
      // remove just that one value
      const remaining = this.url.searchParams.getAll(name).filter(v => v !== value);
      this.url.searchParams.delete(name);
      remaining.forEach(v => this.url.searchParams.append(name, v));
    }

    // debounce the fetch by 500ms
    this.timeout = setTimeout(async () => {
      const grid = document.querySelector("#collection-products-grid");
      if (!grid) return;

      // show a spinner
      grid.innerHTML = `
        <div class="flex items-center gap-1.5">
          <svg class="animate-spin size-4 text-teal" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 
                 7.962 0 014 12H0c0 3.042 1.135 5.824 3 
                 7.938l3-2.647z">
            </path>
          </svg>
          <p>Loading...</p>
        </div>`;

      try {
        const res = await fetch(this.url.href, {
          headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const newGrid = doc.querySelector("#collection-products-grid");

        grid.innerHTML = newGrid?.innerHTML || "<p>No products found.</p>";
        document.dispatchEvent(new CustomEvent("collection-grid-item:init"));

        // tear down any old Ajaxinate and spin up a fresh one
        this.stopAjaxinate();
        if (window.Ajaxinate) {
          new window.Ajaxinate({
            container: "#collection-products-grid",
            pagination: "#AjaxinatePagination",
            method: "scroll"
          });
        }

        // update URL without a full reload
        history.pushState({}, "", this.url.href);
      } catch (err) {
        console.error(err);
        grid.innerHTML = "<p>Error loading products.</p>";
      }
    }, 500);
  }
}

customElements.define("collection-filters", CollectionFilters);
