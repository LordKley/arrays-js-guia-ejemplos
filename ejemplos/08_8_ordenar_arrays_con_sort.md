# 8. Ordenar Arrays con sort()

El método sort() ordena los elementos de un array in-place (modifica el original) y retorna el array ordenado.

Atención: Por defecto, sort() convierte los elementos a strings y los ordena alfabéticamente. Esto puede dar resultados inesperados con números.


## 8.1 Ordenamiento básico



## 8.2 Ordenamiento descendente



## 8.3 Ordenar objetos por propiedad numérica


## Código de ejemplo

```javascript
const num = [2, 4, 51, 2, 66, 1];
num.sort();
console.log(num);
// [1, 2, 2, 4, 51, 66] — ordenado como strings
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
numbers.sort(() => -1);
console.log(numbers);
// [9, 8, 7, 6, 5, 4, 3, 2, 1]
const beers = [
{ name: 'Heineken', price: 8.50, alcohol: 4.5 },
{ name: 'Stella Artois', price: 5.50, alcohol: 5.0 },
{ name: 'Corona', price: 5.20, alcohol: 4.5 },
{ name: 'Budweiser', price: 6, alcohol: 4.5 }
];
// Ordenar por precio ascendente
beers.sort((a, b) => a.price - b.price);
console.log(beers);
// Corona (5.20), Stella (5.50), Budweiser (6), Heineken (8.50)
beers.sort((a, b) => {
if (a.name > b.name) return 1;
if (a.name < b.name) return -1;
return 0;
```
