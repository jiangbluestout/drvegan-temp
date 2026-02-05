class CaseStudies extends HTMLElement {
  constructor() {
    super();
    this.current = 0;
    this.filters = this.querySelectorAll("[data-filter]");
    this.slides = this.querySelectorAll("[data-slide]");
    this.active_track = this.querySelector(
      "[data-slide][data-active] [data-track]",
    );
    this.active_track_items = Array.from(
      this.querySelectorAll("[data-slide][data-active] [data-slide-item]"),
    );
    this.active_track_buttons = Array.from(
      this.querySelectorAll(
        "[data-slide][data-active] [data-track-controls] button",
      ),
    );
    this.trackItemWidth = this.querySelector("[data-slide-item]").offsetWidth;
  }

  connectedCallback() {
    this.style.setProperty(
      "--slide-item-width",
      `${this.querySelector("[data-slide-item]").clientWidth}px`,
    );
    this.filters.forEach((button, index) => {
      button.addEventListener("click", () => {
        if (this.current == index) {
          return;
        } else {
          this.current = index;
          this.updateFilters(this.current);
          this.updateSlides(this.current);
        }
      });
    });

    this.active_track_buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        index == 0
          ? this.scrollActiveTrack(-this.trackItemWidth)
          : this.scrollActiveTrack(this.trackItemWidth + 12);
      });
    });
  }

  updateSlides(current) {
    this.slides.forEach((slide, index) => {
      if (index == current) {
        slide.setAttribute("data-active", "");
        this.active_track = this.querySelector(
          "[data-slide][data-active] [data-track]",
        );
        this.active_track_items = Array.from(
          this.querySelectorAll("[data-slide][data-active] [data-slide-item]"),
        );
        this.active_track_buttons = Array.from(
          this.querySelectorAll(
            "[data-slide][data-active] [data-track-controls] button",
          ),
        );
        if (this.active_track.scrollWidth > this.active_track.clientWidth) {
          this.active_track_buttons.forEach((button, index) => {
            button.addEventListener("click", () => {
              index == 0
                ? this.scrollActiveTrack(-this.trackItemWidth)
                : this.scrollActiveTrack(this.trackItemWidth + 12);
            });
          });
        } else {
          this.active_track_buttons.forEach((button) => {
            button.classList.add("hidden");
          });
        }
      } else {
        slide.removeAttribute("data-active");
        this.active_track_buttons.forEach((button) => {
          button.removeEventListener("click", () => {
            index == 0
              ? this.scrollActiveTrack(-this.trackItemWidth)
              : this.scrollActiveTrack(this.trackItemWidth + 12);
          });
        });
        this.active_track.scrollLeft = 0;
      }
    });
  }

  updateFilters(current) {
    this.filters.forEach((button, index) => {
      if (index == current) {
        button.setAttribute("data-active", "");
      } else {
        button.removeAttribute("data-active");
      }
    });
  }

  scrollActiveTrack(offset) {
    this.active_track.scrollBy({
      left: offset,
      behavior: "smooth",
    });
  }
}

customElements.define("case-studies", CaseStudies);
