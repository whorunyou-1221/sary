// ==========================================
// 1. INTERACTIVE ENVELOPE
// ==========================================

const envelope = document.getElementById('envelope');

function openLetter() {
    if (envelope.classList.contains('open')) return;

    envelope.classList.add('open');

    document.getElementById('openBtn').textContent =
        'Your letter is open ♡';

    setTimeout(() => {
        document.getElementById('story').scrollIntoView({
            behavior: 'smooth'
        });
    }, 1050);
}

envelope.addEventListener('click', openLetter);

envelope.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLetter();
    }
});

document.getElementById('openBtn')
    .addEventListener('click', openLetter);


// ==========================================
// 2. PHOTO UPLOAD AND PHOTO VIEWER
// ==========================================

const photoUpload = document.getElementById('photoUpload');

photoUpload.addEventListener('change', e => {

    const files = [...e.target.files];

    if (!files.length) return;

    const slots = [
        ...document.querySelectorAll('.polaroid')
    ];

    files.forEach((file, i) => {

        const url = URL.createObjectURL(file);

        let card;

        if (i < slots.length) {

            card = slots[i];

        } else {

            card = document.createElement('div');

            card.className = 'polaroid';

            card.style.setProperty(
                '--r',
                (Math.random() * 6 - 3) + 'deg'
            );

            card.innerHTML = `
                <div class="photo"></div>
                <p>a memory with you ♡</p>
            `;

            document.querySelector('.polaroids')
                .appendChild(card);
        }

        const photo = card.querySelector('.photo');

        photo.innerHTML = '';

        const img = document.createElement('img');

        img.src = url;
        img.alt = 'Our memory';

        photo.appendChild(img);

        card.onclick = () => showLightbox(url);

    });

});


// PHOTO LIGHTBOX

function showLightbox(url) {

    document.getElementById('lightboxImg').src = url;

    document.getElementById('lightbox')
        .classList.add('open');
}

document.getElementById('closeLightbox').onclick = () => {

    document.getElementById('lightbox')
        .classList.remove('open');

};

document.getElementById('lightbox').onclick = e => {

    if (e.target.id === 'lightbox') {
        e.currentTarget.classList.remove('open');
    }

};


// ==========================================
// 3. REASONS WHY I LOVE YOU
// ==========================================

const reasons = [

    "Your smile makes my day better.",
    "You make ordinary moments special.",
    "I love the way you laugh.",
    "You make me feel appreciated.",
    "Your kindness inspires me.",
    "You listen to me.",
    "You make me feel at home.",
    "I can be myself around you.",
    "Your little habits make me smile.",
    "You make hard days softer.",
    "I love making memories with you.",
    "I'd choose you again."

];

const reasonGrid = document.getElementById('reasonGrid');

reasons.forEach((reason, i) => {

    const button = document.createElement('button');

    button.className = 'reason';

    button.innerHTML = `
        <span class="heart">♡</span>

        <span class="prompt">
            tap to open
            <br>
            <small>${String(i + 1).padStart(2, '0')}</small>
        </span>

        <span class="revealed"></span>
    `;

    button.querySelector('.revealed').textContent = reason;

    button.addEventListener('click', () => {

        button.classList.toggle('show');

    });

    reasonGrid.appendChild(button);

});


// ==========================================
// 4. VOICE MESSAGE UPLOAD & PRESETS
// ==========================================

const audioUpload = document.getElementById('audioUpload');

const voicePlayer = document.getElementById('voicePlayer');

const recordStatus = document.getElementById('recordStatus');

function playPresetAudio(src, statusText) {
    voicePlayer.src = src;
    voicePlayer.hidden = false;
    voicePlayer.play().then(() => {
        recordStatus.textContent = statusText;
    }).catch(err => {
        console.log('Playback error:', err);
        recordStatus.textContent = 'Press play on the audio player below. ♡';
    });
}

audioUpload.addEventListener('change', e => {

    const file = e.target.files[0];

    if (!file) return;

    voicePlayer.src = URL.createObjectURL(file);

    voicePlayer.hidden = false;

    recordStatus.textContent =
        'Your voice message is ready. Press play when you like. ♡';

});


// ==========================================
// 6. FINAL ANNIVERSARY SURPRISE
// ==========================================

document.getElementById('surpriseBtn')
    .addEventListener('click', () => {

        document.getElementById('surprise')
            .classList.toggle('show');

    });


// ==========================================
// 7. BACKGROUND MUSIC
// ==========================================

const musicBtn = document.getElementById('musicBtn');

const musicPlayer = document.getElementById('musicPlayer');

musicBtn.addEventListener('click', () => {

    if (musicPlayer.paused) {

        musicPlayer.play().then(() => {

            musicBtn.textContent = '♫ Pause music';

        }).catch(err => {

            console.log('Playback error:', err);

        });

    } else {

        musicPlayer.pause();

        musicBtn.textContent = '♫ Play music';

    }

});
