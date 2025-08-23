//OPERADORES

//OPERADORES ARIDMETICOS

let a = 5;
let b = 10;

// console.log (a + b) //Suma
// console.log (a - b) //Resta
// console.log (a * b) //Multiplicación
// console.log (a / b) //Divición

// console.log (a % b) //Módulo es el resto de la divición
// console.log (a ** b) //Exponete

a++; //Intremento
// console.log (a)

b--; //Decremento
// console.log (b)

//OPERADORES DE ASIGNACIÓN

let myVariable = 2;
console.log(myVariable);
myVariable += 2; //SUMA
console.log(myVariable);

myVariable -= 2; //RESTA
myVariable *= 2; //MULTIPLICACIÓN
myVariable /= 2; //DIVICIÓN
myVariable %= 2; //MÓDULO
myVariable **= 2; //EXPONENTE

//OPERADORESD DE COMPARACIÓN

console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);
console.log(a == b);
console.log(a == 6); // Igualdad por valor
console.log(a == "6"); // Igualdad por valor
console.log(a == a);
console.log(a === a); // Igualda por identidad (por tipo y valor)
console.log(a === 6); // Es true ya que es igual en tipo y en valor (Tipo:Number y Valor:6)
console.log(a === "6"); //Es false ya que no es del mismo tipo, pero si ell mismo valor (Tipo:String y Valor:6)
console.log(a != 6); // Operador de desigualdad
console.log(a !== "6"); // Desigualdad por idenidad (Tipo y Valor)

/*Truthy values (Valores verdaderos)
 *TODOS LOS NUMEROS POSITIVOS Y NEGATIVOS MENOS EL CERO
 *TODAS LAS CADENAS DE TEXT MENOS LAS VACIAS
 *BOOLEAN TRUE*/

/*Falsy Value (Valores falsos)
// 0
// 0n
// null
// undefined
// NaN
// Boolen false
// Cadenas de texto vacías
*/

console.log(0 == false);
console.log(1 == false);
console.log(2 == false);
console.log(0 == "");
console.log(0 == " ");
console.log(0 == "");
console.log(0 == "Hola");
console.log(0 === "");
console.log((undefined = null));
console.log(undefined === null);

// OPERADORES LOGICOS

// and (&&), si todo es verdadero = true, si todo es falso = false y 
// si una condicion no se cumple como verdadera = false
console.log(5 > 10 && 15 > 20);
console.log(5 < 10 && 15 < 20);
console.log(5 > 10 && 15 < 20);
console.log (5 > 10 && 15 > 20 && 30 > 40)

// or (||), en su defecto es O. En esta commparacion si los dos son verdaderos = true,
// si los dos son falsos = false, pero si uno es falso y otro es verdadero = true
console.log(5 > 10 || 15 > 20); // aqui seria 5 es mayor que 10 *O* 15 es mayor que 20
console.log(5 < 10 || 15 < 20);
console.log(5 > 10 || 15 < 20);
console.log (5 > 10 || 15 > 20 || 30 > 40)

console.log (5 > 10 && 15 > 20 || 30 < 40) // Esta comparacion es verdadera ya que aunque  el comparador and,
//  no se cumple el comparador or si


//not (!)
console.log(!(5 > 10 && 15 > 20));
console.log(!(5 > 10 || 15 > 20));
// Se inviertenn los casos, esto quiere decir que si tengo un true y lo invierto, obtengo un false
console.log (!true)
//Pero si invierto un false, obtengo un true
console.log (!false)

// OPERADORES TERNARIOS

const isRaining = false
isRaining ? console.log( "Esta lloviendo") : console.log ("No esta lloviendo")