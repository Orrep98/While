// Ejercicio 1: Algoritmo para imprimir números del 1 al 10

let i = 0 
while(i < 10){
    i++ 
    console.log(i);
}

// Ejercicio 2: Algoritmo para sumar los primeros 10 números

let suma = 0;
let a = 0 
while(a < 10){
    a++ 
    suma += a
}
console.log("La suma de los primeros 10 números es: " + suma);

// Ejercicio 3: Algoritmo para generar la tabla de un numero dado por argumento en una función

let numero1 = 5; 

console.log("Tabla de multiplicar del " + numero1);

let b = 0 
while(b < 10){ 
    b++
    console.log(numero1 + " x " + b + " = " + (numero1 * b));
}

// Ejercicio 4: Algoritmo para contar ocurrencias de 'a' en un texto

let texto = "La vida esta muy cara en medellin";
let contador = 0;

let c = 0 
while(c < texto.length) { 
    if(texto[c] === "a") {
        contador++;
    }
    c++
}

console.log("La letra 'a' aparece " + contador + " veces en el texto.");

// Ejercicio 5: Algoritmo para calcular el factorial de un número

let numero = 4;
let factorial = 1;

let d = 1 
while(d <= numero) {
    factorial = factorial * d
    d++
}

console.log("El factorial de " + numero + " es: " + factorial);

// Ejercicio 6: Escribe una función que reciba un array de números y devuelva un nuevo array que contenga solo los números pares.

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let numerosPares = [];
let e = 0  
while(e < numeros.length) {
    if(numeros[e] % 2 === 0) {
        numerosPares.push(numeros[e]);
    }
    e++
}

console.log(numerosPares);

//Ejercicio 7: Implementa una función que calcule la suma de los cuadrados de los primeros N números naturales.

function sumaCruadrados(N) {
    let suma = 0;
    let i = 1 
    while(i <= N) {
    suma += i * i
    i++
    }
    return suma;
}

let resultado = sumaCruadrados(6)
console.log("Resultado = "+resultado)

//Ejercicio 8: Escribe una función que calcule la potencia de un número (base^exponente) utilizando un ciclo for, sin usar el operador de potencia **.

function potencia(base, exponente) {
    let resultado = 1;  

    let i = 1 
    while(i <= exponente) {
        resultado = resultado * base
        i++
    }

    return resultado;
}
console.log(potencia(3, 3));

//Ejercicio 9: Desarrolla una función que genere y devuelva los primeros N términos de la serie de Fibonacci.

function fibonacci(N) {
    let serie = [];

    if (N >= 1) serie.push(0);
    if (N >= 2) serie.push(1);

    let i = 2 
    while(i < N) {
        let siguiente = serie[i - 1] + serie[i - 2]
        serie.push(siguiente)
        i++
    }

    return serie;
}

console.log(fibonacci(12));

// Ejercicio 10: Desarrolla una función que genere el total de las tablas de multiplicar dado un numero entero.

function tablaMultiplicar(numero) {
    console.log("Tabla del " + numero);
    let i = 0 
    while(i < 10) {
        i++
        console.log(numero + " x " + i + " = " + (numero * i));
    }
}

tablaMultiplicar(5);