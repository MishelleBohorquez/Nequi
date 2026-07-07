let movimientos = [0, 0, 20000, 30000, 0];
let posicion = 0;

for (let i = 0; i < movimientos.length; i++) {
    if (movimientos[i] === 0) {
        continue;
    }
    if (movimientos[i] > 0 ) {
        posicion = i;
        console.log("Valor: " , movimientos[i], "\nPosición:", posicion);
        break;
    }
}