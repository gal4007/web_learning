window.onload = function(){
    let realyTime = null;
    let bgInterval = null;

    const textOfMessage = document.getElementById('message');
    const colorOfMessage = document.getElementById('color');
    const minInput = document.getElementById('min');
    const secInput = document.getElementById('sec');

    document.getElementById('go').onclick = function (){
        if(realyTime !== null){
            return;
        }

        document.body.style.backgroundColor = '';


        
        realyTime = setInterval(function() {
            let mins = parseInt(minInput.value);
            let secs = parseInt(secInput.value);

            if (mins === 0 && secs === 0){
                clearInterval(realyTime);
                realyTime = null;

                document.body.style.backgroundColor = colorOfMessage.value;
                alert(textOfMessage.value);

                return;
            }

            if (secs === 0){
                mins--;
                secs = 59;
            }
            else{
                secs--;
            }

            minInput.value = mins;
            secInput.value = secs;
            }, 1000);
    };
    document.getElementById('pause').onclick = function(){
        if(realyTime !== null){
                clearInterval(realyTime);
                realyTime = null;
            }
    };

    document.getElementById("stop").onclick = function(){
        if(realyTime !== null){
            clearInterval(realyTime);
            realyTime = null;

            minInput.value = 0;
            secInput.value = 0;
        }
    };


    let del = document.getElementById("delay");

    document.getElementById("colorStart").onclick = function(){
        if(bgInterval === null){

            bgInterval = setInterval(function() {

            let x = Math.floor(Math.random() * 256);
            let y = Math.floor(Math.random() * 256);
            let z = Math.floor(Math.random() * 256);
            document.body.style.backgroundColor = `rgb(${x}, ${y}, ${z})`;
                
            }, parseInt(del.value));
        }
    };

    document.getElementById("ColorStop").onclick = function(){
        if(bgInterval !== null){
            clearInterval(bgInterval);

            document.body.style.backgroundColor = '';

            bgInterval = null;
        }
    };
}

