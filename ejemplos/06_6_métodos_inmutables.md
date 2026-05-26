# 6. Métodos Inmutables

Los métodos inmutables no modifican el array original, sino que crean uno nuevo. Esto es fundamental en programación funcional y para evitar efectos secundarios.


## 6.1 concat() — Unir arrays



## 6.2 indexOf() — Buscar un elemento



## 6.3 slice() — Copiar una porción


## Código de ejemplo

```javascript
let beers = ['erdinger', 'corona', 'delirium'];
let wines = ['chardonnay', 'merlot', 'cabernet'];
const alcoholicDrinks = beers.concat(wines);
console.log(alcoholicDrinks);
// ["erdinger", "corona", "delirium", "chardonnay", "merlot", "cabernet"]
// beers y wines no se modifican
let beers = ['erdinger', 'corona', 'delirium'];
console.log(beers.indexOf('erdinger'));
// 0 (devuelve el índice)
console.log(beers.indexOf('budweiser'));
// -1 (no encontrado)
let beers = ['erdinger', 'corona', 'delirium', 'budweiser', 'budlight'];
// slice(inicio, fin) — el fin no se incluye
let beers2 = beers.slice(0, 2);
console.log(beers2);
// ["erdinger", "corona"]
// beers original no se modifica
console.log(beers);
// ["erdinger", "corona", "delirium", "budweiser", "budlight"]
```
