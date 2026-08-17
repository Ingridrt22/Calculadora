const pantalla = document.querySelector('.pantalla');
const botons = document.querySelectorAll('.boto');

botons.forEach(boton => {
    
    boton.addEventListener('click', () => {

        const botoApretat = boton.textContent;

        if(boton.id === 'c') {
            pantalla.textContent = '0';
            return;
        }

        if(boton.id === 'esborrar') {
            if(pantalla.textContent.length === 1 || pantalla.textContent === 'ERROR') {
                pantalla.textContent = '0';
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);

            }
            return;
        }

        if(boton.id === 'igual') {
            try {
                pantalla.textContent = eval(pantalla.textContent);
            } catch {
                pantalla.textContent = 'ERROR';
            }
            return;
        }

        if(pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
            pantalla.textContent = botoApretat;
        } else {
            pantalla.textContent += botoApretat;
        }
    })
})