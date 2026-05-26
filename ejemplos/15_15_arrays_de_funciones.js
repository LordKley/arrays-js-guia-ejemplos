const fns = [
() => console.log('soy el primero'),
() => console.log('soy el segundo'),
() => console.log('soy el tercero'),
];
fns.forEach(element => element());
// "soy el primero"
// "soy el segundo"
// "soy el tercero"
