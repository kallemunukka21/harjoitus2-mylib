import * as mylib from './mylib.js';

console.log("--- MyLib Testaus Pääohjelmassa ---");

console.log("Summa (5 + 3):", mylib.add(5, 3));
console.log("Erotus (10 - 4):", mylib.subtract(10, 4));
console.log("Tulo (2 * 6):", mylib.multiply(2, 6));

try {
    console.log("Jako (10 / 2):", mylib.divide(10, 2));
    console.log("Testataan nollalla jakoa...");
    console.log(mylib.divide(10, 0));
} catch (error) {
    console.error("Virhe napattu:", error.message);
}