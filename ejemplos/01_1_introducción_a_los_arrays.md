# 1. Introducción a los Arrays

Un array es una estructura de datos que permite almacenar una colección de elementos bajo un mismo nombre. En JavaScript, los arrays son dinámicos: pueden crecer o encogerse, y pueden contener cualquier tipo de dato (números, strings, objetos, e incluso otros arrays).

Dato importante: En JavaScript, los arrays son objetos. Esto significa que se comportan como objetos y tienen propiedades y métodos.


## Características principales


  - Son dinámicos — no necesitas definir su tamaño al crearlos.

  - Pueden contener múltiples tipos de datos simultáneamente.

## Código de ejemplo

```javascript
const array1 = [1, 2, 3, 4, 5];
const array2 = [1, 2, 3, 4, 5];
console.log(array1 === array2);
// false — aunque tienen el mismo contenido, son distintos en memoria
array3 = array1;
console.log(array1 === array3);
// true — ambas variables apuntan al mismo lugar en memoria
```
