// class ImageSlider extends HTMLElement {
//   constructor() {
//     super();
//     this.track = this.querySelector("[data-track]");
//     this.sliderButtons = this.querySelectorAll("button");
//   }

//   connectedCallback() {
//     this.sliderButtons.forEach((button, index) => {
//       button.addEventListener("click", () => {
//         index === 0 ? this.showPreviousSlide() : this.showNextSlide();
//       });
//     });

//     const itemsToObserve = [
//       Array.from(this.track.children).at(0),
//       Array.from(this.track.children).at(-1),
//     ];

//     itemsToObserve.map((item, index) => {
//       const observer = new IntersectionObserver(
//         (entries) => {
//           entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//               this.sliderButtons[index].disabled = true;
//             } else {
//               this.sliderButtons[index].disabled = false;
//             }
//           });
//         },
//         {
//           root: this.track,
//           threshold: 0.5,
//         },
//       );

//       observer.observe(item);
//     });
//   }

//   showNextSlide() {
//     this.track.scrollBy({
//       left: this.track.firstElementChild.scrollWidth,
//       behavior: "smooth",
//     });
//     this.sliderButtons[0].disabled = false;
//   }

//   showPreviousSlide() {
//     this.track.scrollBy({
//       left: -this.track.firstElementChild.scrollWidth,
//       behavior: "smooth",
//     });
//   }
// }

// customElements.define("image-slider", ImageSlider);

class ImageSlider extends HTMLElement {
  constructor() {
    super();

    // main slider
    this.track = this.querySelector("[data-track]");
    this.prevBtn = this.querySelector(".main-prev");
    this.nextBtn = this.querySelector(".main-next");

    // mobile thumbs
    this.thumbContainer = this.querySelector(".gallery-thumbs");
    this.thumbPrevBtn = this.querySelector(".thumb-prev");
    this.thumbNextBtn = this.querySelector(".thumb-next");

    // desktop gallery
    this.desktopItems = this.querySelectorAll(".desktop-gallery-item");

    // lightbox
    this.lightbox = this.querySelector("[data-lightbox]");
    this.lightboxSlides = this.querySelectorAll(".lightbox-slide");
    this.lightboxPrev = this.querySelector(".lightbox-prev");
    this.lightboxNext = this.querySelector(".lightbox-next");
    this.lightboxClose = this.querySelector(".lightbox-close");

    // state
    this.currentIndex = 0;
    this.isProgrammaticScroll = false;
    this.lightboxIndex = 0;
  }

  connectedCallback() {
    if (!this.track || !this.track.firstElementChild) return;

    const slideWidth = () =>
      this.track.firstElementChild.getBoundingClientRect().width;

    /* ---- first thumb active ---- */
    const firstThumb = this.querySelector(".thumb");
    if (firstThumb) firstThumb.classList.add("active");

    /* ---- mobile thumb click -> scroll main ---- */
    this.querySelectorAll(".thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        this.currentIndex = Number(thumb.dataset.index) || 0;
        this.scrollToIndex(slideWidth());
      });
    });

    /* ---- main slider scroll sync ---- */
    this.track.addEventListener("scroll", () => {
      if (this.isProgrammaticScroll) return;

      const w = slideWidth();
      const index = Math.round(this.track.scrollLeft / w);
      const maxIndex = this.track.children.length - 1;
      const clampedIndex = Math.max(0, Math.min(index, maxIndex));

      if (clampedIndex !== this.currentIndex) {
        this.currentIndex = clampedIndex;
        this.updateActiveThumb(clampedIndex);
        this.scrollThumbsIntoView(clampedIndex);
        this.updateMainArrows();
      }
    });

    /* ---- main arrows ---- */
    if (this.prevBtn) {
      this.prevBtn.addEventListener("click", () => {
        const maxIndex = this.track.children.length - 1;
        this.currentIndex = Math.max(this.currentIndex - 1, 0);
        this.scrollToIndex(slideWidth());
      });
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener("click", () => {
        const maxIndex = this.track.children.length - 1;
        this.currentIndex = Math.min(this.currentIndex + 1, maxIndex);
        this.scrollToIndex(slideWidth());
      });
    }

    /* ---- thumb arrows (mobile) ---- */
    if (this.thumbPrevBtn) {
      this.thumbPrevBtn.addEventListener("click", () => {
        this.goToThumb("prev", slideWidth());
      });
    }

    if (this.thumbNextBtn) {
      this.thumbNextBtn.addEventListener("click", () => {
        this.goToThumb("next", slideWidth());
      });
    }

    /* ---- desktop lightbox ---- */
    this.initDesktopLightbox();

    // initial arrow states
    this.updateMainArrows();
    this.updateThumbArrows();
  }

  /* ==================== LIGHTBOX ==================== */

  initDesktopLightbox() {
    if (!this.lightbox) return;

    // grid image click
    this.desktopItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index) || 0;
        this.openLightbox(idx);
      });
    });

    if (this.lightboxPrev) {
      this.lightboxPrev.addEventListener("click", () => {
        this.changeLightboxSlide(-1);
      });
    }

    if (this.lightboxNext) {
      this.lightboxNext.addEventListener("click", () => {
        this.changeLightboxSlide(1);
      });
    }

    if (this.lightboxClose) {
      this.lightboxClose.addEventListener("click", () => {
        this.closeLightbox();
      });
    }

    // ESC close
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.lightbox.classList.contains("is-open")) {
        this.closeLightbox();
      }
    });

    // click outside white box (background) - optional
    this.lightbox.addEventListener("click", (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });
  }

  openLightbox(index = 0) {
    this.lightboxIndex = index;
    this.updateLightboxSlides();
    this.lightbox.classList.add("is-open");

    // lock scroll
    document.body.style.overflow = "hidden";
  }

  closeLightbox() {
    this.lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  changeLightboxSlide(direction) {
    const max = this.lightboxSlides.length - 1;
    this.lightboxIndex += direction;

    if (this.lightboxIndex < 0) this.lightboxIndex = max;
    if (this.lightboxIndex > max) this.lightboxIndex = 0;

    this.updateLightboxSlides();
  }

  updateLightboxSlides() {
    this.lightboxSlides.forEach((slide) =>
      slide.classList.remove("is-active")
    );
    const active = this.querySelector(
      `.lightbox-slide[data-index="${this.lightboxIndex}"]`
    );
    if (active) active.classList.add("is-active");
  }

  /* ==================== MAIN SLIDER HELPERS ==================== */

  scrollToIndex(width) {
    const maxIndex = this.track.children.length - 1;
    this.currentIndex = Math.max(0, Math.min(this.currentIndex, maxIndex));

    this.isProgrammaticScroll = true;

    this.track.scrollTo({
      left: width * this.currentIndex,
      behavior: "smooth",
    });

    this.updateActiveThumb(this.currentIndex);
    this.scrollThumbsIntoView(this.currentIndex);
    this.updateMainArrows();
    this.updateThumbArrows();

    setTimeout(() => {
      this.isProgrammaticScroll = false;
    }, 350);
  }

  updateMainArrows() {
    const maxIndex = this.track.children.length - 1;
    if (this.prevBtn) this.prevBtn.disabled = this.currentIndex === 0;
    if (this.nextBtn) this.nextBtn.disabled = this.currentIndex === maxIndex;
  }

  updateThumbArrows() {
    const maxIndex = this.track.children.length - 1;
    if (this.thumbPrevBtn)
      this.thumbPrevBtn.disabled = this.currentIndex === 0;
    if (this.thumbNextBtn)
      this.thumbNextBtn.disabled = this.currentIndex === maxIndex;
  }

  updateActiveThumb(index) {
    this.querySelectorAll(".thumb").forEach((t) =>
      t.classList.remove("active")
    );
    const active = this.querySelector(`.thumb[data-index="${index}"]`);
    if (active) active.classList.add("active");
  }

  scrollThumbsIntoView(index) {
    if (!this.thumbContainer) return;
    const active = this.querySelector(`.thumb[data-index="${index}"]`);
    if (!active) return;

    const thumbRect = active.getBoundingClientRect();
    const containerRect = this.thumbContainer.getBoundingClientRect();

    if (thumbRect.left < containerRect.left) {
      this.thumbContainer.scrollBy({
        left: thumbRect.left - containerRect.left - 8,
        behavior: "smooth",
      });
    } else if (thumbRect.right > containerRect.right) {
      this.thumbContainer.scrollBy({
        left: thumbRect.right - containerRect.right + 8,
        behavior: "smooth",
      });
    }
  }

  goToThumb(direction, width) {
    const maxIndex = this.track.children.length - 1;
    if (direction === "next") {
      this.currentIndex = Math.min(this.currentIndex + 1, maxIndex);
    } else {
      this.currentIndex = Math.max(this.currentIndex - 1, 0);
    }
    this.scrollToIndex(width);
  }
}

customElements.define("image-slider", ImageSlider);
