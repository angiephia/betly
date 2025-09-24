const heartsContainer = document.querySelector('.hearts-container');
const numberOfHearts = 7;

function createHeart() {
    const heart = document.createElement('span');
    heart.classList.add('heart');
    heart.innerHTML = '&#x2764;';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 5 + 5 + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    heartsContainer.appendChild(heart);

    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

setInterval(createHeart, 1000);