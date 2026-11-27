
import { Routes, Route } from 'react-router-dom';

import Layout from '../components/Layout';

import Inicio from '../pages/Inicio';
import Cursos from '../pages/Cursos';
import DetalleCurso from '../pages/DetalleCurso';
import Inscripciones from '../pages/Inscripciones';
import Contacto from '../pages/Contacto';

function AppRouter() {

    return (
        <Routes>

            <Route path="/" element={<Layout />}>

                <Route index element={<Inicio />} />

                <Route path="cursos" element={<Cursos />} />

                <Route path="cursos/:id" element={<DetalleCurso />} />

                <Route path="inscripciones" element={<Inscripciones />} />

                <Route path="contacto" element={<Contacto />} />

            </Route>

        </Routes>
    );
}

export default AppRouter;
