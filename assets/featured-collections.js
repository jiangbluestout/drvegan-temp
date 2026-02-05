class FeaturedCollections extends HTMLElement {
  constructor() {
    super();
    this.tabs = this.querySelectorAll("button[data-tab]");
    this.active_tab = this.querySelector("button[data-tab][data-active]");
    this.tracks = this.querySelectorAll("[data-track]");
    this.active_track = this.querySelector("[data-track][data-active]");
    this.items_to_observe = [
      this.active_track.firstElementChild,
      this.active_track.lastElementChild,
    ];
    this.action_buttons = this.querySelectorAll("button[data-track-action]");
    this.track_offset = this.active_track.firstElementChild.offsetWidth;
    this.offset = 0;

    this.categorySwiper = null; 
  }

  connectedCallback() {
    // this.initObservers();

    // Buttons
    this.action_buttons.forEach((button) => {
      button.addEventListener("click", this.handleClick.bind(this));
    });

    // Tabs
    this.tabs.forEach((tab, index) => {
      tab.addEventListener("click", (event) => this.switchTab(event, index));
    });

    this.initTabSwiper();
  }

  handleClick(event) {
    const { trackAction } = event.target.dataset;
    switch (trackAction) {
      case "prev":
        this.active_track.scrollBy({ left: -this.offset, behavior: "smooth" });
        break;
      case "next":
        this.active_track.scrollBy({ left: this.offset, behavior: "smooth" });
        break;
    }
  }

  switchTab(event, index) {
    if (event.target.dataset.active) return;

    this.items_to_observe = null;
    this.active_tab.removeAttribute("data-active");
    this.active_track.removeAttribute("data-active");

    this.active_tab = this.tabs[index];
    this.active_tab.setAttribute("data-active", "");
    this.active_track = this.tracks[index];
    this.active_track.setAttribute("data-active", "");

    this.items_to_observe = [
      this.active_track.firstElementChild,
      this.active_track.lastElementChild,
    ];

    // this.initObservers();

    this.destroySwiper();
    this.initTabSwiper();
  }

  initObservers() {
    this.items_to_observe.forEach((item, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.action_buttons[index].disabled = true;
              this.offset = this.track_offset - 16;
            } else {
              this.action_buttons[index].disabled = false;
              this.offset = this.track_offset + 16;
            }
          });
        },
        {
          root: this.active_track,
          threshold: 0.5,
        }
      );

      observer.observe(item);
    });
  }

  initTabSwiper() {
    const swiperContainer = this.active_track;
    if (!swiperContainer || !swiperContainer.hasAttribute("js-hb-features-collection-slider")) return;

    if (this.categorySwiper) {
      this.categorySwiper.destroy(true, true);
      this.categorySwiper = null;
    }

    if (swiperContainer.classList.contains("swiper-initialized")) {
      swiperContainer.swiper.update();
      return;
    }

    this.categorySwiper = new Swiper(swiperContainer, {
      slidesPerView: 3,
      spaceBetween: 16,
      loop: false,
      watchSlidesProgress: true,
      draggable: true,
      autoHeight: false,
      watchOverflow: true,
      freeMode: true,
      threshold: 10,
      navigation: {
        nextEl: ".hb-slider-btn-next",
        prevEl: ".hb-slider-btn-previous",
      },
      mousewheel: {
        forceToAxis: true,
      },
      breakpoints: {
        0: { slidesPerView: 1.1 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  destroySwiper() {
    if (this.categorySwiper) {
      this.categorySwiper.destroy(true, true);
      this.categorySwiper = null;
    }
  }
}

customElements.define("featured-collections", FeaturedCollections);
