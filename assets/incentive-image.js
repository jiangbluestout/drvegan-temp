if (!customElements.get("incentive-image")) {
  class IncentiveImage extends HTMLElement {
    constructor() {
      super();
    }

    connectedCallback() {
      if (!isMobile()) {
        this.addEventListener("mouseenter", this.applyHoverStyles.bind(this));
        this.addEventListener("mouseleave", this.removeHoverStyles.bind(this));
      }
    }

    applyHoverStyles() {
      this.querySelector("img").setAttribute(
        "style",
        "filter: invert(20%) sepia(13%) saturate(6519%) hue-rotate(192deg) brightness(88%) contrast(92%);",
      );
    }

    removeHoverStyles() {
      this.querySelector("img").removeAttribute("style");
    }
  }
  customElements.define("incentive-image", IncentiveImage);
}
