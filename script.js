const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicToggleBtn');
const progressBar = document.getElementById('progressBar');
const currentTimeSpan = document.getElementById('currentTime');
const durationTimeSpan = document.getElementById('durationTime');

let isMusicPlaying = false;

music.addEventListener('loadedmetadata', () => {
    const duration = music.duration;
    const minutes = Math.floor(duration / 60);
    const seconds = Math.floor(duration % 60);
    durationTimeSpan.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    progressBar.max = Math.floor(duration);
});

music.addEventListener('timeupdate', () => {
    if (music.duration) {
        const current = music.currentTime;
        const minutes = Math.floor(current / 60);
        const seconds = Math.floor(current % 60);
        currentTimeSpan.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        progressBar.value = Math.floor(current);
    }
});

progressBar.addEventListener('input', () => {
    music.currentTime = progressBar.value;
});

function toggleMusic() {
    if (isMusicPlaying) {
        music.pause();
        musicBtn.textContent = '▶ ВКЛЮЧИТЬ';
        musicBtn.classList.remove('playing');
    } else {
        music.play().catch(() => {
            alert('Нажми на страницу ещё раз');
        });
        musicBtn.textContent = '⏸ ВЫКЛЮЧИТЬ';
        musicBtn.classList.add('playing');
    }
    isMusicPlaying = !isMusicPlaying;
}

musicBtn.addEventListener('click', toggleMusic);

document.body.addEventListener('click', function firstClick() {
    if (!isMusicPlaying) {
        music.play().catch(() => {});
        musicBtn.textContent = '⏸ ВЫКЛЮЧИТЬ';
        musicBtn.classList.add('playing');
        isMusicPlaying = true;
    }
    document.body.removeEventListener('click', firstClick);
});