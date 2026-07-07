let movimientos = [20000, -2500, -35000, -10000, -49000, -20000];
let total = 0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    total = total + movimientos[i];
    if (movimientos[i] < 0){
        cantidadRetiros++;
    }
}
console.log("La suma total: " + total);
console.log("Cantidad de retiros: " + cantidadRetiros)