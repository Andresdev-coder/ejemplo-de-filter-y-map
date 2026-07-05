const usuarios = [
    { nombre: 'Ana', activo: true },
    { nombre: 'Javier', activo: false },
    { nombre: 'María', activo: true }
];

// Primero filtramos los activos, y luego extraemos solo sus nombres
const nombresActivos = usuarios
    .filter(u => u.activo === true) // Filtra y deja solo a Ana y María
    .map(u => u.nombre);            // Transforma el objeto y se queda solo con el texto del nombre

console.log(nombresActivos); 
// Resultado: ['Ana', 'María']