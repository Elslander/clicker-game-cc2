// Select necessary DOM elements
const $tankContainer = document.querySelector('.tank__casing');
const $tankContent = document.querySelector('.tank__content');
const $reset = document.querySelector('.reset');

// Define maximum tank content height (in pixels)
const tankMaxContent = $tankContainer.offsetHeight;

// Retrieve stored values or initialize them if not found
let droplets = parseInt(localStorage.getItem('clicks')) || 0;
let currency = parseInt(localStorage.getItem('money')) || 0;

/**
 * Handles clicking on a raindrop.
 * Removes the raindrop, increases currency and droplets count, updates UI, and plays sound.
 */
const handleRaindropClick = event => {
    if (event.target.classList.contains("raindrop")) {
        event.target.remove();

        if (currency < tankMaxContent) {
            currency += tankMaxContent / 100; // Increment currency in pixels
            droplets++;

            // Update tank content visually
            updatePage();
        }

        // Play click sound
        const clickSound = new Audio('../assets/water-drip-45622.mp3');
        clickSound.volume = 1.0;
        clickSound.play();
    }
}

/**
 * Creates and animates a falling raindrop.
 */
const rainDrop = () => {
    const $container = document.body;
    const $div = document.createElement('div');

    // Set random position for the raindrop
    $div.style.left = `${Math.random() * window.innerWidth}px`;
    $div.classList.add('raindrop');
    $container.appendChild($div);

    let speed = randomNumber(1.5, 3.5); // Random fall speed
    let position = 0;

    function fall() {
        position += speed;
        $div.style.top = `${position}px`;

        if (position < window.innerHeight) {
            requestAnimationFrame(fall);
        } else {
            $div.remove();
        }
    }

    fall();
}

/**
 * Initializes the game by setting up event listeners, generating raindrops, and loading saved state.
 */
const init = () => {
    updatePage(); // Update UI with saved values
    setInterval(rainDrop, 1000); // Generate raindrops every second
    document.body.addEventListener("click", handleRaindropClick);

    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(() => {
            const audio = document.querySelector('.background__audio');
            if (audio) {
                audio.volume = 0.1;
                audio.muted = false;
                audio.play().catch(e => console.error("Autoplay failed:", e));
            }
        }, 1000);
    });

    // close popover
    const $close = document.querySelector('.close');
    $close.addEventListener('click', () => {
        const $upgrades = document.querySelector('.upgrades-popup');
        $upgrades.style.display = "none"
    });

    // Reset button clears local storage and reloads the page
    $reset.addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });

    // Autosave progress every 5 minutes
    setInterval(autoSave, 300000);
}

/**
 * Updates the tank display with current currency and droplets.
 */
function updatePage() {
    $tankContent.style.height = `${currency}px`;
    $tankContent.textContent = droplets.toString();
}

/**
 * Saves the current progress to localStorage.
 */
function autoSave() {
    localStorage.setItem('clicks', droplets);
    localStorage.setItem('money', currency);
    alert('Autosaving...');
}

/**
 * Generates a random number within the given range.
 */
function randomNumber(min, max) {
    return Math.random() * (max - min) + min;
}

// Start the game
init();
