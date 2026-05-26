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
