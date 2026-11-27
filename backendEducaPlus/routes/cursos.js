const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const archivo = path.join(__dirname, '../data/cursos.json');

// GET: Obtener todos los cursos
router.get('/', (req, res) => {
    try {
        const datos = fs.readFileSync(archivo, 'utf-8');
        const cursos = JSON.parse(datos);

        res.json(cursos);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los cursos'
        });
    }
});

// GET: Obtener un curso por su ID
router.get('/:id', (req, res) => {
    try {
        const datos = fs.readFileSync(archivo, 'utf-8');
        const cursos = JSON.parse(datos);

        const id = parseInt(req.params.id);

        const curso = cursos.find(curso => curso.id === id);

        if (!curso) {
            return res.status(404).json({
                mensaje: 'Curso no encontrado'
            });
        }

        res.json(curso);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener el curso'
        });
    }
});

module.exports = router;