document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('toggleButton');
    const music = document.getElementById('music');
    const soundIcon = document.getElementById('soundIcon');
    let isPlaying = true;

    function toggleMusic() {
        if (isPlaying) {
            music.pause();
            soundIcon.src = 'shared/Iconos/mute_lila.png';
        } else {
            music.play();
            soundIcon.src = 'shared/Iconos/sonido_lila.png';
        }

        isPlaying = !isPlaying;
    }

    music.volume = 0.7;

    button.addEventListener('click', toggleMusic);

    // 👁️ Pausar y reanudar según visibilidad de la página
    document.addEventListener("visibilitychange", function () {
        if (document.hidden && isPlaying) {
            music.pause();
            soundIcon.src = 'shared/Iconos/mute_lila.png';
            isPlaying = false;
        } else if (!document.hidden && !isPlaying) {
            music.play()
                .then(() => {
                    soundIcon.src = 'shared/Iconos/sonido_lila.png';
                    isPlaying = true;
                })
                .catch((err) => {
                    console.warn("El navegador bloqueó la reproducción automática:", err);
                });
        }
    });
});
