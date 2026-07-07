let usuarios = [
    {
        nombre: "Dayan",
        movimientos: [20000, 15000, 30000]
    },
    {
        nombre: "Mishelle",
        movimientos: [10000, 5000, 8000]
    },
    {
        nombre: "Bohorquez",
        movimientos: [25000, 10000, 5000]
    }
];

let totalUsuario = 0;
let movimiento = 0;

for (let i = 0; i < usuarios.length; i++) {

    for (let j = 0; j < usuarios[i].movimientos.length; j++) {
        movimiento = usuarios[i].movimientos[j];
        totalUsuario = totalUsuario + movimiento;
    }

    console.log("Nombre: " + usuarios[i].nombre);
    console.log("Total: " + totalUsuario);

}