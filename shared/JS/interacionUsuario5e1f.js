// scrollHint.js (robusto, no muere al recargar)
(() => {
  function setup() {
    const scrollHintEl = document.getElementById("scroll-hint");
    if (!scrollHintEl) return;

    // Reset duro por si el navegador restaura estado (bfcache) o quedó visible
    scrollHintEl.classList.remove("visible");

    let timerScrollHint = null;
    let armado = false;      // ya programado
    let mostrado = false;    // ya visible

    function desengancharOcultado() {
      window.removeEventListener("scroll", ocultar);
      window.removeEventListener("wheel", ocultar);
      window.removeEventListener("touchmove", ocultar);
    }

    function engancharOcultado() {
      // solo gestos de “deslizar”
      window.addEventListener("scroll", ocultar, { passive: true });
      window.addEventListener("wheel", ocultar, { passive: true });
      window.addEventListener("touchmove", ocultar, { passive: true });
    }

    function iniciar() {
      if (armado) return;
      armado = true;

      clearTimeout(timerScrollHint);
      timerScrollHint = setTimeout(() => {
        scrollHintEl.classList.add("visible");
        mostrado = true;
        engancharOcultado();
      }, 9000);
    }

    function ocultar() {
      if (!mostrado) return;
      scrollHintEl.classList.remove("visible");
      clearTimeout(timerScrollHint);
      desengancharOcultado();
    }

    // ✅ Delegación: detecta click/touch en cualquier #sello aunque se reemplace
    function detectarApertura(e) {
      const target = e.target;
      if (!target) return;

      const sello = target.closest && target.closest("#sello");
      if (sello) iniciar();
    }

    document.addEventListener("click", detectarApertura, { passive: true });
    document.addEventListener("touchstart", detectarApertura, { passive: true });

    // =========================
    // HINT "TOCA PARA ABRIR" (tu lógica, pero sin colisiones)
    // =========================
    const hintAbrirEl = document.querySelector(".sello-hint");
    const sobreEl = document.getElementById("sobre");
    let timerHintAbrir = null;

    function mostrarHintAbrir() {
      if (!hintAbrirEl) return;
      hintAbrirEl.classList.add("visible");
    }

    function ocultarHintAbrir() {
      if (!hintAbrirEl) return;
      hintAbrirEl.classList.remove("visible");
      clearTimeout(timerHintAbrir);
    }

    timerHintAbrir = setTimeout(mostrarHintAbrir, 5000);

    if (sobreEl) {
      ["click", "touchstart", "mousemove", "scroll"].forEach(evt => {
        sobreEl.addEventListener(evt, ocultarHintAbrir, { once: true, passive: true });
      });
    }
  }

  // Corre en carga normal
  document.addEventListener("DOMContentLoaded", setup);

  // ✅ IMPORTANTE: si el navegador usa bfcache (volver/adelante), re-inicializa
  window.addEventListener("pageshow", (e) => {
    // e.persisted = true cuando viene de bfcache
    setup();
  });
})();
