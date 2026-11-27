let valorValor1 = 'ya estoy';
// valorEjemplo1 = true;
console.log(valorValor1);

const productoEjemplo2 = 'hola 2';
console.log(productoEjemplo2.length);

const valorEjemplo3 = 3;
console.log(valorEjemplo3);

const valor2Ejemplo4 = 5;
const valor3Ejemplo4 = 4;
console.log(valor2Ejemplo4 + valor3Ejemplo4);
console.log(valor2Ejemplo4 - valor3Ejemplo4);
console.log(valor2Ejemplo4 / valor3Ejemplo4);
console.log(valor2Ejemplo4 * valor3Ejemplo4);
console.log(valor2Ejemplo4 % valor3Ejemplo4);

let resEjemplo6;;
resEjemplo6 = Math.PI;
console.log(resEjemplo6);

let puntajeEjemplo7 = 10;
puntajeEjemplo7++;
++puntajeEjemplo7;
puntajeEjemplo7--;
puntajeEjemplo7 += 10;
console.log(puntajeEjemplo7);

const nombreEjemplo8 = 'jhona';
const emailEjemplo8 = 'leo-jakjdsk@gmail.com'
console.log("Nombre Cliente: " + nombreEjemplo8 + " " + "Email: " + emailEjemplo8);
console.log(`Nombre Cliente: ${nombreEjemplo8} Email: ${emailEjemplo8}`);

const conjuntoEjemplo9 = {
    precio: 300,
    producto: "tele",
    disponible: true
};

console.log(conjuntoEjemplo9.precio);
console.log(conjuntoEjemplo9.producto);
console.log(conjuntoEjemplo9.disponible);

console.log(conjuntoEjemplo9["producto"]);

const conjuntoEjemplo10 = {
    precio: 300,
    producto: "tele",
    disponible: true
};
conjuntoEjemplo10.imagen = "foto";
delete conjuntoEjemplo10.disponible;
console.log(conjuntoEjemplo10);

const conjunto11 = {
    nombre11: "Monitor 20 pulgadas",
    valor11: 300,
    disponible: true
};

const precionuevo = conjunto11.valor11;
const nombrenuevo = conjunto11.nombre11;
console.log(precionuevo);
console.log(nombrenuevo);

const {valor11: valor111, nombre11: nombre111} = conjunto11;
console.log(valor111);
console.log(nombre111);

const producto12 = {
nombreProducto: "moni 20 pulg",
precio12: 400,
disponible12: true
};

Object.freeze(producto12);
producto12.imagen = 'imagen.jpg';
console.log(Object.isFrozen(producto12));
console.log(producto12);

const producto122 = {
nombreProducto122: "monitooooor",
precio122: 300,
disponibilidad122: true
};

Object.seal(producto122);
producto122.precio122 = 'imagen12.jpg';
console.log(Object.isSealed(producto122));
console.log(producto122);

const producto13 = {
    nombreProducto13: 'moni20',
    precio133: 300,
    disponible13: true
};

const medidas13 = {
    peso13: '1kg',
    medida13: '1m'
};

const numeroProducto13 = {...producto13, ...medidas13};
console.log(producto13);
console.log(numeroProducto13);

const arreglo14 = [1,2,3,4,5];
console.log(arreglo14);

const arreglo144 = ['ENERO','FEBRERO','MARZO','ABRIL'];
console.log(arreglo144);

console.log(arreglo144[0]);
console.log(arreglo144[1]);
console.log(arreglo144[2]);
console.log(arreglo144[3]);

console.log(arreglo144.length);
console.log(arreglo14.length);

arreglo14.forEach(function(arreglo14) {
console.log(arreglo14);
});

arreglo144.forEach(function(arreglo144) {
console.log(arreglo144);
});

const arreglo15 = [2,4,6,8,10];
console.log(arreglo15);

const arreglo155 = ['JUNIO','JULIO','AGOSTO','SEPTIEMBRE'];
console.log(arreglo155);

arreglo15.push(7,9,12);
arreglo15.unshift(-24,-53,-66);
arreglo15.splice(2,1);
console.table(arreglo15);

const nuevoarreglo15 = [...arreglo155, 'DICIEMBRE'];
console.log(nuevoarreglo15);

const nuevoarreglo155 = ['DICIEMBRE2', ...nuevoarreglo15];
console.log(nuevoarreglo155);