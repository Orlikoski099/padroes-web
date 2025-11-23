// Sistema de alternância de temas: Consumista vs Consciente
(function () {
    const THEME_KEY = 'consublog-theme';
    const THEME_CONSUMISTA = 'consumista';
    const THEME_CONSCIENTE = 'consciente';

    let isAnimating = false; // Debounce para evitar animações simultâneas

    // Obtém o tema salvo ou usa o padrão (consumista)
    function getSavedTheme() {
        return localStorage.getItem(THEME_KEY) || THEME_CONSUMISTA;
    }

    // Salva o tema no localStorage
    function saveTheme(theme) {
        localStorage.setItem(THEME_KEY, theme);
    }

    // Aplica o tema no documento
    function applyTheme(theme, skipAnimation = false) {
        document.documentElement.setAttribute('data-theme', theme);

        if (!skipAnimation) {
            // Adiciona animação suave ao alternar
            document.body.style.transition = 'background-color 0.4s ease, color 0.4s ease';
        }

        console.log(`✨ Tema ${theme === THEME_CONSCIENTE ? 'Consciente 🌱' : 'Consumista 💸'} ativado!`);
    }

    // Cria e remove o overlay de transição
    function createOverlay(className) {
        const overlay = document.createElement('div');
        overlay.className = `theme-transition-overlay ${className}`;
        document.body.appendChild(overlay);
        return overlay;
    }

    function removeOverlay(overlay) {
        if (overlay && overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
    }

    // ANIMAÇÃO "LIMPA TELA" - AD → CLEAN (Transição para Consciente)
    function playTransitionToClean() {
        return new Promise((resolve) => {
            console.log('🧹 Iniciando transição "Limpa Tela"...');

            const overlay = createOverlay('wipe-overlay');

            // Troca o tema na metade da animação (quando o rodo está no centro)
            setTimeout(() => {
                applyTheme(THEME_CONSCIENTE, true);
                saveTheme(THEME_CONSCIENTE);
                animateToConscious(); // Animação dos ads desaparecendo
            }, 1250); // 50% de 2500ms

            // Remove o overlay quando a animação terminar
            setTimeout(() => {
                removeOverlay(overlay);
                resolve();
            }, 2500);
        });
    }

    // ANIMAÇÃO "TEMPESTADE" - CLEAN → AD (Transição para Consumista)
    function playTransitionToAd() {
        return new Promise((resolve) => {
            console.log('🌩️ Iniciando transição "Tempestade v3"...');

            const overlay = createOverlay('storm-overlay');

            /* 
             * 🌩️ MOMENTO IDEAL PARA TROCAR O TEMA
             * A nova animação tem 3.5s, e o apagão total ocorre aos ~80% (~2800ms).
             * Esse é o momento exato em que NADA do conteúdo fica visível.
             */
            setTimeout(() => {
                applyTheme(THEME_CONSUMISTA, true);
                saveTheme(THEME_CONSUMISTA);
                animateToConsumista(); // Restaurar sidebars, ads, etc.
            }, 2400); // <-- MOMENTO PERFEITO

            /*
             * 🔚 Remoção final do overlay
             * A animação total é 3500ms, então removemos após ela finalizar.
             */
            setTimeout(() => {
                removeOverlay(overlay);
                resolve();
            }, 3600);
        });
    }

    // Alterna entre os temas com as novas animações
    async function toggleTheme() {
        // Evita múltiplas animações simultâneas
        if (isAnimating) {
            console.log('⏳ Aguarde a animação atual terminar...');
            return;
        }

        isAnimating = true;

        const currentTheme = document.documentElement.getAttribute('data-theme') || THEME_CONSUMISTA;
        const newTheme = currentTheme === THEME_CONSUMISTA ? THEME_CONSCIENTE : THEME_CONSUMISTA;

        try {
            // Escolhe a animação baseada no tema de destino
            if (newTheme === THEME_CONSCIENTE) {
                await playTransitionToClean();
            } else {
                await playTransitionToAd();
            }
        } catch (error) {
            console.error('Erro durante a transição:', error);
        } finally {
            isAnimating = false;
        }
    }

    // Animação dramática quando muda para consciente
    function animateToConscious() {
        // Fade out DRAMÁTICO dos ads - DESAPARECENDO
        const ads = document.querySelectorAll('.ad');
        const sidebars = document.querySelectorAll('.sidebar');

        ads.forEach((ad, index) => {
            setTimeout(() => {
                ad.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
                ad.style.opacity = '0';
                ad.style.transform = 'scale(0.3) translateY(40px) rotate(5deg)';
                ad.style.filter = 'blur(4px)';
            }, index * 80);
        });

        // Animação de "respiração" e expansão nos posts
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

        console.log('🌱 Modo Consciente: Ads ELIMINADOS! Experiência limpa ativada!');
    }

    // Animação DRAMÁTICA quando volta para consumista
    function animateToConsumista() {
        // Preparação: reseta os estilos inline que podem estar aplicados
        const ads = document.querySelectorAll('.ad');

        // Primeiro, coloca os ads em estado inicial invisível
        ads.forEach((ad) => {
            ad.style.opacity = '0';
            ad.style.transform = 'scale(0.3) translateY(-40px) rotate(-5deg)';
            ad.style.filter = 'blur(4px)';
        });

        // Depois, faz eles "pularem" de volta com efeito dramático
        setTimeout(() => {
            ads.forEach((ad, index) => {
                setTimeout(() => {
                    ad.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
                    ad.style.opacity = '1';
                    ad.style.transform = 'scale(1) translateY(0) rotate(0deg)';
                    ad.style.filter = 'blur(0px)';

                    // Efeito de "pulse" ao aparecer
                    setTimeout(() => {
                        ad.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            ad.style.transform = 'scale(1)';
                        }, 200);
                    }, 500);
                }, index * 100);
            });
        }, 100);

        console.log('💸 Modo Consumista: Os anúncios voltaram com FORÇA!');
    }

    // Inicializa o tema quando o DOM estiver pronto
    function initTheme() {
        const savedTheme = getSavedTheme();
        applyTheme(savedTheme);

        // Aguarda o header ser carregado e adiciona o evento no botão
        const checkButton = setInterval(() => {
            const toggleButton = document.getElementById('theme-toggle');
            if (toggleButton) {
                toggleButton.addEventListener('click', toggleTheme);
                clearInterval(checkButton);
                console.log('🎨 Sistema de temas inicializado!');
            }
        }, 100);

        // Limpa o intervalo após 5 segundos se não encontrar o botão
        setTimeout(() => clearInterval(checkButton), 5000);
    }

    // Executa quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTheme);
    } else {
        initTheme();
    }
})();
