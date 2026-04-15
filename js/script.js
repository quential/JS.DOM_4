const track = document.getElementById('track');
const thumb = document.getElementById('thumb');
const valueDisplay = document.getElementById('value');

const min = 0;
const max = 100;
let currentValue = 60;
let isDragging = false;

function updateSlider(clientX) {
    const trackRect = track.getBoundingClientRect();
    let position = clientX - trackRect.left;

    position = Math.max(0, Math.min(position, trackRect.width));

    const percent = (position / trackRect.width) * 100;
    currentValue = Math.round(min + (max - min) * percent / 100);

    thumb.style.left = `${percent}%`;
    valueDisplay.style.left = `${percent}%`;
    // valueDisplay.textContent = currentValue;

    if (percent < 80) {
        track.style.background = `linear-gradient(to right, 
            #4caf50 0%, 
            #4caf50 ${percent}%, 
            #a8eda8 ${percent}%, 
            #a8eda8 80%, 
            #ffcdd2 80%, 
            #ffcdd2 100%)`;
    } else {
        track.style.background = `linear-gradient(to right, 
            #4caf50 0%, 
            #4caf50 80%, 
            #f44336 80%, 
            #f44336 ${percent}%, 
            #ffcdd2 ${percent}%, 
            #ffcdd2 100%)`;
    }
}

thumb.addEventListener('mousedown', (e) => {
    isDragging = true;
    e.preventDefault();
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

track.addEventListener('click', (e) => {
    if (e.target === thumb) return;
    updateSlider(e.clientX);
});

updateSlider(track.getBoundingClientRect().left + (track.offsetWidth * (currentValue - min) / (max - min)));

const ticksContainer = document.getElementById('ticks');

function createTicks(min, max, step) {
    ticksContainer.innerHTML = '';

    const totalTicks = Math.round((max - min) / step) + 1;

    for (let i = 0; i < totalTicks; i++) {
        const tick = document.createElement('div');
        tick.className = 'tick';

        const percent = (i / (totalTicks - 1)) * 100;
        tick.style.left = `${percent}%`;

        if (i % 5 === 0) tick.classList.add('major');

        ticksContainer.appendChild(tick);

        const label = document.createElement('span');
        label.className = 'tick-label';
        label.textContent = min + (i * step);
        tick.appendChild(label);
    }
}
createTicks(0, 100, 20);