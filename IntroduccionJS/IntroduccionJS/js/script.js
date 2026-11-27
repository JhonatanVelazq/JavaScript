//eliminar espacios al final, al inicio y en ambas direcciones
/*
const producto = '           monitor 20 pulgadas          ';
console.log(producto.trimStart());  borra el inicio
console.log(producto.trimEnd());  borra el final
console.log(producto.trimStart().trimEnd()); borra en ambas direcciones
console.log(producto.trim()); borra en ambas direcciones
*/

// 1. Variables con distintos tipos de datos
let valorEjemplo1 = 'hola como estas';
valorEjemplo1 = true;
console.log(valorEjemplo1);
// Una variable let puede cambiar su valor y su tipo de dato.

// 2. Longitud de un texto
const productoEjemplo2 = 'hola';
console.log(productoEjemplo2.length);
// length permite contar cuántos caracteres tiene un string.

// 3. Números
const valorEjemplo3 = 33;
console.log(valorEjemplo3);
// Los números no necesitan comillas para ser declarados.

// 4. Operaciones matemáticas
const valor2Ejemplo4 = 7;
const valor3Ejemplo4 = 3;
console.log(valor2Ejemplo4 + valor3Ejemplo4); // suma
console.log(valor2Ejemplo4 - valor3Ejemplo4); // resta
console.log(valor2Ejemplo4 / valor3Ejemplo4); // división
console.log(valor2Ejemplo4 * valor3Ejemplo4); // multiplicación
console.log(valor2Ejemplo4 % valor3Ejemplo4); // módulo: devuelve el residuo de la división. Pregunta de Trabajo
// Módulo: devuelve el residuo de la división.

// 5. Buscar texto dentro de una cadena
const tweetEjemplo5 = 'aprendiendo cosas del curso';
console.log(tweetEjemplo5.indexOf('cosas'));
// indexOf devuelve la posición donde empieza la palabra buscada.
console.log(tweetEjemplo5.includes('aprendiendo'));
// includes devuelve true si la palabra existe dentro del texto.

// 6. Objeto Math: funciones matemáticas
let resEjemplo6;
resEjemplo6 = Math.PI; // devuelve el valor de pi
resEjemplo6 = Math.round(2.5); // redondea al entero más cercano
resEjemplo6 = Math.ceil(2.1); // redondea hacia arriba
resEjemplo6 = Math.floor(2.1); // redondea hacia abajo
resEjemplo6 = Math.sqrt(144); // calcula la raíz cuadrada
resEjemplo6 = Math.abs(-200); // devuelve el valor absoluto
resEjemplo6 = Math.min(2, 3, 7, 1, 5, 8); // devuelve el número más pequeño
resEjemplo6 = Math.max(2, 3, 7, 1, 5, 8); // devuelve el número más grande
resEjemplo6 = Math.random(); // genera un número aleatorio entre 0 y 1
resEjemplo6 = Math.floor(Math.random() * 30); // número aleatorio entero entre 0 y 29
console.log(resEjemplo6);

// 7. Incremento y decremento
let puntajeEjemplo7 = 10;
puntajeEjemplo7++; // primero usa el valor y luego suma 1
++puntajeEjemplo7; // primero suma 1 y luego usa el valor
puntajeEjemplo7--; // primero usa el valor y luego resta 1
puntajeEjemplo7 += 10; // suma 10 al valor actual
console.log(puntajeEjemplo7);

// 8. Concatenar textos
const nombreEjemplo8 = 'jhona';
const emailEjemplo8 = 'leo-jhonatan@gmail.com';
console.log("Nombre Cliente: " + nombreEjemplo8 + " Email: " + emailEjemplo8); // forma antigua

// Template strings (forma moderna)
console.log(`Nombre Cliente: ${nombreEjemplo8} Email: ${emailEjemplo8}`);
// Permite insertar variables dentro de un texto fácilmente.

// 9. Objeto con propiedades
const conjuntoEjemplo9 = {
  precio: 300,
  producto: "tele",
  disponible: true
};
console.log(conjuntoEjemplo9.precio);
console.log(conjuntoEjemplo9.producto);
console.log(conjuntoEjemplo9.disponible);
// También se puede acceder con corchetes
console.log(conjuntoEjemplo9["precio"]);

// 10. Agregar y eliminar propiedades
const conjuntoEjemplo10 = {
  precio: 300,
  producto: "tele",
  disponible: true
};
conjuntoEjemplo10.imagen = "foto"; // agrega una nueva propiedad
delete conjuntoEjemplo10.disponible; // elimina la propiedad disponible
console.log(conjuntoEjemplo10);

// 11. Objetos y destructuring
// Objetos
const conjunto11 = {
    nombre11 : "Monitor 20 Pulgadas",
    valor11: 300,
    disponible11: true
}

// Forma anterior
 const precionuevo = conjunto11.valor11;
const nombrenuevo = conjunto11.nombre11;
console.log(precionuevo);
console.log(nombrenuevo);


// Destructuring
// const { propiedadOriginal: nuevoNombre } = objeto;
const {valor11, nombre11 } = conjunto11;

console.log(valor11);
console.log(nombre11);
// agregar nombre diferente a las propiedades que ahora son variables.
const { valor11: preciojs, nombre11: nombreProductojs } = conjunto11;
console.log(preciojs);
console.log(nombreProductojs);

//12. seal y freeze
// "use strict"; // Correr JS en modo estricto
// Objetos
const producto12 = {
    nombreProducto12 : "Monitor 20 Pulgadas",
    precio12: 300,
    disponible12: true
}
// freeze: no permite modificar, ni eliminar, ni agregar propiedades
Object.freeze(producto12);
producto12.imagen = 'imagen.jpg'; // por eso esta no funciona
console.log(Object.isFrozen(producto12));
console.log(producto12);

const producto122 = {
    nombreProducto122 : "Monitor 20 Pulgadas",
    precio122: 300,
    disponible122: true
}
//seal: no se puede agregar ni eliminar pero si modificar un valor existente
Object.seal(producto122);
producto122.precio122 = 'imagen.jpg'; //si funciona
console.log(Object.isSealed(producto122));
console.log(producto122);
//este ejemplo resuelve la duda de const el cual no se puede modificar variables con const pero con freeze queda solucinado

//13. unir objetos
const producto13 = {
    nombreProducto13 : "Monitor 20 Pulgadas",
    precio13: 300,
    disponible13: true
}

const medidas13 = {
    peso13: '1kg',
    medida13: '1m'
}

const nuevoProducto13 = { ...producto13, ...medidas13 };

console.log(producto13);
console.log(nuevoProducto13);

//14. arrays
// Arreglos o Arrays
//se usan corchetes [] para los arrays
const arreglo14 = [10,20,30,40,50];
console.log(arreglo14);
//puedes usar table para crear una tabla con su numero index
const meses14 = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
console.table(meses14);
//puedes tener en el arrays cualquier tipo de valor
const arreglo144 = ["Hola", 10, true, "si", null, {nombre14: "Juan", trabajo14: "Programador"}, [1,2,3]];

console.log(arreglo144);

// Acceder a los valores de un arreglo (muestras una por una en especifico)
console.log(arreglo14[0]);
console.log(arreglo14[1]);
console.log(arreglo14[2]);
console.log(arreglo14[3]);
console.log(arreglo14[4]);


// Conocer la extensión de un arreglo o cantidad de cosas dentro del arreglo es decir: 5
console.log(meses14.length);

// accede a los valores de un arreglo pero con menos codigo y muestra todo lo que contiene (muestra todo)
arreglo14.forEach( function(arreglo14) {
console.log(arreglo14);
})

//15.pt1 modificar arrays
//array uno
const arreglo15 = [10,20,30,40,50];
//array dos
const meses15 = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];

arreglo15.push(60,70,80); // Agrega elementos al final del arreglo. Pregunta de Trabajo
arreglo15.unshift(-10,-20,-30); // Agrega elementos al inicio del arreglo.

meses15.pop(); // Elimina el último elemento del arreglo
meses15.shift(); // Elimina el primer elemento del arreglo
meses15.splice(2, 1); // Elimina elementos desde una posición específica.
console.table(meses15);

// Rest Operator o Spread Operator
const nuevoArreglo15 = [...meses15, 'Junio']; //Crea un nuevo arreglo y agrega 'Junio' y el array meses15 simulando el push.
const nuevoArreglo155 = ['Junio', ...meses15]; //Crea un nuevo arreglo y agrega 'Junio' y el array meses15 simulando el unshift.

console.log(nuevoArreglo15);
console.log(nuevoArreglo155);

//15.pt2 Array Methods
const meses152 = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
const carrito152 = [
{nombre: 'BMW I4 2024', precio: 5000},
{nombre: 'Alfa Romeo Tonale 2026', precio: 7000},
{nombre: 'Toyota RAV4 2027', precio: 8000},
{nombre: 'BMW 4 Series', precio: 9000},
{nombre: 'Mercedes AMG 2026', precio: 20000},
{nombre: 'Mazda cx-50 2024', precio: 10000},
{nombre: 'Subaru BASE 2023', precio: 4000},
{nombre: 'Sonic 2015 LT', precio: 6000},
];
//comprueba si existe algo en el arreglo
//metodo uno
meses152.forEach(function(mes){
    if (mes == 'Marzo') {
        console.log('Marzo si existe')
    }
}); //solo funciona con arreglos normales como el de meses152
//metodo dos
let resultado152 = meses152.includes('Marzo');
console.log(resultado152);

 resultado152 = carrito152.some(function(producto){
    return producto.nombre == 'Mazda cx-50 2024'
 }); 
 //este funciona con arreglos con objetos
 //producto se transforma en toda la linea es decir:{nombre: 'Sonic 2015 LT', precio: 6000}
 //por eso producto.nombre, por que accedes a producto a su propiedad nombre que pertenece  a producto, no a carrito152
 //some entrega siempre true o false 

 //sumar precios
 resultado152 = carrito152.reduce(function(total, producto){
    return total + producto.precio
 }, 0);
 //aqui esta el cero por que ahi empieza el valor total, y producto es lo mismo que la anterior
 //por eso se accede a producto.precio, es el valor que se ocupa

 //filtro
 //selecciona los que valen mas de 6000
 resultado1521 = carrito152.filter(function(producto){
    return producto.precio > 6000;
 });
 console.log(resultado1521);
 //selecciona los que son exactamente bmw i4 2024
 resultado1522 = carrito152.filter(function(producto){
    return producto.nombre === 'BMW I4 2024'
 });
 console.log(resultado1522);
 //selecciona todos los que no son bmw i4 2024
  resultado1523 = carrito152.filter(function(producto){
    return producto.nombre !== 'BMW I4 2024'
 });
console.log(resultado1523);
//16.FUNCIONES
// Declaracion de Funciones
//hoisting: la primera permite llamar y luego declarar
//Expresion de la Funcion
sumar()
function sumar(){
    console.log(10+10);
}

//aca no lo permite, primero se declara y luego se llama la funcion
const sumar2 = function() {
    console.log(3+3)
}
sumar2();

//IFIE(Immediately Invoked Function Expression) Protege de ser llamado en otro archivo del proyecto
(function() {
    const cliente = 'Juan';
    console.log('Protege de ser llamado en otro archivo del proyecto');
})();
//1-     (function() {
//2-     Código de la función: const ciente,console.log.....
//3-     })();
//js hace doble lectura, primer registro registra las funciones
// y en la segunda manda a llamar la funcion
//ETAPA 1: REGISTRO O CREACION
//ETAPA 2: EJECUCION
//17.METODOS
//aqui transforma una variable con un texto numero, si es correcto 
//lo que hace parseInt es detectarlo como numero sino devuelve error
const numero1 =20;
const numero2 = "20";
console.log(numero1.toString()); //metodo
console.log(parseInt(numero2)); //funcion
//numero1.toString(): usa el número y lo convierte en texto.
//parseInt("20"): recibe un valor y lo convierte en número.
//  La diferencia principal es a quién pertenece:
//  Función
//  Es un bloque de código independiente que puedes llamar directamente por su nombre:
//  parseInt es una función general de JavaScript. No pertenece a numero2.
//  Método
//  Es una función que pertenece a un valor, objeto o tipo de dato. Se llama usando un punto:
//  toString() es un método disponible para los números. Pertenece a numero1.

//18.Agregar parametros y argumentos
function sumar22(numero1 = 0, numero2 = 0){ //parametros
    console.log(numero1 + numero2);
}
sumar22(10,5);
sumar22(2); //Argumentos

const sumar3 = function(n1=0, n2=0) {
    console.log(n1+n2)
}
sumar3(3,5);

//19.FUNCIONES QUE RETORNAN VALORES
let total16 = 0;
function addcarrito(precio16){
    return total16 += precio16;
}
//lo que se llamara es addcarrito o calcularimpuestos16, lo que es precio16 y total16 son variables que contienen los valores a recibir

function calculaimpuesto16(total16){
    return 1.15 * total16;
}

total16 = addcarrito(200); //aqui se llama addcarrito, a la variable total16, que es igual a esa misma, mas la funcion addcarrito, la cual es total16 mas precio16
total16 = addcarrito(600);//va incrementando el valor
total16 = addcarrito(400);
console.log(total16);

const totalapagar = calculaimpuesto16(total16);
console.log(`EL TOTAL A PAGAR CON IMPUESTOS ES DE: $${totalapagar}`);
//multiplica por 1.15 el valor que muestre total16 despues de pasar por la funcion addcarrito.

//20. METODOS DE PROPIEDAD
//se crea un objeto, luego una propiedad de tipo funcion llamada reproducir.
const reproductor ={
    reproducir : function(nombre){
        console.log(`Reproduciendo Canción: ${nombre}`)
    },
    pausar : function(){
        console.log('Pausando...')
    }, //no olvidar la coma para meter mas de una propiedad
    crearplaylist : function(nombre){
        console.log(`Creando la playlist: ${nombre}`)
    }
}
//aqui se le agregan mas propiedades a reproductor pero por fuera
reproductor.borrarcancion = function(nombre){
    console.log(`Se borro la cancion: ${nombre}`)
}

reproductor.reproducirplaylist = function(nombre){
    console.log(`Reproduciendo la playlist: ${nombre}`)
}

reproductor.reproducir(3840);
reproductor.pausar();
reproductor.borrarcancion(20);
reproductor.crearplaylist('rock');
reproductor.reproducirplaylist('rock');

//21. arrow functions
//hace el codigo mas limpio substituyendo las functions
const aprendiendo = tecnologia => console.log(`Aprendiendo ${tecnologia}`);
aprendiendo('java');

const meses21 = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'];
const carrito21 = [
{nombre: 'BMW I4 2024', precio: 5000},
{nombre: 'Alfa Romeo Tonale 2026', precio: 7000},
{nombre: 'Toyota RAV4 2027', precio: 8000},
{nombre: 'BMW 4 Series', precio: 9000},
{nombre: 'Mercedes AMG 2026', precio: 20000},
{nombre: 'Mazda cx-50 2024', precio: 10000},
{nombre: 'Subaru BASE 2023', precio: 4000},
{nombre: 'Sonic 2015 LT', precio: 6000},
];

meses21.forEach(mes => {
    if (mes == 'Marzo') {
        console.log('Marzo si existe')
    }
});
//   meses21.forEach(function(mes) {
//   if (mes == 'Marzo') {
//   console.log('Marzo si existe')
//   }
//   });
let resultado21;
resultado21 = carrito21.some(producto => producto.nombre === 'Mazda cx-50 2024');
//   resultado21 = carrito21.some(function(producto) {
//      return producto.nombre === 'Mazda cx-50 2024'
//   });
 resultado21 = carrito21.reduce( (total, producto) => total + producto.precio, 0);
//      resultado = carrito21.reduce(function(total, producto) {
//      return total + producto.precio 
//      } 0);
 resultado21 = carrito21.filter(producto => producto.precio > 6000);
//      resultado21 = carrito21.filter(function(producto) {
//      return producto.precio > 6000
//      )};
 resultado21 = carrito21.filter(producto => producto.nombre === 'BMW I4 2024');
//      resultado21 = carrito21.filter(function(producto) {
//      return producto.precio === 'BMW I4 2024'
//      )};
  resultado21 = carrito21.filter(producto => producto.nombre !== 'BMW I4 2024');
//      resultado21 = carrito21.filter(function(producto) {
//      return producto.precio !== 'BMW I4 2024'
//      )};
     console.log(resultado21);

//22. condiciones if
const puntaje = 1000;
if(puntaje == 1000) {
console.log('Si el puntaje es 1000')
} else {
    console.log('No es igual');
}

const efectivo = 1000;
const carrito = 800;
if(efectivo > carrito){
console.log('El usuario puede pagar');
} else {
console.log('Fondos Insuficientes');
}


const rol = 'Editor';

if(rol === 'Administrador'){
console.log('Acceso a todo el Sistema')
} else if (rol === 'Editor'){
console.log('Acceso Limitado')
} else {
console.log('No tienes Acceso')
}

//23. Switch

const metodoPago = 'cheque';

switch(metodoPago) {
    case 'tarjeta':
    console.log('Pagaste con Tarjeta');
        break;
    case 'cheque':
    console.log('Pagaste con cheque');
        break;
    case'efectivo':
    console.log('Pagaste con Efectivo');
        break;
    default:
    console.log('Aun no has pagado');
        break;
}

//24. For Loop

for(let i = 1; i <= 20 ; i++ ) {
    if(i % 2 === 0) {
        console.log(`El Numero ${i} es Par`);
    } else {
        console.log(`El numero ${i} es Impar`);
    }
}

const carrito24 = [
{nombre: 'BMW I4 2024', precio: 5000},
{nombre: 'Alfa Romeo Tonale 2026', precio: 7000},
{nombre: 'Toyota RAV4 2027', precio: 8000},
{nombre: 'BMW 4 Series', precio: 9000},
{nombre: 'Mercedes AMG 2026', precio: 20000},
{nombre: 'Mazda cx-50 2024', precio: 10000},
{nombre: 'Subaru BASE 2023', precio: 4000},
{nombre: 'Sonic 2015 LT', precio: 6000},
];

for(let l = 0; i < carrito24.length; l++ ) {
    console.log(carrito24[l].nombre,'Su Precio es:', carrito24[l].precio)
}
//i=0 indica desde que posicion va a comenzar a leer los objetos dentro del arreglo
//se ocupa el carrito24.length por que asi tienes el total de objetos del arreglo
//el i++ hace una suma hasta que i < carrito24.length no se cumpla, entonces se detendra, lleno del 0 al 7
//en carrito24[i] se ocupa para que muestre todos los resultados no solo una posicion o objeto dentro del arreglo
// se usa .nombre para acceder solamente al parametro del objeto llamado nombre, o .precio, para acceder al mismo de cada uno de los objetos

//25. While Loop y Do While Loop
// while loop
//se usa for cuando se conoce cuantas veces se tiene que repetir 
// y se usa el while cuando no se conoce cuantas veces se va a repetir
let x =1;
while (x <=4){
    console.log(`Iteracion ${x}`)
    x++;
}
console.log(`Fin de While`);

// do while
// sirve igual que el while pero se ejecuta una vez como para dar una
// previzualizacion de que se ejecuto.
let y = 5;
do {
    console.log(`Iteracion ${y}`);
    y++;
} while (y <= 4);

//26.ForEach y map
const carrito25 = [
{nombre: 'BMW I4 2024', precio: 5000},
{nombre: 'Alfa Romeo Tonale 2026', precio: 7000},
{nombre: 'Toyota RAV4 2027', precio: 8000},
{nombre: 'BMW 4 Series', precio: 9000},
{nombre: 'Mercedes AMG 2026', precio: 20000},
{nombre: 'Mazda cx-50 2024', precio: 10000},
{nombre: 'Subaru BASE 2023', precio: 4000},
{nombre: 'Sonic 2015 LT', precio: 6000},
];
//ForEach
carrito25.forEach(function(producto){
console.log(producto.nombre);
});
// map
carrito25.map(function(producto){
console.log(producto.nombre);
});