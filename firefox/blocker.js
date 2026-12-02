(function() {
  'use strict';

  const SCROLL_LIMIT = window.innerHeight; // Une page = hauteur de la fenêtre
  let totalScrolled = 0;
  let isBlocked = false;
  let lastScrollY = window.scrollY;

  function createBlockOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'doom-scroll-blocker';
    overlay.innerHTML = `
      <div class="dsb-content">
        <h1>Stop!</h1>
        <p>Tu as assez scrollé sur LinkedIn.</p>
        <p>Retourne bosser ou fais une pause.</p>
        <button id="dsb-continue" class="dsb-btn dsb-btn-secondary">Continuer quand même (5 min)</button>
        <button id="dsb-close" class="dsb-btn dsb-btn-primary">Fermer LinkedIn</button>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById('dsb-close').addEventListener('click', () => {
      window.close();
      // Si window.close() ne fonctionne pas (onglet ouvert manuellement)
      window.location.href = 'about:blank';
    });

    document.getElementById('dsb-continue').addEventListener('click', () => {
      overlay.remove();
      isBlocked = false;
      totalScrolled = 0;
      lastScrollY = window.scrollY;
      // Re-bloquer après 5 minutes
      setTimeout(() => {
        totalScrolled = SCROLL_LIMIT + 1;
        blockScrolling();
      }, 5 * 60 * 1000);
    });
  }

  function blockScrolling() {
    if (isBlocked) return;
    isBlocked = true;
    createBlockOverlay();
  }

  function handleScroll() {
    if (isBlocked) return;

    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - lastScrollY;

    // On compte seulement le scroll vers le bas
    if (scrollDelta > 0) {
      totalScrolled += scrollDelta;
    }

    lastScrollY = currentScrollY;

    if (totalScrolled >= SCROLL_LIMIT) {
      blockScrolling();
    }
  }

  // Attendre que la page soit complètement chargée
  if (document.readyState === 'complete') {
    window.addEventListener('scroll', handleScroll, { passive: true });
  } else {
    window.addEventListener('load', () => {
      window.addEventListener('scroll', handleScroll, { passive: true });
    });
  }

  console.log('[LinkedIn Doom Scroll Blocker] Activé - Limite: ' + SCROLL_LIMIT + 'px');
})();
