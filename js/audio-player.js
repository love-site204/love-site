// Улучшенный аудио плеер с гарантированным автовоспроизведением
class AudioPlayer {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.currentTime = 0;
        this.volume = 0.6; // Начальная громкость 60%
        this.initialized = false;
        this.userInteracted = false;
        this.init();
    }

    init() {
        console.log('🎵 Инициализация аудио плеера...');

        this.audio = new Audio();
        this.setupAudioSource();
        this.audio.volume = this.volume;
        this.audio.loop = true;
        this.audio.preload = 'auto';

        this.setupAudioEvents();
        this.restoreState();
        this.createPlayerUI();

        setTimeout(() => this.tryAutoplay(), 1000);
        this.setupInteractionListeners();
    }

    setupAudioSource() {
        this.audio.src = 'music/background.mp3';
        fetch(this.audio.src).then(response => {
            if (!response.ok) throw new Error('Локальный файл не найден');
        }).catch(() => {
            console.log('🎵 Использую онлайн музыку...');
            this.audio.src = 'https://assets.mixkit.co/music/preview/mixkit-romantic-sunset-687.mp3';
        });
    }

    setupAudioEvents() {
        this.audio.addEventListener('canplay', () => {
            console.log('✅ Аудио готово к воспроизведению');
            this.initialized = true;
        });

        this.audio.addEventListener('error', (e) => {
            console.error('❌ Ошибка загрузки аудио:', e);
            this.audio.src = 'https://assets.mixkit.co/music/preview/mixkit-romantic-sunset-687.mp3';
        });

        this.audio.addEventListener('timeupdate', () => {
            this.currentTime = this.audio.currentTime;
            if (Math.floor(this.currentTime) % 5 === 0) {
                this.saveState();
            }
        });

        this.audio.addEventListener('play', () => {
            this.isPlaying = true;
            this.updateUI();
        });

        this.audio.addEventListener('pause', () => {
            this.isPlaying = false;
            this.updateUI();
        });
    }

    createPlayerUI() {
        const oldPlayer = document.getElementById('audioPlayerContainer');
        if (oldPlayer) oldPlayer.remove();

        const player = document.createElement('div');
        player.id = 'audioPlayerContainer';
        player.className = 'audio-player';
        player.innerHTML = `
            <button class="audio-control" id="playPauseBtn" title="Пауза">
                <i class="fas fa-pause"></i>
            </button>
            <div class="volume-control" id="volumeControl" title="Громкость: ${Math.round(this.volume * 100)}%">
                <div class="volume-slider" id="volumeSlider"></div>
            </div>
            <div class="audio-info" title="Фоновая музыка">
                <i class="fas fa-music"></i>
            </div>
        `;

        document.body.appendChild(player);

        const playPauseBtn = document.getElementById('playPauseBtn');
        playPauseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePlay();
        });

        const volumeControl = document.getElementById('volumeControl');
        volumeControl.addEventListener('click', (e) => {
            e.stopPropagation();
            const rect = volumeControl.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(1, x / rect.width));

            this.setVolume(percentage);
            volumeControl.title = `Громкость: ${Math.round(this.volume * 100)}%`;
        });

        this.updateUI();
    }

    setupInteractionListeners() {
        const handleUserInteraction = () => {
            if (!this.userInteracted) {
                this.userInteracted = true;
                if (!this.isPlaying && this.initialized) {
                    this.play();
                }
            }
        };

        ['click', 'touchstart', 'keydown', 'mousemove', 'scroll'].forEach(event => {
            document.addEventListener(event, handleUserInteraction, {
                once: true,
                passive: true
            });
        });
    }

    tryAutoplay() {
        if (!this.initialized) {
            setTimeout(() => this.tryAutoplay(), 500);
            return;
        }

        if (!this.isPlaying) {
            this.play();
        }
    }

    play() {
        return new Promise((resolve) => {
            if (!this.audio || !this.initialized) {
                resolve(false);
                return;
            }

            if (this.currentTime > 0) {
                this.audio.currentTime = this.currentTime;
            }

            const playPromise = this.audio.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.isPlaying = true;
                    this.updateUI();
                    resolve(true);
                }).catch(() => {
                    this.isPlaying = false;
                    this.updateUI();
                    resolve(false);
                });
            } else {
                this.audio.play();
                this.isPlaying = true;
                this.updateUI();
                resolve(true);
            }
        });
    }

    pause() {
        if (this.audio && this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
            this.updateUI();
            return true;
        }
        return false;
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
        this.saveState();
    }

    setVolume(volume) {
        const newVolume = Math.max(0, Math.min(1, volume));
        this.volume = newVolume;
        if (this.audio) this.audio.volume = newVolume;
        this.updateVolumeSlider();
        localStorage.setItem('romanticSiteVolume', newVolume);
    }

    updateUI() {
        const btn = document.getElementById('playPauseBtn');
        if (!btn) return;

        const icon = btn.querySelector('i');
        if (!icon) return;

        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
            btn.title = 'Пауза';
            btn.style.background = 'linear-gradient(135deg, #ff6b93, #ff4d7a)';
        } else {
            icon.className = 'fas fa-play';
            btn.title = 'Воспроизвести';
            btn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        }

        this.updateVolumeSlider();
    }

    updateVolumeSlider() {
        const slider = document.getElementById('volumeSlider');
        const control = document.getElementById('volumeControl');

        if (slider) {
            slider.style.width = `${this.volume * 100}%`;

            if (this.volume === 0) {
                slider.style.background = '#ccc';
            } else if (this.volume < 0.3) {
                slider.style.background = 'linear-gradient(90deg, #ffafcc, #ff8cb4)';
            } else if (this.volume < 0.7) {
                slider.style.background = 'linear-gradient(90deg, #ff8cb4, #ff6b93)';
            } else {
                slider.style.background = 'linear-gradient(90deg, #ff6b93, #ff4d7a)';
            }
        }

        if (control) {
            control.title = `Громкость: ${Math.round(this.volume * 100)}%`;
        }
    }

    saveState() {
        try {
            const state = {
                currentTime: this.currentTime,
                isPlaying: this.isPlaying,
                volume: this.volume,
                timestamp: Date.now()
            };
            localStorage.setItem('audioPlayerState', JSON.stringify(state));
        } catch (e) {
            console.log('❌ Не удалось сохранить состояние');
        }
    }

    restoreState() {
        try {
            const savedVolume = localStorage.getItem('romanticSiteVolume');
            if (savedVolume) {
                const volume = parseFloat(savedVolume);
                if (!isNaN(volume) && volume >= 0 && volume <= 1) {
                    this.volume = volume;
                }
            }

            const saved = localStorage.getItem('audioPlayerState');
            if (saved) {
                const state = JSON.parse(saved);
                if (state.currentTime && !isNaN(state.currentTime)) {
                    this.currentTime = state.currentTime;
                }
                if (typeof state.isPlaying === 'boolean') {
                    this.isPlaying = state.isPlaying;
                }
            }
        } catch (e) {
            console.log('❌ Не удалось восстановить состояние');
        }
    }
}

window.addEventListener('load', () => {
    setTimeout(() => {
        if (!window.audioPlayer) {
            window.audioPlayer = new AudioPlayer();
        }

        const startMusicManually = () => {
            if (window.audioPlayer && !window.audioPlayer.isPlaying) {
                window.audioPlayer.play();
            }
        };

        setTimeout(startMusicManually, 3000);
        document.addEventListener('click', startMusicManually, { once: true });
    }, 500);
});

window.AudioPlayer = AudioPlayer;

window.startMusic = function() {
    if (window.audioPlayer) {
        return window.audioPlayer.play();
    }
    return Promise.resolve(false);
};
