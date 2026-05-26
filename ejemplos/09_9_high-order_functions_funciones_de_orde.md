# 9. High-Order Functions (Funciones de Orden Superior)

Una función de orden superior es una función que recibe otra función como argumento o retorna una función. En JavaScript, los métodos de array como forEach(), map(), filter(), etc., son funciones de orden superior.


## 9.1 Función de primer orden


fn();


## 9.2 Función de orden superior básica



## 9.3 Con arrow functions


## Código de ejemplo

```javascript
let fn = function() {
console.log('Hello');
};
let fn = function() {
console.log('Hello');
};
function some(f) {
console.log('algo antes');
f();
console.log('algo despues');
}
some(fn);
// "algo antes"
// "Hello"
// "algo despues"
let fn = () => console.log('Hello');
function some(f) {
console.log('algo antes');
f();
console.log('algo despues');
}
let fn = name => console.log('Hello ' + name);
function some(f) {
console.log('algo antes');
f('pepe');
console.log('algo despues');
}
some(fn);
// "algo antes"
// "Hello pepe"
// "algo despues"
```
