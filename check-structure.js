const fs = require('fs'); // Módulo para trabajar con sistema de archivos

console.log('=== VERIFICANDO ESTRUCTURA DE DIST ===');

const NOMBRE_PROYECTO = 'proyecto-frontend';//cambiar segun el nombre del proyecto

// Función helper para verificar rutas
const checkPath = (p) => {
    const exists = fs.existsSync(p); // Verifica si la ruta existe
    console.log(`${exists ? '✓' : '✗'} ${p}`);
    if (exists && fs.statSync(p).isDirectory()) {
        const files = fs.readdirSync(p); // Lista archivos del directorio
        console.log(`  Contenido: ${files.join(', ')}`);
    }
};

// Verifica la estructura de directorios esperada
checkPath(path.join(__dirname, 'dist'));
checkPath(path.join(__dirname, 'dist', NOMBRE_PROYECTO ));
checkPath(path.join(__dirname, 'dist', NOMBRE_PROYECTO , 'index.html'));