const prompt = require("prompt-sync")();
let opcion = null;

do {
    console.log("1. Ver saldo");
    console.log("2. Enviar dinero");
    console.log("3. Recargar");
    console.log("4. Salir");

    opcion = prompt("Elige una opción: ");

    if (opcion == 1) {
        console.log("Entraste a ver tu saldo");
    } else if (opcion == 2) {
        console.log("Entraste a enviar dinero");
    } else if (opcion == 3) {
        console.log("Entraste a recargar");
    } else if (opcion == 4) {
        console.log("Salir");
    }

} while (opcion != 4);