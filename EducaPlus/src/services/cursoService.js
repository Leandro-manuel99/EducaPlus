
const API_URL = 'http://localhost:3000/api/cursos';

// Obtener todos los cursos
export async function obtenerCursos() {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
        throw new Error('Error al obtener los cursos');
    }

    return await respuesta.json();
}

// Obtener un curso por su ID
export async function obtenerCursoPorId(id) {
    const respuesta = await fetch(`${API_URL}/${id}`);

    if (!respuesta.ok) {
        throw new Error('Error al obtener el curso');
    }

    return await respuesta.json();
}
