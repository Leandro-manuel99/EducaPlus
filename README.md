
# EducaPlus

**Estudiante:** Leandro Manuel Díaz

## Nombre del proyecto

EducaPlus - Plataforma de cursos online.

## Descripción

EducaPlus es una aplicación web que permite explorar cursos online, consultar sus características y gestionar inscripciones de manera sencilla.

## Funcionalidades implementadas

- Página de inicio con información y estadísticas de los cursos.
- Catálogo de cursos.
- Buscador por nombre.
- Filtro por categoría.
- Detalle individual de cada curso.
- Inscripción a cursos.
- Prevención de inscripciones duplicadas.
- Eliminación de inscripciones.
- Cálculo del importe total.
- Persistencia de inscripciones mediante localStorage.
- Formulario de contacto con validaciones.
- Navegación entre páginas.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- React Router DOM
- React Bootstrap
- Zustand
- CSS

### Backend
- Node.js
- Express
- CORS
- JSON

## API utilizada

Se desarrolló una API REST propia utilizando Node.js y Express.

La API permite consultar los cursos almacenados en un archivo JSON.

Endpoints implementados:

- GET `/api/cursos`: obtiene todos los cursos.
- GET `/api/cursos/:id`: obtiene el detalle de un curso según su identificador.

Dirección local de la API:

`http://localhost:3000/api/cursos`

## Instalación y ejecución

### 1. Descargar el proyecto

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ejecutar el backend

Abrir una terminal:

```bash
cd backendEducaPlus
npm install
npm run dev
```

El servidor estará disponible en:

`http://localhost:3000`

### 3. Ejecutar el frontend

Abrir una segunda terminal:

```bash
cd EducaPlus
npm install
npm run dev
```

Vite mostrará la dirección local para ingresar a la aplicación, normalmente:

`http://localhost:5173`

## Autor

Leandro Manuel Díaz

Proyecto integrador de Programación Web II.
