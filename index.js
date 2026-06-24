
// 1. IMPORTAR EXPRESS

const express = require('express');


// 2. CREAR LA APLICACIÓN

const app = express();


// 3. PUERTO DEL SERVIDOR

const PORT = 3000;


// 4. MIDDLEWARE (para entender JSON)

app.use(express.json());


// 5. ENDPOINT 1: GET /hola

app.get('/hola', (req, res) => {
    res.json({
        mensaje: '¡Bienvenido a la API de estudiantes!'
    });
});


// 6. ENDPOINT 2: GET /saludo

app.get('/saludo', (req, res) => {
    // Obtener el nombre de los parámetros de la URL
    const nombre = req.query.nombre;
    
    // Verificar si se envió el nombre
    if (!nombre || nombre.trim() === '') {
        return res.status(400).json({
            error: 'Debe de ingresar el nombre del estudiante'
        });
    }
    
    // Enviar el saludo
    res.json({
        mensaje: `Hola ${nombre}`
    });
});


// 7. INICIAR EL SERVIDOR

app.listen(PORT, () => {
    console.log('-----------------------------------');
    console.log(` Servidor corriendo en:`);
    console.log(`   http://localhost:${PORT}`);
    console.log('-----------------------------------');
    console.log(' Endpoints disponibles:');
    console.log(`   GET http://localhost:${PORT}/hola`);
    console.log(`   GET http://localhost:${PORT}/saludo?nombre=TuNombre`);
    console.log('-----------------------------------');
    console.log('Presiona Ctrl+C para detener el servidor');
});