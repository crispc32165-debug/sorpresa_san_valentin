// Crear corazones flotantes
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['🤍', '🤍', '🤍', '🤍', '🤍', '🤍'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 800);
}

// Manejar pantalla de bienvenida
function initWelcomeScreen() {
    const unlockBtn = document.getElementById('unlockBtn');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const mainContent = document.getElementById('mainContent');

    unlockBtn.addEventListener('click', () => {
        welcomeScreen.classList.add('hidden');
        setTimeout(() => {
            mainContent.classList.add('visible');
        }, 300);
    });
}

// Contador de tiempo juntos
function initCounter() {
    // Fecha de inicio: 10 de octubre de 2025
    const startDate = new Date(2025, 9, 10, 0, 0, 0);

    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
    }

    updateCounter();
    setInterval(updateCounter, 60000); // Actualizar cada minuto
}

// Variables globales para la galería
let galleryInitialized = false;
let autoPlayInterval = null;

// Botón de sorpresa para revelar la galería
function initSurpriseButton() {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const gallerySection = document.getElementById('gallerySection');
    const mainContent = document.getElementById('mainContent');

    surpriseBtn.addEventListener('click', () => {
        // Ocultar todo el contenido principal (como cambiar de página)
        mainContent.classList.add('gallery-active');

        // Mostrar la galería en pantalla completa después de un pequeño delay
        setTimeout(() => {
            gallerySection.classList.remove('hidden');
            // Iniciar la galería después de mostrarla
            if (!galleryInitialized) {
                initPhotoGallery();
                initGalleryNavigation();
                galleryInitialized = true;
            }
        }, 500);
    });
}

// Navegación de la galería (Atrás y Fin)
function initGalleryNavigation() {
    const backBtn = document.getElementById('backBtn');
    const finishBtn = document.getElementById('finishBtn');
    const gallerySection = document.getElementById('gallerySection');
    const finalScene = document.getElementById('finalScene');
    const mainContent = document.getElementById('mainContent');

    // Botón Atrás - volver al contenido principal
    backBtn.addEventListener('click', () => {
        gallerySection.classList.add('hidden');
        mainContent.classList.remove('gallery-active');
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    });

    // Botón Fin - ir al poema final
    finishBtn.addEventListener('click', () => {
        gallerySection.classList.add('hidden');
        finalScene.classList.remove('hidden');
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }

        // Inicializar navegación de la escena final
        initFinalSceneNavigation();
    });
}

// Navegación de la escena final
function initFinalSceneNavigation() {
    const backToGalleryBtn = document.getElementById('backToGalleryBtn');
    const closeBtn = document.getElementById('closeBtn');
    const finalScene = document.getElementById('finalScene');
    const gallerySection = document.getElementById('gallerySection');
    const mainContent = document.getElementById('mainContent');

    // Botón Atrás - volver a la galería
    backToGalleryBtn.addEventListener('click', () => {
        finalScene.classList.add('hidden');
        gallerySection.classList.remove('hidden');
    });

    // Botón Inicio - volver al contenido principal
    closeBtn.addEventListener('click', () => {
        finalScene.classList.add('hidden');
        gallerySection.classList.add('hidden');
        mainContent.classList.remove('gallery-active');

        // Scroll suave al inicio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Galería de fotos con carrusel automático
function initPhotoGallery() {
    const slides = document.querySelectorAll('.photo-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('galleryIndicators');

    let currentSlide = 0;

    // Crear indicadores
    slides.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });

    const indicators = document.querySelectorAll('.indicator');

    function updateSlides() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            indicators[index].classList.remove('active');
        });

        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateSlides();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateSlides();
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlides();
        resetAutoPlay();
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000); // Cambia cada 5 segundos
    }

    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // Event listeners para botones
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoPlay();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoPlay();
    });

    // Pausar autoplay cuando se pasa el mouse sobre la galería
    const galleryContainer = document.querySelector('.gallery-container');
    galleryContainer.addEventListener('mouseenter', stopAutoPlay);
    galleryContainer.addEventListener('mouseleave', startAutoPlay);

    // Soporte para swipe en móviles
    let touchStartX = 0;
    let touchEndX = 0;

    galleryContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    galleryContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoPlay();
        }
    }

    // Iniciar autoplay
    startAutoPlay();
}

// Inicializar todo cuando cargue la página
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    initWelcomeScreen();
    initCounter();
    initSurpriseButton();
});

// Efecto de confeti cuando se hace clic en el corazón grande
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const heartBeat = document.querySelector('.heart-beat');
        if (heartBeat) {
            heartBeat.addEventListener('click', () => {
                // Crear efecto de mini-corazones
                for (let i = 0; i < 12; i++) {
                    const miniHeart = document.createElement('div');
                    miniHeart.textContent = '🤍';
                    miniHeart.style.position = 'fixed';
                    miniHeart.style.fontSize = '20px';
                    miniHeart.style.zIndex = '9999';
                    miniHeart.style.pointerEvents = 'none';

                    const rect = heartBeat.getBoundingClientRect();
                    miniHeart.style.left = rect.left + rect.width / 2 + 'px';
                    miniHeart.style.top = rect.top + rect.height / 2 + 'px';

                    document.body.appendChild(miniHeart);

                    const angle = (Math.PI * 2 * i) / 12;
                    const velocity = 100;
                    const vx = Math.cos(angle) * velocity;
                    const vy = Math.sin(angle) * velocity;

                    let pos = {
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2
                    };

                    let opacity = 1;
                    const animation = setInterval(() => {
                        pos.x += vx * 0.016;
                        pos.y += vy * 0.016 + 50 * 0.016;
                        opacity -= 0.02;

                        miniHeart.style.left = pos.x + 'px';
                        miniHeart.style.top = pos.y + 'px';
                        miniHeart.style.opacity = opacity;

                        if (opacity <= 0) {
                            clearInterval(animation);
                            miniHeart.remove();
                        }
                    }, 16);
                }
            });
        }
    }, 1500);
});
