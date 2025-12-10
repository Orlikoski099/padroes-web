document.addEventListener("DOMContentLoaded", () => {
  const adPlaceholder = document.getElementById("video-ad-placeholder");

  const videos = [
    "/assets/videos/video1.mp4",
    "/assets/videos/video2.mp4",
    "/assets/videos/video3.mp4",
    "/assets/videos/video4.mp4",
    "/assets/videos/video5.mp4",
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

        // Bloqueia o scroll da página
        document.body.style.overflow = "hidden";

        let clickCount = 0;

        if (closeBtn) {
          // Desabilita o botão inicialmente
          closeBtn.disabled = true;
          closeBtn.style.opacity = "0.5";
          closeBtn.style.cursor = "not-allowed";

          // Contador regressivo de 5 segundos
          let countdown = 5;
          closeBtn.textContent = countdown;

          const countdownInterval = setInterval(() => {
            countdown--;
            closeBtn.textContent = countdown;

            if (countdown === 0) {
              clearInterval(countdownInterval);
              closeBtn.textContent = "X";
              closeBtn.disabled = false;
              closeBtn.style.opacity = "1";
              closeBtn.style.cursor = "pointer";
            }
          }, 1000);

          closeBtn.addEventListener("click", () => {
            if (closeBtn.disabled) return;

            clickCount++;

            if (clickCount === 1) {
              // Primeiro clique: abre nova aba irritante
              window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank");
            } else if (clickCount >= 2) {
              // Segundo clique: finalmente fecha
              if (overlay) {
                overlay.style.display = "none";
                // Libera o scroll da página
                document.body.style.overflow = "";
              }
            }
          });
        }

        console.log("Anúncio carregado:", randomVideo);
      } else {
        adPlaceholder.innerHTML = "";
        // Libera o scroll se mudar para tema consciente
        document.body.style.overflow = "";
      }
    };

    checkThemeAndLoadAd();
  }
});
