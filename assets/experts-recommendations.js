
customElements.define(
  'experts-recommendations',
  class extends HTMLElement {
    constructor() {
      super();
      this.current_slide = 0;
      this.track_reviews = this.querySelector('[slide-track-reviews]');
      this.slides = this.querySelectorAll('[slide-card-reviews]');
      this.slideCardWidth = this.querySelector('[slide-card-reviews]').offsetWidth;
      this.button_next_reviews = this.querySelector('[next-review]');
      this.button_prev_reviews = this.querySelector('[prev-review]');
    }


    connectedCallback() {
      this.track_reviews.addEventListener('scroll', () => {
        if (this.track_reviews.scrollLeft > 0) {
          this.button_prev_reviews.removeAttribute('disabled');
        } else {
          this.button_prev_reviews.setAttribute('disabled', '');
        }
      })

      this.track_reviews.addEventListener('scroll', () => {
        if (this.track_reviews.scrollLeft + this.track_reviews.offsetWidth >= this.track_reviews.scrollWidth) {
          this.button_next_reviews.setAttribute('disabled', '');
        } else {
          this.button_next_reviews.removeAttribute('disabled');
        }
      })

      this.button_prev_reviews.addEventListener('click', () =>
        this.track_reviews.scrollBy({ left: -(this.slideCardWidth + 12), behavior: 'smooth' })
      )

      this.button_next_reviews.addEventListener('click', () =>
        this.track_reviews.scrollBy({ left: this.slideCardWidth + 12, behavior: 'smooth' })
      )
    }
  })