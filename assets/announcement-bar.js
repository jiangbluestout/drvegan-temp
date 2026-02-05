class AnnouncementBar extends HTMLElement {
  constructor() {
    super();
    this.announcements = this.querySelectorAll("p");
    this.current_announcement = 0;
  }

  connectedCallback() {
    
    this.autoPlay();
  }

  autoPlay() {
    const fn = () => {
      this.current_announcement < this.announcements.length - 1
        ? this.current_announcement++
        : (this.current_announcement = 0);
      this.announcements.forEach((announcement, index) => {
        if (index === this.current_announcement) {
          announcement.setAttribute("data-active", "");
        } else {
          announcement.removeAttribute("data-active");
        }
      });
    };
    this.delay = this.getAttribute('data-delay');
    this.interval = setInterval(fn, this.delay);
  }
}

customElements.define("announcement-bar", AnnouncementBar);
