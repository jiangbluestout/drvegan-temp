class BlogTags extends HTMLElement {
  constructor() {
    super();
    this.tags = this.querySelectorAll("button");
    this.url = new URL(window.location.href);
    this.timeout = null;
  }

  connectedCallback() {
    this.tags.forEach((tag) => {
      tag.addEventListener("click", (event) => {
        this.handleChange(event);
      });
    });
    // [this.container, ...this.containerDetails].forEach((element) => {
    //   element.addEventListener("toggle", this.handleToggle.bind(this));
    // });
  }

  handleChange(event) {
    console.log(event.target.innerText);
    // clearTimeout(this.timeout);
    // if (event.target.checked) {
    //   this.url.searchParams.append(event.target.name, event.target.value);
    // } else {
    //   this.url.searchParams.delete(event.target.name, event.target.value);
    // }
    // this.timeout = setTimeout(() => {
    //   if (!this.url.searchParams.has("section_id")) {
    //     this.url.searchParams.append("section_id", "collection-products-grid");
    //   }
    //   const dynamicElement = document.querySelector(
    //     "#collection-products-grid"
    //   );
    //   dynamicElement.innerHTML = loader;
    //   fetch(this.url.href).then((response) => {
    //     response.text().then((data) => {
    //       const parser = new DOMParser();
    //       const html = parser.parseFromString(data, "text/html");
    //       document.querySelector("#collection-products-grid").outerHTML =
    //         html.body.firstElementChild.innerHTML;
    //     });
    //   });
    //   const urlForHistory = new URL(this.url);
    //   urlForHistory.searchParams.delete("section_id");
    //   window.history.pushState({}, "", urlForHistory);
    // }, 750);
  }
}

customElements.define("blog-tags", BlogTags);


document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("articles-pagination");
  if (!container) return;

  let nextUrl = container.dataset.nextUrl;
  let loading = false;

  const loader = container.querySelector(".blog-loader");

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      loadMore();
    }
  }, { rootMargin: "400px" });

  if (loader) observer.observe(loader);

  async function loadMore() {
    if (!nextUrl || loading) return;
    loading = true;

    try {
      const res = await fetch(nextUrl);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");

      const newContainer = doc.querySelector("#articles-pagination");
      if (!newContainer) return;

      const newArticles = newContainer.querySelectorAll("articles-grid > *");

      const grid = document.querySelector("articles-grid");
      newArticles.forEach(el => grid.appendChild(el));

      nextUrl = newContainer.dataset.nextUrl;

      if (!nextUrl && loader) {
        observer.disconnect();
        loader.remove();
      }
    } catch (e) {
      console.error("Blog pagination error", e);
    }

    loading = false;
  }
});
