 
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


function generaNuemeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo +1);
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    // si sorteamos todos los numeros
    if (listaNumerosSorteados.length >= 10){
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
        listaNumerosSorteados = {};
        document.getElementById('reiniciar').setAttribute('disabled', 'true');
    } else {
        // si elnumerogenerado está en la lista.
        if (listaNumerosSorteados.includes(numeroGenerado)){
            return generaNuemeroSecreto();
        } else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log (numeroUsuario);
    //console.log(typeof(numeroUsuario));
    //console.log(numeroSecreto);
    //console.log(intentos);
    if (numeroSecreto === numeroUsuario) {
        asignarTextoElemento('p' , `Acertaste al número secreto, lo hiciste en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'El número que elegiste es mayor al número Secreto');
        limpiarCaja();
    }
    else {
        asignarTextoElemento('P', 'El número que elegiste es menor al número Secreto');
        limpiarCaja();
    }
    intentos++;
    return;
}

function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = ''; 
}

function condicionesIniciales() {
    asignarTextoElemento ('h1', 'Juego delnúmero secreto');
    asignarTextoElemento ('p' , `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generaNuemeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function desabilitarBoton () {
    document.getElementById('reiniciar').setAttribute('disabled', 'true');
}

function reiniciaJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar Mensaje de Intervalo de Números
    //Generar número random
    //inicializar el número de intentos
    condicionesIniciales();
    //desabilitar botón de nuevo juego
    desabilitarBoton();

}

condicionesIniciales();
