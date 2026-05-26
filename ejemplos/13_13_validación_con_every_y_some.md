# 13. Validación con every() y some()


## 13.1 every() — Todos deben cumplir


Retorna true solo si todos los elementos cumplen la condición:


## 13.2 some() — Al menos uno debe cumplir


Retorna true si al menos un elemento cumple la condición:

## Código de ejemplo

```javascript
const names = ['juan', 'pedro', 'maria', 'luis', 'jose', 'luis', 'ana'];
const todosMayor3 = names.every(name => name.length > 2);
console.log(todosMayor3);
// true (todos los nombres tienen más de 2 letras)
const beers = [
{ name: 'Heineken', price: 8.50, alcohol: 4.5 },
{ name: 'Stella Artois', price: 5.50, alcohol: 5.0 },
{ name: 'Corona', price: 5.20, alcohol: 4.5 },
{ name: 'Budweiser', price: 6, alcohol: 3.5 }
];
let fn = e => e.price > 0;
console.log(beers.every(fn));
// true (todos los precios son mayores que 0)
let fn = e => e.price > 10;
console.log(beers.some(fn));
// false (ningún precio es mayor que 10)
let fn2 = e => e.name === 'Corona';
console.log(beers.some(fn2));
// true (Corona existe en el array)
```
