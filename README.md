
# EducaPlus

**Estudiante:** Leandro Manuel Díaz

## Descripción
EducaPlus es una plataforma web de cursos online que permite consultar cursos disponibles e inscribirse de manera sencilla.

## Funcionalidades
- Visualización de cursos disponibles.
- Búsqueda de cursos por nombre.
- Filtro por categoría.
- Consulta del detalle de cada curso.
- Inscripción y eliminación de cursos.
- Prevención de inscripciones duplicadas.
- Cálculo del total de las inscripciones.
- Formulario de contacto con validaciones.

## Tecnologías utilizadas
- React y Vite
- JavaScript
- React Router
- React Bootstrap
- Zustand
- Node.js y Express
- JSON

## API
Se desarrolló una API propia para obtener los cursos.

- `GET /api/cursos`: obtiene todos los cursos.
- `GET /api/cursos/:id`: obtiene un curso por su ID.

## Instalación y ejecución

**Backend:**

```bash
cd backendEducaPlus
npm install
npm run dev
```

**Frontend:** abrir otra terminal y ejecutar:

```bash
cd EducaPlus
npm install
npm run dev
```

Luego ingresar a la dirección que muestra Vite, normalmente `http://localhost:5173`.

## Autor
Leandro Manuel Díaz

Proyecto Integrador - Programación Web II.
