// Soluciones a los ejercicios del libro "Arrays en JavaScript"
// Ejercicio 1: Suma de pares
const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const sumaPares = numeros
  .filter(n => n % 2 === 0)
  .reduce((acc, n) => acc + n, 0);
console.log('Ej 1 - Suma de pares:', sumaPares); // 30

// Ejercicio 2: Transformación de datos
const productos = [
  { nombre: 'laptop', precio: 1000 },
  { nombre: 'mouse', precio: 25 },
  { nombre: 'teclado', precio: 50 }
];
const productosConIva = productos.map(p => ({
  nombre: p.nombre.toUpperCase(),
  precioConIva: p.precio * 1.21
}));
console.log('Ej 2 - Productos con IVA:', productosConIva);

// Ejercicio 3: Buscar por criterio
const libros = [
  { titulo: 'El Quijote', autor: 'Cervantes', isbn: '001' },
  { titulo: 'Cien Años de Soledad', autor: 'García Márquez', isbn: '002' },
  { titulo: 'El Amor en los Tiempos del Cólera', autor: 'García Márquez', isbn: '003' }
];
const libroPorIsbn = libros.find(l => l.isbn === '002');
const librosPorAutor = libros.filter(l => l.autor === 'García Márquez');
console.log('Ej 3 - Libro por ISBN:', libroPorIsbn);
console.log('Ej 3 - Libros por autor:', librosPorAutor);

// Ejercicio 4: Ordenamiento complejo
const estudiantes = [
  { nombre: 'Ana', calificacion: 85 },
  { nombre: 'Luis', calificacion: 92 },
  { nombre: 'Juan', calificacion: 85 },
  { nombre: 'María', calificacion: 92 }
];
estudiantes.sort((a, b) => {
  if (b.calificacion !== a.calificacion) return b.calificacion - a.calificacion;
  return a.nombre.localeCompare(b.nombre);
});
console.log('Ej 4 - Estudiantes ordenados:', estudiantes);

// Ejercicio 5: Agrupación
const personas = [
  { nombre: 'Ana', edad: 25 },
  { nombre: 'Luis', edad: 45 },
  { nombre: 'Carlos', edad: 60 },
  { nombre: 'María', edad: 32 }
];
const agrupadas = Object.groupBy(personas, p => {
  if (p.edad < 30) return 'joven';
  if (p.edad <= 50) return 'adulto';
  return 'mayor';
});
console.log('Ej 5 - Personas agrupadas:', agrupadas);
