// Простой скрипт для гарантированного запуска музыки
(function() {
    console.log('🎵 Music Fix: Инициализация...');

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMusic);
    } else {
        initMusic();
    }

    function initMusic() {
        console.log('🎵 Music Fix: Страница загружена');

        if (!window.audioPlayer) {
            console.log('🎵 Music Fix: Создаю аудио плеер...');
            window.audioPlayer = new AudioPlayer();
        }

        setTimeout(() => {
            if (window.audioPlayer && !window.audioPlayer.isPlaying) {
                console.log('🎵 Music Fix: Автозапуск музыки...');
                window.audioPlayer.play().then(success => {
                    if (!success) {
                        setupClickToPlay();
                    }
                });
            }
        }, 2000);

        function setupClickToPlay() {
            const startOnClick = () => {
                if (window.audioPlayer && !window.audioPlayer.isPlaying) {
                    window.audioPlayer.play();
                    document.removeEventListener('click', startOnClick);
                }
            };
            document.addEventListener('click', startOnClick);
        }

        addManualStartButton();
    }

    function addManualStartButton() {
        if (document.getElementById('musicStartBtn')) return;

        const btn = document.createElement('button');
        btn.id = 'musicStartBtn';
        btn.innerHTML = '🎵 Включить музыку';
        btn.style.cssText = `
            position: fixed;
            bottom: 80px;
            right: 20px;
            background: linear-gradient(135deg, #ff6b93, #ff4d7a);
            color: white;
            border: none;
            border-radius: 25px;
            padding: 10px 20px;
            font-size: 14px;
            cursor: pointer;
            z-index: 9999;
            box-shadow: 0 4px 15px rgba(255, 107, 147, 0.4);
            transition: all 0.3s ease;
        `;

        btn.addEventListener('mouseover', () => {
            btn.style.transform = 'translateY(-2px)';
            btn.style.boxShadow = '0 6px 20px rgba(255, 107, 147, 0.6)';
        });

        btn.addEventListener('mouseout', () => {
            btn.style.transform = 'translateY(0)';
            btn.style.boxShadow = '0 4px 15px rgba(255, 107, 147, 0.4)';
        });

        btn.addEventListener('click', () => {
            if (window.audioPlayer) {
                window.audioPlayer.play();
                btn.style.display = 'none';
            }
        });

        document.body.appendChild(btn);

        setTimeout(() => {
            if (window.audioPlayer && window.audioPlayer.isPlaying) {
                btn.style.display = 'none';
            }
        }, 10000);
    }
})();
