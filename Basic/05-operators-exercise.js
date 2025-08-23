// 1. CREA UNA VARIABLE PARA CADA OPERACION ARITMETICA
let a = 10
let b = 4

let suma = a + b
let resta = a - b
let divición = a / b
let multiplicación = a * b
let modulo = a % b
let Exponete = a ** b
let incremento = a++
let decrcremento = a--

// 2. CREA UNA VARIABLE PARA CADA TIPO DE OPERACION DE ASIGNACIÓN, 
// QUE HAGA USO DE DE LAS VARIABLES UTILIZADAS PARA LAS OPERACIONES ARITMETICAS
let myAsignation = 3
myAsignation += 3
myAsignation -= 3 
myAsignation *= 3
myAsignation /= 3
myAsignation %= 3
myAsignation **= 3

// 3. IMPRIMER 5 COMPARACIONES VERDADERAS OCUPANDO DIFERENTES OPERADORES DE COMPARACIÓN 
console.log (5 < 10)
console.log (20 > 3)
console.log (10 < 11)
console.log (15 == 15)
console.log (23 >= 21)

// 4. IMPRIMER 5 COMPARACIONES FALSAS OCUPANDO DIFERENTES OPERADORES DE COMPARACIÓN
console.log (30 >= 45)
console.log (20 === 21 )
console.log (20 > 23)
console.log (30 == 45)
console.log (30 === "30")

// 5. UTILIZA EL OPERADOR LOGICO AND
console.log ("UTILIZA EL OPERADOR LOGICO AND")
console.log (34 >= 34 && 23 < 56)
console.log (54 == 54 && 89 < 100)
console.log (34 > 20 && 56 == "56")
console.log (21 < 10 && 67 > 98)
console.log (56 <= 78 && 25 < 23)

// 6. UTILIZA EL OPERADOR LOGICO OR
console.log ("UTILIZA EL OPERADOR LOGICO OR")
console.log (56 > 34 || 45 > 23)
console.log (98 < 100 || 21 < 56)
console.log (22 > 11 || 9 < 12)
console.log (12 == 12 || 23 >= 22)
console.log (45 === "45" || 34 <= 0)

// 7. COMBINA AMBOS OPERADORES LÓGICOS
console.log ("COMBINA AMBOS OPERADORES LÓGICOS")
console.log ( 23 > 34 && 45 < 54 || 34 > 23)
console.log (35 < 54 && 54 > 32 || 66 === "66")
console.log (54 < 53 && 23 > 24 || 12 == 11)
console.log (43 < 66 && 25 > 26 || 21 > 25)

// 8. AÑADE ALGUNA NEGACIÓN
console.log ("AÑADE ALGUNA NEGACIÓN")
console.log (43 != 43)

// 9. UTILIZA EL OPERADOR TERNEARIO
console.log("UTILIZA EL OPERADOR TERNEARIO")
const carFuell = false
carFuell ? console.log ("¡Si tiene gasolina, vamonos a la playa!!!") : console.log ("No tiene gasolina, ya no se arma nada :(")

// 10. COMBINA OPERADORES ARITMÉTICOS, DE COMPARACIÓN Y LÓGICOS
console.log ("COMBINA OPERADORES ARITMÉTICOS, DE COMPARACIÓN Y LÓGICOS")
let c = 7
let d = 6

// ARTMETICA
let mysuma = c + d
console.log (mysuma)

// COMPARACION
console.log (c == d)

// LOGICOS
console.log (34 > 23 && 23 < 43 || 78 === 78)
