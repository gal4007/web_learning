function convert() {

    const input = document.getElementById('val');
    const mode = document.getElementById('mode').value;
    const span = document.getElementById('resText');
    
    if(isFinite(input)){
        span.innerText = "ERROR (введите положительное число)";
        return;
    }

    const x = parseFloat(input.value);
    
    span.style.color = "black";

    let result;

    switch (mode) {
        case 'poodToKg': result = x * 16.38; break;
        case 'kgToPood': result = x / 16.38; break;
        case 'lbToKg':   result = x * 0.453; break;
        case 'kgToLb':   result = x / 0.453; break;

        case 'mToFt':    result = x * 3.28; break;
        case 'ftToM':    result = x / 3.28; break;
        case 'kmToMi':   result = x * 0.621; break;
        case 'miToKm':   result = x / 0.621; break;

        case 'cToF':     result = (x * 9/5) + 32; break;
        case 'fToC':     result = (x - 32) * 5/9; break;
        case 'cToK':     result = x + 273.15; break;
        case 'kToC':     result = x - 273.15; break;

        default: result = 0;
    }

    span.innerText = result;
}