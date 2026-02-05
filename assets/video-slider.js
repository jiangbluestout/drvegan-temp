customElements.define(
  "video-player",
  class extends HTMLElement {
    constructor() {
      super();
      this.current = null;
      this.video = this.querySelector("video");
      this.videoId = this.getAttribute("video-id");
      this.actionButtons = this.querySelectorAll("[data-video-action]");
      this.track = document.querySelector("video-slider [data-track]");
      this.trackContainer = document.querySelector(
        "video-slider [data-track-container]",
      );
      this.videoSlider = document.querySelector("video-slider");
      if (window.location.hash === `#${this.videoId}`) {
        this.toggleAction("fullscreen");
        freezeBody(true);
      }
    }

    connectedCallback() {
      this.actionButtons.forEach((button) => {
        button.addEventListener("click", () => {
          this.toggleAction(button.dataset.videoAction);
        });
      });

      this.video.addEventListener("click", () => {
        this.toggleAction("playback");
      });
    }

    toggleAction(action) {
      const url = window.location.href;
      switch (action) {
        case "playback":
          if (this.video.paused) {
            this.video.play();
            this.setAttribute("data-playback", "");
          } else {
            this.video.pause();
            this.removeAttribute("data-playback");
          }
          // Pause all <video> elements except for the one that started playing.
          document.querySelectorAll("video").forEach((v) => {
            if (v !== this.video) {
              v.pause();
            }
          });
          break;
        case "mute":
          document.querySelectorAll("video").forEach((v) => {
            if (v !== this.video) {
              v.muted = true;
              v.closest("video-player").setAttribute("data-muted", "false");
            } else {
              v.muted = !v.muted;
              v.closest("video-player").setAttribute("data-muted", v.muted);
            }
          });
          // if (this.video.muted) {
          //   this.video.muted = false;
          //   this.setAttribute("data-muted", "false");
          //   this.videoSlider.setAttribute("data-muted", "false");
          // } else {
          //   this.video.muted = true;
          //   this.setAttribute("data-muted", "true");
          //   this.videoSlider.setAttribute("data-muted", "true");
          // }

          break;
        case "fullscreen":
          this.trackContainer.setAttribute("data-fullscreen", "");
          this.video.scrollIntoView({
            behavior: "instant",
            block: "center",
            inline: "center",
          });
          this.dataset.fullscreen = Boolean(this.dataset.fullscreen);
          if (window.location.hash !== `#${this.videoId}`) {
            const newURL = new URL(`#${this.videoId}`, url);
            window.history.pushState({}, "", newURL.href);
          }
          freezeBody(true);
          break;
      }
    }
  },
);

customElements.define(
  "video-slider",
  class extends HTMLElement {
    static observedAttributes = ["data-muted"];
    constructor() {
      super();
      this.currentVideoIndex = null;
      this.muted = this.getAttribute("data-muted");
      this.track_container = this.querySelector("[data-track-container]");
      this.track_videos = this.querySelector("[data-track-videos]");
      this.first_video = this.track_videos.firstElementChild;
      this.last_video = this.track_videos.lastElementChild;
      this.track_products = this.querySelector("[data-track-products]");
      this.action_buttons = this.querySelectorAll("[data-action]");
    }

    connectedCallback() {
      this.action_buttons.forEach((button) => {
        button.addEventListener("click", this.handleClick.bind(this));
      });

      // const itemsToObserve = [Array.from(this.track_videos.children)[0], Array.from(this.track_videos.children)[Array.from(this.track_videos.children).length - 1]];
      const itemsToObserve = [
        Array.from(this.track_videos.children).at(0),
        Array.from(this.track_videos.children).at(-1),
      ];
      itemsToObserve.map((item, index) => {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                this.action_buttons[index].disabled = true;
              } else {
                this.action_buttons[index].disabled = false;
              }
            });
          },
          { root: this.track_videos, threshold: 0.5 },
        );
        observer.observe(item);
      });

      // const productObserver = new IntersectionObserver(
      //   (entries) => {
      //     entries.forEach((entry) => {
      //       if (entry.isIntersecting) {
      //         const newIndex = Array.from(trackVideos.children).indexOf(entry.target.closest("video-player"));
      //         if(newIndex!==currentVideoIndex){
      //           currentVideoIndex = newIndex;
      //           productObserver.forEach(product=>product.class)
      //         }
      //       }
      //     });
      //   },
      //   { root: this.track_videos, threshold: 0.5 },
      // );

      const productObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const videoIndex = Array.from(this.track_videos.children).indexOf(
              entry.target,
            );

            const product = this.track_products.children[videoIndex];
            if (entry.isIntersecting) {
              this.track_products.style.opacity = product.hasAttribute(
                "data-product",
              )
                ? "100%"
                : "0%";
              product.style.opacity = product.hasAttribute("data-product")
                ? "100%"
                : "0%";
            } else {
              product.style.opacity = "0%";
            }
          });
        },
        { root: this.track_videos, threshold: 0.5 },
      );

      // Observe each video element
      Array.from(this.track_videos.children).forEach((video) => {
        productObserver.observe(video);
      });
    }

    // new IntersectionObserver to show/hide data-track-products

    handleClick(e) {
      const action = e.target.dataset.action;
      switch (action) {
        case "prev":
          this.track_container.dataset.fullscreen != null
            ? this.track_videos.scrollBy({ top: -1, behavior: "smooth" })
            : this.track_videos.scrollBy({ left: -1, behavior: "smooth" });
          // this.updateStateButtons();
          this.resetAllVideos();
          this.stopAllVideos();
          if (this.track_container.dataset.fullscreen != null) {
            this.stopAllVideos();
          }
          if (this_track_container.dataset.fullscreen != null) {
            this.resetAllVideos();
          }
          break;
        case "next":
          this.track_container.dataset.fullscreen != null
            ? this.track_videos.scrollBy({ top: 1, behavior: "smooth" })
            : this.track_videos.scrollBy({ left: 1, behavior: "smooth" });
          // this.updateStateButtons();
          this.stopAllVideos();
          this.resetAllVideos();
          this.muteAllVideos();
          this.unmuteAllVideos();
          if (this.track_container.dataset.fullscreen != null) {
            this.stopAllVideos();
          }
          if (this_track_container.dataset.fullscreen != null) {
            this.resetAllVideos();
          }
          break;
        case "exit-fullscreen":
          const url = window.location.href;
          this.track_container.removeAttribute("data-fullscreen");
          window.history.pushState({}, "", url.split("#")[0]);
          freezeBody(false);
          break;
        case "mute":
          this.muted = !Boolean(this.muted);
          console.log("Mute button clicked");
          this.setAttribute("data-muted", this.muted);
          this.querySelectorAll("video").forEach((video) => {
            video.muted = this.muted;
          });
          break;
      }
    }

    muteAllVideos() {
      this.querySelectorAll("video").forEach((video) => {
        video.muted = true;
        video.closest("video-player").setAttribute("data-muted", "true");
      });
    }

    unmuteAllVideos() {
      this.querySelectorAll("video").forEach((video) => {
        video.muted = false;
        video.closest("video-player").setAttribute("data-muted", "false");
      });
    }

    stopAllVideos() {
      this.querySelectorAll("video").forEach((video) => {
        video.pause();
      });
    }
    resetAllVideos() {
      this.querySelectorAll("video").forEach((video) => {
        video.pause();
        video.currentTime = 0;
      });
    }

    // updateStateButtons() {
    //   if (this.track_container.dataset.fullscreen != null) {
    //     if (this.track_videos.scrollTop === 0) {
    //       this.querySelector("[data-action='prev']").setAttribute("disabled", "");
    //     } else {
    //       this.querySelector("[data-action='prev']").removeAttribute("disabled");
    //     }
    //     if (this.track_videos.scrollTop === this.track_videos.scrollHeight - this.track_videos.clientHeight) {
    //       this.querySelector("[data-action='next']").setAttribute("disabled", "");
    //     } else {
    //       this.querySelector("[data-action='next']").removeAttribute("disabled");
    //     }
    //   } else {
    //     if (this.track_videos.scrollLeft === 0) {
    //       this.querySelector("[data-action='prev']").setAttribute("disabled", "");
    //     } else {
    //       this.querySelector("[data-action='prev']").removeAttribute("disabled");
    //     }
    //     if (this.track_videos.scrollLeft === this.track_videos.scrollWidth - this.track_videos.clientWidth) {
    //       this.querySelector("[data-action='next']").setAttribute("disabled", "");
    //     } else {
    //       this.querySelector("[data-action='next']").removeAttribute("disabled");
    //     }
    //   }

    //   // if (this.currentVideoIndex === 0) {
    //   //   this.querySelector("[data-action='prev']").setAttribute("disabled", "");
    //   // } else {
    //   //   this.querySelector("[data-action='prev']").removeAttribute("disabled");
    //   // }
    //   // if (this.currentVideoIndex === this.track_videos.children.length - 1) {
    //   //   this.querySelector("[data-action='next']").setAttribute("disabled", "");
    //   // } else {
    //   //   this.querySelector("[data-action='next']").removeAttribute("disabled");
    //   // }
    // }
  },
);
