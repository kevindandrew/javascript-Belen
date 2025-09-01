// aqui tienes un comentario en una sola linea
/* va 
a ser 
un
comentario 
en varias 
lineas
 */
/* --------------------PRINCIPIOS BASICOS DE JAVASCRIPT------------------------------- */
var nombreVariable = "Kevin"; //esto esta mal por q esta desactualizado xxx
let nomVariable = "Belen"; //esto es correcto y esta actualizado
const nomConst = "Mariel"; //esto tambien es correcto
/* -----------------------IMPORTANTE---------------------------------- */
// 1RA: DE TIPADO DEBIL
// 2DA: DE TIPADO DINAMICO
/* --------------------TIPOS DE DATOS PRIMITIVOS----------------- */
let nombre = "Kevin"; //String o cadena de texto
let edad = 29; // number q puede ser entero o flotante
let masculino = true; //boolean puede ser true o false
let apellido; // undefined
let apellidoMaterno = null; //cuando queremos dar aproposito un valor nulo
let simbolito = Symbol("kevin"); //valor simbolico tema avanzado punteros
let numberGrande = 123345687126367152467125476n; //BIGINT para valores mas grandes de 64bits
/* -----------como saber el tipo de dato de una variable------------- */
console.log(typeof nombre);
console.log(typeof edad);
console.log(typeof masculino);
console.log(typeof apellido);
console.log(typeof apellidoMaterno);
console.log(typeof simbolito);
console.log(typeof numberGrande);
/* -------------------operadores aritmeticos--------------- */
let a = 2;
let b = 4;
c = a + b; //Suma
c = a - b; //Resta
c = a * b; //Multiplicacion
c = a / b; //Divicion
c = a % b; //Modulo
c = a ** b; //Potencia
/* --------------Operadores de asignacion------------- */
let kev = 1;
kev++; // kev = kev +1
kev--; //kev = kev -1
kev += 8; // kev = kev +8
kev -= 8; // kev = kev -8
kev *= 8; // kev = kev *8
kev /= 8; // kev = kev /8
kev **= 8; // kev = kev **8
/* -----------------operadores de comparacion---------------- */
//REGLA IMPORTANTE EL RESULTADO DE UN OPERADOR DE COMPARACION SIEMPRE SIEMPRE ES UN VALOR BOOLEANO
let x = 2;
let y = 5;
let z = "2";
let resultado;
resultado = x == z; //el doble igual solo verifica el dato mas no el tipo de dato
resultado = x === z; // el triple igual verifica el dato y el tipo de dato
resultado = x != z; //el diferente solo verifica el dato mas no el tipo de dato
resultado = x !== z; // el doble diferente verifica el dato y el tipo de dato
resultado = x > y;
resultado = x < y;
resultado = x <= y;
resultado = x >= y;
/* ----------------OPERADORES LOGICOS------------------------- */
//AND
resultado = x != z && z > y;
//OR
resultado = x != z || z > y;
//NOT
resultado = !(x !== z);
/* ---------------OPERADOR TERNARIO (IF ABREVIADO)------------------- */
/* 
    CONDICION?codigo si es verdad:codigo si es falso
*/
let edadEstudiantes = 30;
edadEstudiantes >= 18
  ? console.log("eres mayor de edad")
  : console.log("eres menor de edad");
