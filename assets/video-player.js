 document.addEventListener('DOMContentLoaded', () => {
  const sliderContainers = document.querySelectorAll('[js-video-slider]');
  sliderContainers.forEach(container => {
    // Select navigation buttons within this slider container
    const nextBtn = container.querySelector('[js-video-section-next-btn]');
    const prevBtn = container.querySelector('[js-video-section-prev-btn]');

    // Initialize Swiper for this specific container
    const swiper = new Swiper(container, {
      slidesPerView: 4,
      spaceBetween: 71,
      navigation: {
        nextEl: nextBtn,
        prevEl: prevBtn,
      },
      breakpoints: {
        0: { slidesPerView: 1.126, spaceBetween: 22 },
        768: { slidesPerView: 2, spaceBetween: 30 },
        991: { slidesPerView: 3, spaceBetween: 30 },
      },
      on: {
        init: function () {
          container.closest('.Page_gut_punch_three_video_new').classList.remove('is-hidden');
        },
      },
    });

    // Select video buttons and videos within this slider container
    const videoButtons = container.querySelectorAll('[js-video-btn]');
    const videos = container.querySelectorAll('.videos');

    videoButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        const videoContainer = button.closest('.Page_gut_punch_three_video_main');
        const currentVideo = videos[index];
        const bar = videoContainer.querySelector('.bar');
        const isPlaying = currentVideo.tagName.toLowerCase() === 'video' ? !currentVideo.paused : false;
        
        // Pause all videos within this slider
        videos.forEach((vid, i) => {
          if (vid.tagName.toLowerCase() === 'video') {
            vid.pause();
            vid.closest('.Page_gut_punch_three_video_main').classList.remove('playing');
            vid.closest('.Page_gut_punch_three_video_main').querySelector('.bar').style.width = '0%';
          } else if (vid.tagName.toLowerCase() === 'iframe' && typeof youtubePlayers !== 'undefined' && youtubePlayers[i]) {
            youtubePlayers[i].pauseVideo();
            vid.closest('.Page_gut_punch_three_video_main').classList.remove('playing');
            vid.closest('.Page_gut_punch_three_video_main').querySelector('.bar').style.width = '0%';
          }
        });

        // Handle video playback for Shopify-hosted videos
        if (currentVideo.tagName.toLowerCase() === 'video') {
          if (isPlaying) {
            currentVideo.pause();
            videoContainer.classList.remove('playing');
          } else {
            currentVideo.play();
            videoContainer.classList.add('playing');
            const updateProgress = () => {
              const progress = (currentVideo.currentTime / currentVideo.duration) * 100;
              bar.style.width = `${progress}%`;
              if (!currentVideo.paused && !currentVideo.ended) {
                requestAnimationFrame(updateProgress);
              } else if (currentVideo.ended) {
                bar.style.width = '0%';
                videoContainer.classList.remove('playing');
              }
            };
            requestAnimationFrame(updateProgress);
          }
        } 
        // Handle YouTube videos
        else if (currentVideo.tagName.toLowerCase() === 'iframe') {
          videoContainer.classList.add('playing');
          // Note: YouTube player logic requires additional setup (see below)
          if (typeof youtubePlayers !== 'undefined' && youtubePlayers[index]) {
            youtubePlayers[index].playVideo();
          }
        }
      });
    });
  });
});