(function () {
    const THEME_KEY = 'consublog-theme';
    const THEME_CONSUMISTA = 'consumista';
    const THEME_CONSCIENTE = 'consciente';

    let isAnimating = false;

    const getSavedTheme = () => localStorage.getItem(THEME_KEY) || THEME_CONSUMISTA;

    const saveTheme = (theme) => {
        localStorage.setItem(THEME_KEY, theme);
    };

    const applyTheme = (theme, skipAnimation = false) => {
        document.documentElement.setAttribute('data-theme', theme);

        if (!skipAnimation) {
            document.body.style.transition = 'background-color 0.4s ease, color 0.4s ease';
        }
    };

    const createOverlay = (className) => {
        const overlay = document.createElement('div');
        overlay.className = `theme-transition-overlay ${className}`;
        document.body.appendChild(overlay);
        return overlay;
    };

    const removeOverlay = (overlay) => {
        if (overlay && overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
    };

    const playTransitionToClean = () =>
        new Promise((resolve) => {
            const overlay = createOverlay('wipe-overlay');

            setTimeout(() => {
                applyTheme(THEME_CONSCIENTE, true);
                saveTheme(THEME_CONSCIENTE);
                animateToConscious();
            }, 1250);

            setTimeout(() => {
                removeOverlay(overlay);
                resolve();
            }, 2500);
        });

    const playTransitionToAd = () =>
        new Promise((resolve) => {
            const overlay = createOverlay('storm-overlay');

            setTimeout(() => {
                applyTheme(THEME_CONSUMISTA, true);
                saveTheme(THEME_CONSUMISTA);
                animateToConsumista();
            }, 2400);

            setTimeout(() => {
                removeOverlay(overlay);
                resolve();
            }, 3600);
        });

    const toggleTheme = async () => {
        if (isAnimating) {
            return;
        }

        isAnimating = true;

        const currentTheme = document.documentElement.getAttribute('data-theme') || THEME_CONSUMISTA;
        const newTheme = currentTheme === THEME_CONSUMISTA ? THEME_CONSCIENTE : THEME_CONSUMISTA;

        try {
            if (newTheme === THEME_CONSCIENTE) {
                await playTransitionToClean();
            } else {
                await playTransitionToAd();
            }
        } catch (error) {
            console.error('Erro durante a transicao:', error);
        } finally {
            isAnimating = false;
        }
    };

    const updatePostImages = (toConsciente) => {
        const postImages = document.querySelectorAll('.post img');

        postImages.forEach((img) => {
            const currentSrc = img.src;

            // Extrai o caminho base e extensão
            const urlObj = new URL(currentSrc);
            const pathname = urlObj.pathname;

            let newPath;

            if (toConsciente) {
                // Se já tem -clr, não faz nada
                if (pathname.includes('-clr')) {
                    return;
                }
                // Adiciona -clr antes da extensão, mantendo o formato original
                newPath = pathname.replace(/(\.[^.]+)$/, '-clr$1');
            } else {
                // Remove -clr se existir, mantendo o formato original
                if (!pathname.includes('-clr')) {
                    return;
                }
                newPath = pathname.replace(/-clr(\.[^.]+)$/, '$1');
            }

            img.src = urlObj.origin + newPath;
        });

        // Atualiza também a imagem principal da página de post (se existir)
        const postPageImage = document.getElementById('post-image');
        if (postPageImage) {
            const currentSrc = postPageImage.src;
            const urlObj = new URL(currentSrc);
            const pathname = urlObj.pathname;

            let newPath;

            if (toConsciente) {
                if (pathname.includes('-clr')) {
                    return;
                }
                // Adiciona -clr antes da extensão, mantendo o formato original
                newPath = pathname.replace(/(\.[^.]+)$/, '-clr$1');
            } else {
                if (!pathname.includes('-clr')) {
                    return;
                }
                // Remove -clr, mantendo o formato original
                newPath = pathname.replace(/-clr(\.[^.]+)$/, '$1');
            }

            postPageImage.src = urlObj.origin + newPath;
        }
    };

    const animateToConscious = () => {
        const ads = document.querySelectorAll('.ad');

        ads.forEach((ad, index) => {
            setTimeout(() => {
                ad.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
                ad.style.opacity = '0';
                ad.style.transform = 'scale(0.3) translateY(40px) rotate(5deg)';
                ad.style.filter = 'blur(4px)';
            }, index * 80);
        });

        setTimeout(() => {
            const posts = document.querySelectorAll('.post');
            posts.forEach((post, index) => {
                setTimeout(() => {
                    post.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    post.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        post.style.transform = 'scale(1)';
                    }, 400);
                }, index * 120);
            });
        }, 500);

        // Atualiza as imagens para o tema consciente
        updatePostImages(true);
    };

    const animateToConsumista = () => {
        const ads = document.querySelectorAll('.ad');

        ads.forEach((ad) => {
            ad.style.opacity = '0';
            ad.style.transform = 'scale(0.3) translateY(-40px) rotate(-5deg)';
            ad.style.filter = 'blur(4px)';
        });

        setTimeout(() => {
            ads.forEach((ad, index) => {
                setTimeout(() => {
                    ad.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
                    ad.style.opacity = '1';
                    ad.style.transform = 'scale(1) translateY(0) rotate(0deg)';
                    ad.style.filter = 'blur(0px)';

                    setTimeout(() => {
                        ad.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            ad.style.transform = 'scale(1)';
                        }, 200);
                    }, 500);
                }, index * 100);
            });
        }, 100);

        // Atualiza as imagens para o tema consumista
        updatePostImages(false);
    };

    const initTheme = () => {
        const savedTheme = getSavedTheme();
        applyTheme(savedTheme);

        // Atualiza as imagens de acordo com o tema inicial
        setTimeout(() => {
            updatePostImages(savedTheme === THEME_CONSCIENTE);
        }, 100);

        const checkButton = setInterval(() => {
            const toggleButton = document.getElementById('theme-toggle');
            if (toggleButton) {
                toggleButton.addEventListener('click', toggleTheme);
                clearInterval(checkButton);
            }
        }, 100);

        setTimeout(() => clearInterval(checkButton), 5000);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }
})();
