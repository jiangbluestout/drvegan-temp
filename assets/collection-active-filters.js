class CollectionActiveFilters extends HTMLElement {
  constructor() {
    super();
    this.filters = this.querySelectorAll("button[data-name]");
    this.filtersContainer = document.querySelector(
      "#collection-filters-container",
    );
  }

  connectedCallback() {
    this.filters.forEach((filter) => {
      filter.addEventListener("click", (event) => {
        this.handleClick(event);
      });
    });
  }

  async handleClick(event) {
    const url = new URL(window.location.href);
    url.searchParams.delete(
      event.target.dataset.name,
      event.target.dataset.value,
    );
    !url.searchParams.has("sections") &&
      url.searchParams.append(
        "sections",
        "collection-filters,collection-active-filters,collection-products-grid",
      );
    [
      document.querySelector("#collection-products-grid"),
      // document.querySelector("#collection-active-filters"),
    ].forEach((element) => (element.innerHTML = loader()));
    const response = await fetch(url.href);
    const sections = await response.json();
    for (const [key, value] of Object.entries(sections)) {
      document.querySelector(`#${key}`).outerHTML =
        new DOMParser().parseFromString(
          value,
          "text/html",
        ).body.firstChild.innerHTML;
    }
    document.dispatchEvent(new CustomEvent("collection-grid-item:init"));
    const urlForHistory = new URL(url.href);
    urlForHistory.searchParams.delete("sections");
    window.history.pushState({}, "", urlForHistory);
  }
}

customElements.define("collection-active-filters", CollectionActiveFilters);
