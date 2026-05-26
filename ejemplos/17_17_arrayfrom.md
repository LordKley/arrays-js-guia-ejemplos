# 17. Array.from()

El método estático Array.from() crea un nuevo array a partir de un iterable (strings, sets, maps, etc.) o un objeto array-like.


## 17.1 De string a array



## 17.2 Con función de mapeo


Consejo: Array.from({length: n}, (_, i) => i) es una forma elegante de generar secuencias numéricas.

## Código de ejemplo

```javascript
const newArray = Array.from('hector');
console.log(newArray);
// ["h", "e", "c", "t", "o", "r"]
const newNumber = Array.from({length: 10}, (val, index) => index);
console.log(newNumber);
// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
```
