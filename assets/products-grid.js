class ProductsGrid extends HTMLElement {
  constructor() {
    super();
    this.currentPage = 1;
    this.pages = this.dataset.pages;
  }

  connectedCallback() {
    const options = {
      root: null,
      rootMargin: "200px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.fetchData();
        }
      });
    }, options);

    observer.observe(this.parentElement.parentElement.nextElementSibling);
    if (this.currentPage >= this.pages) {
      observer.unobserve(this.parentElement.parentElement.nextElementSibling);
    }
  }

  async fetchData() {
    if (this.currentPage >= this.pages) {
      return;
    }
    this.dataset.loading = true;
    this.currentPage = this.currentPage + 1;
    const url = new URL(window.location.href);
    url.searchParams.set("page", this.currentPage);
    url.searchParams.set("section_id", "collection-products-grid");
    
    try {
      const response = await fetch(url);
      const data = await response.text();
      const parser = new DOMParser();
      const html = parser.parseFromString(data, "text/html");
      const elements = Array.from(
        html.body.firstElementChild.firstElementChild.children
      );
      document.dispatchEvent(new CustomEvent("collection-grid-item:init"));
      this.dataset.loading = false;
      elements.forEach((element, index) => {
        if (index === elements.length - 1) {
          return;
        }
        this.appendChild(element);
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }
}

customElements.define("products-grid", ProductsGrid);
