// Основные анимации и функциональность
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен, запускаем анимации...');

    createFloatingFlowers();
    updateDaysCounter();
    setupModals();
    animateEnvelopes();
    setupInteractions();
});

function createFloatingFlowers() {
    const flowersContainer = document.querySelector('.container');
    if (!flowersContainer) return;

    const flowers = ['🌸', '🌺', '🌷', '💐', '🌹', '🌻', '🥀', '🌼'];

    for (let i = 0; i < 10; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.innerHTML = flowers[Math.floor(Math.random() * flowers.length)];

        const left = Math.random() * 100;
        flower.style.left = `${left}%`;

        const size = Math.random() * 20 + 15;
        flower.style.fontSize = `${size}px`;

        const delay = Math.random() * 20;
        flower.style.animationDelay = `${delay}s`;

        const duration = Math.random() * 10 + 15;
        flower.style.animationDuration = `${duration}s`;

        document.body.appendChild(flower);
    }
}

function updateDaysCounter() {
    const counter = document.getElementById('daysCounter');
    if (!counter) return;

    const startDate = new Date(2025, 11, 21);
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    animateCounter(counter, diffDays);

    const startDateEl = document.getElementById('startDateText');
    if (startDateEl) {
        startDateEl.textContent = 'С 21.12.2025 по сегодняшний день';
    }
}

function animateCounter(element, targetValue) {
    const current = parseInt(element.textContent) || 0;
    if (current === targetValue) return;

    let start = null;
    const duration = 1500;

    function step(timestamp) {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const value = Math.floor(current + (targetValue - current) * easeOutQuart);

        element.textContent = value;
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

function setupModals() {
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });
}

function animateEnvelopes() {
    const envelopes = document.querySelectorAll('.envelope');
    envelopes.forEach((envelope, index) => {
        envelope.style.animationDelay = `${index * 0.1}s`;

        envelope.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            this.style.boxShadow = '0 15px 30px rgba(255, 107, 153, 0.4)';
        });

        envelope.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(255, 107, 153, 0.2)';
        });
    });
}

function setupInteractions() {
    const buttons = document.querySelectorAll('.view-envelopes-btn, button');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(1px)';
        });

        button.addEventListener('mouseup', function() {
            this.style.transform = 'translateY(0)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

if (typeof window.openEnvelope === 'undefined') {
    window.openEnvelope = function(id, title, compliment, photoUrl) {
        const modal = document.getElementById('photoModal') || document.getElementById('envelopeModal');
        if (!modal) return;

        const photoImg = document.getElementById('modalPhoto') || document.querySelector('#modalContent img');
        const titleEl = document.getElementById('modalTitle') || document.getElementById('modalPhotoTitle');
        const complimentEl = document.getElementById('modalComplimentText') || document.querySelector('.compliment');

        if (photoImg) photoImg.src = photoUrl;
        if (titleEl) titleEl.textContent = title;
        if (complimentEl) complimentEl.textContent = compliment;

        modal.style.display = 'flex';
        playOpenSound();

        const envelope = document.getElementById(`envelope-${id}`);
        if (envelope) {
            envelope.classList.add('opened');
            envelope.innerHTML = '✓<br>' + envelope.innerHTML;
        }
    };
}

function playOpenSound() {
    try {
        const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-unlock-game-notification-253.mp3');
        audio.volume = 0.3;
        audio.play();
    } catch (e) {
        console.log('Не удалось воспроизвести звук');
    }
}

window.openPhotoModal = function(photoSrc, title) {
    const modal = document.getElementById('photoModal');
    if (!modal) return;

    const img = modal.querySelector('img');
    const titleEl = modal.querySelector('h2');

    if (img) img.src = photoSrc;
    if (titleEl) titleEl.textContent = title;

    modal.style.display = 'flex';
};

window.closeModal = function() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
};

function addMoreInteractions() {
    document.addEventListener('mousemove', function(e) {
        const x = (e.clientX / window.innerWidth) * 20;
        const y = (e.clientY / window.innerHeight) * 20;
        document.body.style.backgroundPosition = `${x}% ${y}%`;
    });

    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'heartbeat 1.5s infinite';
            }, 10);
        });
    });
}

setTimeout(addMoreInteractions, 1000);
