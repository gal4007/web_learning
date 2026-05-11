// :( :(

const N = 10;
let colorInterval = null;

function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

window.onload = function() {
    const area = document.getElementById('rectanglearea');
    
    for (let i = 0; i < N; i++) {
        const rect = document.createElement('div');
        rect.className = 'rectangle';
        rect.style.backgroundColor = getRandomColor();
        area.appendChild(rect);

        const maxX = area.clientWidth - rect.offsetWidth;
        const maxY = area.clientHeight - rect.offsetHeight;
        const baseLeft = Math.floor(Math.random() * maxX);
        const baseTop = Math.floor(Math.random() * maxY);

        rect.style.left = baseLeft + 'px';
        rect.style.top = baseTop + 'px';


        let shakeInterval = null;

        rect.onmouseenter = function() {
            shakeInterval = setInterval(() => {
                const offsetLeft = (Math.random() * 6 - 3);
                const offsetTop = (Math.random() * 6 - 3);  
                this.style.left = (baseLeft + offsetLeft) + 'px';
                this.style.top = (baseTop + offsetTop) + 'px';
            }, 30);
        };

        rect.onmouseleave = function() {
            clearInterval(shakeInterval);
            this.style.left = baseLeft + 'px';
            this.style.top = baseTop + 'px';
        };

        rect.onclick = function() {
            clearInterval(shakeInterval); 
            this.remove();
        };
    }

    document.getElementById('start').onclick = function() {
        if (!colorInterval) {
            colorInterval = setInterval(() => {
                document.querySelectorAll('.rectangle').forEach(r => r.style.backgroundColor = getRandomColor());
            }, 1000);
        }
    };

    document.getElementById('stop').onclick = function() {
        clearInterval(colorInterval);
        colorInterval = null;
    };
};
