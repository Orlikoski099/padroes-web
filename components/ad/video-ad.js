document.addEventListener("DOMContentLoaded", () => {
  const adPlaceholder = document.getElementById("video-ad-placeholder");

  const videos = [
    "/components/ad/videos/video1.mp4",
    "/components/ad/videos/video2.mp4",
    "/components/ad/videos/video3.mp4",
    "/components/ad/videos/video4.mp4",
    "/components/ad/videos/video5.mp4",
  ];

  if (adPlaceholder) {
    const checkThemeAndLoadAd = () => {
      const currentTheme =
        document.documentElement.getAttribute("data-theme") || "consumista";

      if (currentTheme === "consumista") {
        const randomVideo = videos[Math.floor(Math.random() * videos.length)];

        adPlaceholder.innerHTML = `
          <div id="video-ad-overlay">
            <div id="video-ad-box">
              <button id="video-ad-close">X</button>
              <video id="video-ad-video" muted loop autoplay>
                <source src="${randomVideo}" type="video/mp4" />
              </video>
            </div>
          </div>
        `;

        const video = document.getElementById("video-ad-video");
        const closeBtn = document.getElementById("video-ad-close");
        const overlay = document.getElementById("video-ad-overlay");

        if (closeBtn) {
          closeBtn.addEventListener("click", () => {
            if (overlay) overlay.style.display = "none";
          });
        }

        console.log("Anúncio carregado:", randomVideo);
      } else {
        adPlaceholder.innerHTML = "";
      }
    };

    checkThemeAndLoadAd();
  }
});
