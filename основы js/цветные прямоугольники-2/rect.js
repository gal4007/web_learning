// :( :( :( :( :( :( :( :( :( :( :( :( :( :( :( 
// :( :( :( :( :( :( :( :( :( :( :( :( :( :( :( 
// :( :( :( :( :( :( :( :( :( :( :( :( :( :( :( 

document.addEventListener('DOMContentLoaded', () => {
    const area = document.getElementById('rectanglearea');
    const input = document.getElementById('colortouse');
    const btn = document.getElementById('color');
    
    const coordsBlock = document.createElement('div');
    coordsBlock.style.cssText = 'background: black; color: white; display: none; padding: 5px; width: fit-content; font-family: sans-serif;';
    document.body.appendChild(coordsBlock);

    const msg = document.createElement('span');
    msg.style.color = 'red';
    msg.textContent = ' Нужно 6 символов';
    input.after(msg);

    for (let i = 0; i < 10; i++) {
        const rect = document.createElement('div');
        rect.className = 'rectangle';
        rect.style.backgroundColor = getRandomColor();
        
        rect.style.left = Math.random() * (700 - 52) + 'px';
        rect.style.top = Math.random() * (500 - 52) + 'px';

        rect.addEventListener('mouseenter', () => {
            rect.style.backgroundColor = getRandomColor();
        });

        rect.addEventListener('dblclick', () => {
            rect.addEventListener('tick', handleBlink);
            rect.style.boxShadow = '0 0 10px blue';
        });

        area.appendChild(rect);
    }

    input.addEventListener('keydown', (e) => {
        if (['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) return;
        if (!/^[a-f0-9]$/i.test(e.key)) e.preventDefault();
    });

    btn.disabled = true;
    input.addEventListener('input', () => {
        const isReady = input.value.length === 6;
        btn.disabled = !isReady;
        msg.style.display = isReady ? 'none' : 'inline';
    });

    btn.addEventListener('click', () => {
        document.querySelectorAll('.rectangle').forEach(r => {
            r.style.backgroundColor = '#' + input.value;
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.code === 'ArrowUp') {
            e.preventDefault();
            document.querySelectorAll('.rectangle').forEach(r => {
                r.style.backgroundColor = getRandomColor();
            });
        }
    });

    setInterval(() => {
        const event = new CustomEvent('tick');
        document.querySelectorAll('.rectangle').forEach(r => r.dispatchEvent(event));
    }, 10000);

    function handleBlink(e) {
        const r = e.target;
        const old = r.style.backgroundColor;
        const steps = ['red', 'white', 'red', 'white', 'red'];
        steps.forEach((color, i) => {
            setTimeout(() => { r.style.backgroundColor = color; }, i * 200);
        });
        setTimeout(() => { r.style.backgroundColor = old; }, 1000);
    }

    area.addEventListener('mousemove', (e) => {
        const rect = area.getBoundingClientRect();
        const x = Math.round(e.clientX - rect.left);
        const y = Math.round(e.clientY - rect.top);
        
        coordsBlock.style.display = 'block';
        coordsBlock.textContent = `Координаты: (${x}, ${y})`;

        const target = document.elementFromPoint(e.clientX, e.clientY);
        if (target && target.classList.contains('rectangle')) {
            coordsBlock.style.backgroundColor = target.style.backgroundColor;
        } else {
            coordsBlock.style.backgroundColor = 'black';
        }
    });

    area.addEventListener('mouseleave', () => coordsBlock.style.display = 'none');

    function getRandomColor() {
        return '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    }
});
