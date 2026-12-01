//eliminar espacios al final, al inicio y en ambas direcciones
// En este video 3 métodos para strings
const producto01 = '        Monitor 20 Pulgadas      '; 
console.log(producto01);
console.log(producto01.length);
// Eliminar el inicio
console.log(producto01.trimStart()); // Elimina todos los espacios en blancos del inicio
console.log(producto01.trimEnd()); // Elimina todos los espacios en blancos del final
// Los métodos en javaScript se pueden encadenar, es decir, colocarse uno junto al otro
console.log(producto01.trimStart().trimEnd() ); // Cortar en ambas direcciones
// Un método (que ya tiene rato ) es trim que hace lo mismo
console.log(producto01.trim().length + ` aqui termina`);

//---------------------------------------------------------------------------------------
// En este video estaremos viendo 3 métodos más .replace, .slice y .repeat

// Replace 
const producto02 = 'Monitor 20 Pulgadas';
console.log(producto02.replace("20", "24"));
console.log(producto02.replace('Pulgadas', '"'));

// Slice te va a permitir extraer una parte de una cadena
console.log( producto02.slice(0, 10)); // Iniciar en 0 y cortar hasta 10
console.log(producto02.slice(8));// Cortar desde el 8 hasta el fin
console.log(producto02.slice(2, 10)); // cortar desde 2 hasta el 10

console.log(producto02.slice(2,1)); // Si el primer número es mayor, no va a cortar hacia atras...
//es decir no hace nada slice si pones el valor mayor de inicio que el siguiente, no mostrara nada

// Existe uno similar a Slice que se llama substring
console.log( producto02.substring(0, 10) );

console.log( producto02.substring(2, 1) );  // Si el número es mayor al segundo, va a cortar hacia atras (voltear los números)
//aqui substring lo modifica y trata de hacer algo

// Si has visto algunos sitios web muestran tu primer letra de tu nombre:

const nombre02 = "Juan";
console.log(nombre02.substring(0,1));
console.log(nombre02.charAt(0));
//------------------------------------------------------------------------------------------
// Repeat Te va a permitir repetir una cadena de texto:

const producto03 = 'Monitor 24 pulgadas ';
const texto = 'en Promoción '.repeat(3)
console.log(producto03.repeat(3));
console.log(producto03.repeat(2.2)); // va a redondear a entero
console.log(`${producto03} ${texto} !!!`);
 


// Split
const actividad03 = 'Estoy aprendiendo Javascript Moderno';
console.log(actividad03.split(" "));

const hobbies03 = 'Leer, caminar, escuchar musica, escribir, aprender a programar';
console.log(hobbies03.split(", "));
//------------------------------------------------------------------------------------------

// .toUpperCase() te va a permitir cambiar un texto a todo mayusculas
const producto04 = 'Monitor 24 pulgadas ';
console.log(producto04.toUpperCase() );

// .toLowerCase()
console.log(producto04.toLowerCase() );

// .toString()
const cantidad04 = 200;
console.log(cantidad04);
console.log(cantidad04.toString());

//-------------------------------------------------------------------------------------------

// Una nota muy importante es que en la consola los números se muestran de diferente color cuando es número que cuando es un string que representa un número

const numero6u = 20;
const numero7u = "20";

// Crear Números

const numero1u = 30;
const numero2u = 20;
const numero3u = 20.20;
const numero4u = .10213;
const numero5u = -3;

// Otra forma de crear número 

const numero8u = new Number(20);
console.log(numero8u);
//---------------------------------------------------------------------------------------------
// Veamos un par de funciones para convertir a números

const numero1uu = "20";
const numero2uu = "20.2";
const numero3uu = "Uno";
const numero4uu = 20;

console.log(numero1uu);

// Convertir de Strings a Números flotantes o Enteros

console.log(Number.parseInt(numero1uu)); // Convertir de String a Número
console.log(Number.parseFloat(numero2uu)); // Convertir a número con decimales 
console.log(Number.parseInt(numero3uu)); 

// Revisar si un número es entero
console.log(Number.isInteger(numero4uu) ); // Revisar si un número es entero o no
console.log(Number.isInteger(numero3uu) ); //

// Convertir String a numero
console.log(numero4uu.toString());
//---------------------------------------------------------------------------------------------
// Veamos un capitulo Sobre operadores, previamente ya vimos que existen operadores de suma, resta, multiplicación, pero existen unos muy útiles de compraración

const numero1uuu = 20;
const numero2uuu = "20";
const numero3uuu = 30;

// Operador Mayor a 
console.log( numero1uuu > numero3uuu );
console.log( numero3uuu > numero1uuu );


// Operador Menor que
console.log(numero3uuu < numero1uuu);



//---------------------------------------------------------------------------------------------

const numero1uuuu = 20;
const numero2uuuu = "20";
const numero3uuuu = 30;


// Revisar si 2 valores son iguales o diferentes
console.log(numero1uuuu == numero3uuuu);
console.log(numero1uuuu == numero2uuuu);


// Typeof
console.log( typeof numero1uuuu );
console.log( typeof numero2uuuu );

// Operador estricto (revisa valor y tipo de dato)
console.log(numero1uuuu === numero2uuuu );

// Diferente a 

console.log(numero1uuuu != numero3uuuu);
console.log(numero1uuuu != numero2uuuu);
console.log(numero1uuuu !== numero2uuuu);

//---------------------------------------------------------------------------------------------
// Null y Undefined

// En javascript existen diferentes tipos de datos primitivos a los que hemos visto, además de string y number se tienen booleans que son true o false,  y existen un par más llamados undefined y null


// veamos un ejemplo de undefined.
let numerocapi;

console.log(numerocapi); // La variable esta definida pero su valor no, por lo tanto es undefined...
console.log(typeof numerocapi)

// En el caso de null es más bien asignarlo

let numero2capi = null;
console.log(numero2capi);
console.log(typeof numero2capi); // ahora esto nos dirá que es un objeto, la especificación de ecma que es quien define el standard del lenguaje dice que null debe ser un objeto

// Comparando null y undefined - Comparar un valor null y un undefined puede ser de las cosas más complicadas
console.log (numerocapi == numero2capi);

// Puedes ver que el resultado es true, a pesar de que numero  no tiene un valor, eso usualmente nos lleva a ejecución de código no deseada o con comportamientos extraños ya que comparamos un valor que no existe, y nos retorna true

// para ello llega a ser muy  util el comparador estricto
console.log(numerocapi === numero2capi);

// De esta forma no comparamos un falso positivo y evitamos errores.
//----------------------------------------------------------------------------------------------
// El tipo de dato boolean solo puede tener 2 valores, true o false, veamos como crearlos

const boolean1 = true;
const boolean2 = false;



console.log(boolean1);
console.log(boolean2);


console.log(typeof boolean2);

//También un Boolean se puede crear con la palabra new

const boolean3 = new Boolean(true);
console.log(boolean3);
console.log(typeof boolean3);
//--------------------------------------------------------------------------------------------
// Comparar booleans es exactamente igual que cualquier comparación de números o strings

const boolean11 = true;
const boolean22 = false;

console.log(boolean11 === boolean22); // comparar 2 variables

console.log(boolean11 === true); // comparar si un boolean es verdadero
console.log(boolean22 === true);// comparar si un boolean es verdadero

// Aún no hemos llegado a ello, pero muchas personas cometen el siguiente error cuando escriben código javascript en un if

if(boolean11 === true) {
    console.log('si es true')
} else {
    console.log('no, no es true')
}

// Pero este código se puede simplificar quitando el === true porque ya sabemos que la variable es true

// Este mismo ejemplo aplica si un usuario esta autenticado puede darle me gusta a una foto o ver una página, así como si ya tienes una cuenta en netflix y has pagado 

//---------------------------------------------------------------------------------------------
// Existe otra forma de comparar si un valor es verdadero y es por medio de algo llamado un operador ternario

const boolean13 = true;
const boolean23 = false;


if(boolean11) {
    console.log('si es true')
} else {
    console.log('no, no es true')
}

//El código anterior es fácil de leer no?, pero se puede simplificar un poco más
console.log( boolean11  ? 'Si es true' : 'No no es true' )
//---------------------------------------------------------------------------------------------
//OBJETOS ANIDADOS
// Un objeto puede contener cualquier tipo de dato dentro de el, incluso puede tener otros objetos:, esto se le conoce como Objetos anidados.


const producto1234 = {
    nombre1234: "Monitor 20 pulgadas",
    precio1234: 30,
    disponible1234: true,
    informacion1234 : {
        peso1234: '1kg',
        medida1234: '1m'
    }
}



console.log(producto1234); // Puedes ver que tenemos un objeto dentro de un objeto.

// De nueva cuenta para acceder a un objeto, se utiliza la sintaxis de punto

console.log(producto1234.informacion1234);
console.log(producto1234.informacion1234.peso1234);
console.log(producto1234.informacion1234.medida1234);
//--------------------------------------------------------------------------------------------
// Veamos como hacer destructuring de un objeto que esta dentro de otro objeto..

const productoca = {
    nombre: "Monitor 20 pulgadas",
    precio: 30,
    disponible: true,
    informacion : {
        peso: '1kg',
        medida: '1m'
    }
}


const { nombre, informacion, informacion: { peso, medida } } = productoca;


console.log(nombre)
console.log(informacion)
console.log(peso)
console.log(medida)

//--------------------------------------------------------------------------------------------
// En este video estaremos viendo la palabra this...
// This se refiere al valor sobre el objeto o context que se esta ejecutando en ese momento


// Aún no hemos visto las funciones, pero lo haremos en los próximos capitulos...

const producto123456 = {
    nombre: "Monitor 20 pulgadas",
    precio: 30,
    disponible: true,
    mostrarInfo: function() {
        return `El Producto: ${this.nombre}  tiene un precio de ${this.precio}`;
    }
}

console.log(producto123456.mostrarInfo() );

//--------------------------------------------------------------------------------------------
// Object Literal
const producto234 = {
    nombre: "Monitor 20 Pulgadas",
    precio: 300,
    disponible: true
}

// Object Constructor
function Producto234(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
    this.disponible = true;
}

const producto2 = new Producto234('Monitor 24 Pulgadas', 500);
console.log(producto2);

const producto3 = new Producto234('Television', 100);
console.log(producto3);
//--------------------------------------------------------------------------------------------
// En este video estaremos viendo Object.keys y object.values y entries, estos son más conocidos como iteradores de objetos, 

const producto2222 = {
    nombre: "Monitor 20 pulgadas",
    precio: 30,
    disponible: true
}


console.log(Object.keys(producto2222));// nos devolverá un arreglo con los keys del objeto
console.log(Object.values(producto2222)); // nos devolverá un arreglo con los valores del objeto
console.log(Object.entries(producto2222)); // Entries nos va a retornar una matriz de llaves y valores


// Y con eso tenemos un buen conocimiento de Objectos en JavaScript, los estaremos retomando más adelante pero primero hay que conocer otros conceptos como Arreglos y Funciones para poderle sacar más provecho.

//---------------------------------------------------------------------------------------------
// Veamos algunas operaciones útiles en los arreglos,


// const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'];

// // Si quieres saber cuantos elementos hay un arreglo puedes utilizar la propiedad
// console.log(meses.length);

// // ahora, si recuerdas en videos anteriores vimos como acceder a un arreglo, pero si este arreglo tuviera 40 elementos sería muy complicado ir 1 por 1, si tienes un carrito de compras y agregas o quitas elementos del carrito, ese arreglo crece de forma dinamica, entonces, como acceder a todos los elementos? con algo llamado un iterador, y en javascript hay varios, veamos el for que existe en diferentes lenguajes...

// for (let i = 0; i < meses.length; i++) {
//     console.log(meses[i]);
// }

//--------------------------------------------------------------------------------------------
// Al Igual que los objetos un arreglo se puede modificar a pesar ade utilizar la palabra const

// const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'];

// meses[0] = 'Nuevo Mes'


// // También se puede añadir al final
// meses[6] = 'Ultimo Mes'

// // Al igual que los objetos en los arrays existen métodos que son bastante útiles, así que veamos algunos ejemplos en los siguientes videos.

// console.log(meses);

//---------------------------------------------------------------------------------------------
// Array Destructuring - Al igual que los objetos algunas veces quieres crear la variable y el valor del arreglo, veamos algunos ejemplos:


// const numeros = [10,20,30,40,50];

// const [primero, , segundo, tercero ] = numeros;


// console.log(numeros);
// console.log(primero);
// console.log(segundo);
// console.log(tercero);

// Si quieres saltarte un valor, pon una coma....

// ahora, como extraes todos los otros valores, digamos que solo quieres crear la primer variable, mantener el arreglo original..

// const [primero, , segundo, ...tercero ] = numeros;

//--------------------------------------------------------------------------------------------






















/*0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000*/


                                                            // ========================================
                                                            // 1. variables con distintos tipos de datos
                                                            // ========================================

let valorEjemplo1 = 'hola como estas';
valorEjemplo1 = true;
console.log(valorEjemplo1);
// Una variable let puede cambiar su valor y su tipo de dato.

                                                            // ========================================
                                                            // 2. longitud de un texto
                                                            // ========================================

const productoEjemplo2 = 'hola';
console.log(productoEjemplo2.length);
// length permite contar cuántos caracteres tiene un string.

                                                            // ========================================
                                                            // 3. numeros
                                                            // ========================================
const valorEjemplo3 = 33;
console.log(valorEjemplo3);
// Los números no necesitan comillas para ser declarados.

                                                            // ========================================
                                                            // 4. operaciones matematicas
                                                            // ========================================
const valor2Ejemplo4 = 7;
const valor3Ejemplo4 = 3;
console.log(valor2Ejemplo4 + valor3Ejemplo4); // suma
console.log(valor2Ejemplo4 - valor3Ejemplo4); // resta
console.log(valor2Ejemplo4 / valor3Ejemplo4); // división
console.log(valor2Ejemplo4 * valor3Ejemplo4); // multiplicación
console.log(valor2Ejemplo4 % valor3Ejemplo4); // módulo: devuelve el residuo de la división. Pregunta de Trabajo
// Módulo: devuelve el residuo de la división.

                                                            // ========================================
                                                            // 5. buscar texto dentro de una cadena
                                                            // ========================================
const tweetEjemplo5 = 'aprendiendo cosas del curso';
console.log(tweetEjemplo5.indexOf('cosas'));
// indexOf devuelve la posición donde empieza la palabra buscada.
console.log(tweetEjemplo5.includes('aprendiendo'));
// includes devuelve true si la palabra existe dentro del texto.

                                                            // ========================================
                                                            // 6. objeto math: funciones matematicas
                                                            // ========================================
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

                                                            // ========================================
                                                            // 7. incremento y decremento
                                                            // ========================================
let puntajeEjemplo7 = 10;
puntajeEjemplo7++; // primero usa el valor y luego suma 1
++puntajeEjemplo7; // primero suma 1 y luego usa el valor
puntajeEjemplo7--; // primero usa el valor y luego resta 1
puntajeEjemplo7 += 10; // suma 10 al valor actual
console.log(puntajeEjemplo7);

                                                            // ========================================
                                                            // 8. concatenar textos
                                                            // ========================================
const nombreEjemplo8 = 'jhona';
const emailEjemplo8 = 'leo-jhonatan@gmail.com';
console.log("Nombre Cliente: " + nombreEjemplo8 + " Email: " + emailEjemplo8); // forma antigua

// Template strings (forma moderna)
console.log(`Nombre Cliente: ${nombreEjemplo8} Email: ${emailEjemplo8}`);
// Permite insertar variables dentro de un texto fácilmente.

                                                            // ========================================
                                                            // 9. objeto con propiedades
                                                            // ========================================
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

                                                            // ========================================
                                                            // 10. agregar y elimar propiedades
                                                            // ========================================

const conjuntoEjemplo10 = {
  precio: 300,
  producto: "tele",
  disponible: true
};
conjuntoEjemplo10.imagen = "foto"; // agrega una nueva propiedad
delete conjuntoEjemplo10.disponible; // elimina la propiedad disponible
console.log(conjuntoEjemplo10);

                                                            // ========================================
                                                            // 11. objetos y destructuring
                                                            // ========================================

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

                                                            // ========================================
                                                            // 12. seal y freeze
                                                            // ========================================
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

                                                            // ========================================
                                                            // 13. unir objetos
                                                            // ========================================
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
/*INFORMACION DEL ANTERIOR
Los tres puntos ... representan el Spread Operator (operador de propagación).

En este caso crean un nuevo objeto combinando las propiedades de producto13 y medidas13:

const nuevoProducto13 = { ...producto13, ...medidas13 };
const nuevoProducto13 = {
    nombre: producto13.nombre,
    precio: producto13.precio,
    alto: medidas13.alto,
    ancho: medidas13.ancho
};
La versión creada en script.js no modifica los objetos originales.

Si ambos objetos tienen una propiedad con el mismo nombre, gana la última:
const producto = { nombre: "Tablet", precio: 500 };
const medidas = { peso: 1, precio: 450 };

const nuevo = { ...producto, ...medidas };

console.log(nuevo.precio); // 450
Los ... también pueden usarse con arrays:
const frutas = ["Manzana", "Pera"];
const masFrutas = [...frutas, "Naranja"];
// ["Manzana", "Pera", "Naranja"]

*/


                                                        // ========================================
                                                        // 14. Arrays
                                                        // ========================================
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

                                                    // ========================================
                                                    // 15. pt1 Array Methods
                                                    // ========================================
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


                                                    // ========================================
                                                    // 15. pt2 Array Methods
                                                    // ========================================
//forEach, some y includes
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

                                                //forEach
meses152.forEach(function(mes){
    if (mes == 'Marzo') {
        console.log('Marzo si existe')
    }
}); 
/* 
Recorre todos los elementos y ejecuta una acción. No busca ni devuelve true o false
Ejecuta una acción durante el recorrido

meses152.forEach(function(mes) {
    console.log(mes);
*/

                                                //includes
let resultado152 = meses152.includes('Marzo');
console.log(resultado152);
/*  
Sirve principalmente para arreglos con valores simples, como strings o números.
busca directamente un valor
const resultado = meses152.includes("Marzo");
*/

                                                //some
 resultado152 = carrito152.some(function(producto){
    return producto.nombre == 'Mazda cx-50 2024'
 });
 /*some 
 este funciona con arreglos con objetos
 producto se transforma en toda la linea es decir:{nombre: 'Sonic 2015 LT', precio: 6000}
 por eso producto.nombre, por que accedes a producto a su propiedad nombre que pertenece  a producto, no a carrito152
 
 En cada iteración:
// Primera vuelta
producto = { nombre: 'BMW I4 2024', precio: 5000 };

// Segunda vuelta
producto = { nombre: 'Alfa Romeo Tonale 2026', precio: 7000 };

// ...y así sucesivamente
Cuando some() encuentra el Mazda, queda algo parecido a:

producto = { nombre: 'Mazda cx-50 2024', precio: 10000 };
Como producto.nombre coincide con 'Mazda cx-50 2024', la función devuelve true. Por ello, some() termina y almacena true en resultado152.

El nombre producto es una variable que tú defines entre paréntesis:
function(producto) {
Podrías llamarla item, auto o coche. No cambia su comportamiento:
carrito152.some(function(item) {
    return item.nombre == 'Mazda cx-50 2024';
});

Por eso usas producto.nombre y producto.precio: producto representa el objeto completo de la iteración actual.
El nombre producto es una variable que tú defines entre paréntesis.
 //some entrega siempre true o false 

La diferencia principal es:

Sirve para arreglos simples y para arreglos de objetos, porque puedes escribir una condición.
Evalúa una condición
const resultado = carrito152.some(function(producto) {
    return producto.nombre === "Mazda cx-50 2024";
 */


//______________________________________________________________________________________________________________________________
                                                        //sumar precios
/*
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
*/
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

for (let i = 0; i < carrito24.length; i++) {
    console.log(carrito24[i].nombre, 'Su Precio es:', carrito24[i].precio);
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

// const carrito = [
//     { nombre: 'Monitor 20 Pulgadas', precio: 500},
//     { nombre: 'Televisión 50 Pulgadas', precio: 700},
//     { nombre: 'Tablet ', precio: 300},
//     { nombre: 'Audifonos', precio: 200},
//     { nombre: 'Teclado', precio: 50},
//     { nombre: 'Celular', precio: 500},
// ]

// // Muy similar al forEach existe un array metod llamado map, la diferencia es que map te crea un array nuevo...


// const nuevoArray = carrito.map( function(producto) {
//    return  `Articulo: ${ producto.nombre } Precio: $ producto.precio} `;
// })

// const nuevoArray2 = carrito.forEach( function(producto) {
//     return  `Articulo: ${ producto.nombre } Precio: $ producto.precio} `;
//  })

// console.log(nuevoArray);
// console.log(nuevoArray2);