// (a) calcularPromedio(notas): recibe un array de números y retorna el promedio usando reduce()
const calcularPromedio = (notas) => {
  const suma = notas.reduce((acc, nota) => acc + nota, 0);
  return suma / notas.length;
};
console.log(calcularPromedio([8, 6, 10, 7])); // Ejemplo: 7.75

// (b) filtrarAprobados(alumnos): recibe un array de objetos {nombre, nota} y retorna solo los que tienen nota >= 6
const filtrarAprobados = (alumnos) => {
  return alumnos.filter(alumno => alumno.nota >= 6);
};
console.log(filtrarAprobados([
  {nombre: "Ana", nota: 5},
  {nombre: "Luis", nota: 7},
  {nombre: "Marta", nota: 9}
])); // Devuelve solo Luis y Marta

// (c) formatearAlumnos(alumnos): recibe el mismo array y retorna un array de strings "Nombre: X - Nota: Y"
const formatearAlumnos = (alumnos) => {
  return alumnos.map(alumno => `Nombre: ${alumno.nombre} - Nota: ${alumno.nota}`);
};
console.log(formatearAlumnos([
  {nombre: "Ana", nota: 5},
  {nombre: "Luis", nota: 7}
])); // ["Nombre: Ana - Nota: 5", "Nombre: Luis - Nota: 7"]

// (d) buscarAlumno(alumnos, nombre): usa find() para buscar por nombre
const buscarAlumno = (alumnos, nombre) => {
  return alumnos.find(alumno => alumno.nombre === nombre);
};
console.log(buscarAlumno([
  {nombre: "Ana", nota: 5},
  {nombre: "Luis", nota: 7}
], "Luis")); // {nombre: "Luis", nota: 7}
