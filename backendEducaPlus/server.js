const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

const cursosRouter = require('./routes/cursos');

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.send('API de EducaPlus funcionando correctamente');
});

// Rutas
app.use('/api/cursos', cursosRouter);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor EducaPlus funcionando en http://localhost:${PORT}`);
});