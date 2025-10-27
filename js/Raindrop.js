class Raindrops {
    constructor(container = document.body) {
        this.container = container;
        this.start();
    }

    start() {
        setInterval(() => this.createDiv(), 1000); // Creates a new div every second
    }

    createDiv() {
        const div = document.createElement("div");
        div.style.position = "absolute";
        div.style.top = "0px";
        div.style.left = `${Math.random() * window.innerWidth}px`;
        div.style.width = "50px";
        div.style.height = "50px";
        div.style.backgroundImage = "url('../assets/drop.png')";
        div.style.backgroundSize = "contain";
        div.style.backgroundRepeat = "no-repeat";
        div.style.backgroundPosition = "center";
        div.classList.add('raindrop');
        this.container.appendChild(div);
        this.animateDiv(div);

    }

    animateDiv(div) {
        let speed = 2; // Falling speed in pixels per frame
        let position = 0;

        function fall() {
            position += speed;
            div.style.top = `${position}px`;

            if (position < window.innerHeight) {
                requestAnimationFrame(fall);
            } else {
                div.remove(); // Remove div when it goes out of view
            }
        }
        requestAnimationFrame(fall);
    }
}

new Raindrops();