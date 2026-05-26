# 19. Casos de Uso Reales


## 19.1 Carrito de compras


const caros = carrito.filter(item => item.precio > 30);


## 19.2 Lista de tareas


const tarea = tareas.find(t => t.id === 2);


## 19.3 Sistema de búsqueda


## Código de ejemplo

```javascript
const carrito = [
{ producto: 'Camisa', precio: 25, cantidad: 2 },
{ producto: 'Pantalón', precio: 40, cantidad: 1 },
{ producto: 'Zapatos', precio: 60, cantidad: 1 }
];
// Calcular total
const total = carrito.reduce((acc, item) =>
acc + (item.precio * item.cantidad), 0);
// Aplicar descuento del 10%
const carritoConDescuento = carrito.map(item => ({
...item,
precio: item.precio * 0.9
}));
// Filtrar productos caros
const tareas = [
{ id: 1, texto: 'Estudiar JavaScript', completada: false },
{ id: 2, texto: 'Hacer ejercicio', completada: true },
{ id: 3, texto: 'Leer un libro', completada: false }
];
// Tareas pendientes
const pendientes = tareas.filter(t => !t.completada);
// Marcar todas como completadas
const todasCompletadas = tareas.map(t => ({...t, completada: true}));
// Buscar tarea por ID
const usuarios = [
{ nombre: 'Ana', edad: 25, ciudad: 'Madrid' },
{ nombre: 'Luis', edad: 30, ciudad: 'Barcelona' },
{ nombre: 'Ana María', edad: 28, ciudad: 'Madrid' }
];
// Buscar por nombre parcial
const resultados = usuarios.filter(u =>
u.nombre.toLowerCase().includes('ana'));
// Obtener solo nombres
```
