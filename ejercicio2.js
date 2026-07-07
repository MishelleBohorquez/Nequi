const prompt = require("prompt-sync")();

const pinCorrecto = 12345;
let intento = prompt("Escribe tu PIN: ");
let numeroIntentos = 0;

while (intento != pinCorrecto){
    console.log("El PIN incorrecto ✖️");
    intento = prompt("Escribe tu PIN: ");
    numeroIntentos++;
}

console.log("El PIN ingresado es correcto 🎉");
console.log("Número de intentos: " + numeroIntentos);
console.log("Bienvenido(a) a la App")