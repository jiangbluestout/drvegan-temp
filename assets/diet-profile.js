class DietProfile extends HTMLElement {
  constructor() {
    super();
    this.activeTab = 0;
    this.tabs = this.querySelectorAll("[data-tabs] button");
    this.tabContents = this.querySelectorAll("[data-tab-content]");
  }

  connectedCallback() {
    this.tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        this.activeTab = index;
        this.updateTabs();
      });
    });
  }

  updateTabs() {
    this.tabs.forEach((tab, index) => {
      if (index === this.activeTab) {
        tab.setAttribute("data-active", "");
      } else {
        tab.removeAttribute("data-active");
      }
    });

    this.tabContents.forEach((content, index) => {
      if (index === this.activeTab) {
        content.setAttribute("data-active", "");
      } else {
        content.removeAttribute("data-active");
      }
    });
  }
}

customElements.define("diet-profile", DietProfile);
