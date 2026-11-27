
import { useEffect, useState } from 'react';

import {
    Container,
    Row,
    Col,
    Form,
    Spinner,
    Alert
} from 'react-bootstrap';

import { obtenerCursos } from '../services/cursoService';
import TarjetaCurso from '../components/TarjetaCurso';

function Cursos() {

    const [cursos, setCursos] = useState([]);
    const [busqueda, setBusqueda] = useState('');
    const [categoria, setCategoria] = useState('Todas');
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    // Cargar cursos desde el backend
    useEffect(() => {
        let activo = true;

        obtenerCursos()
            .then((datos) => {
                if (activo) {
                    setCursos(datos);
                }
            })
            .catch((error) => {
                console.error(error);

                if (activo) {
                    setError('No se pudieron cargar los cursos.');
                }
            })
            .finally(() => {
                if (activo) {
                    setCargando(false);
                }
            });

        return () => {
            activo = false;
        };
    }, []);

    // Obtener categorías disponibles
    const categorias = [
        'Todas',
        ...new Set(cursos.map((curso) => curso.categoria))
    ];

    // Filtrar cursos
    const cursosFiltrados = cursos.filter((curso) => {

        const coincideNombre = curso.nombre
            .toLowerCase()
            .includes(busqueda.toLowerCase());

        const coincideCategoria =
            categoria === 'Todas' || curso.categoria === categoria;

        return coincideNombre && coincideCategoria;
    });

    if (cargando) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2">Cargando cursos...</p>
            </Container>
        );
    }

    return (
        <Container className="py-5">

            <div className="text-center mb-5">
                <h1 className="fw-bold">Nuestros cursos</h1>

                <p className="text-secondary">
                    Encontrá el curso ideal para aprender y desarrollar nuevas habilidades.
                </p>
            </div>

            {error && (
                <Alert variant="danger">
                    {error}
                </Alert>
            )}

            {!error && (
                <>
                    {/* Buscador y filtro */}
                    <Row className="mb-4 g-3">

                        <Col md={8}>
                            <Form.Control
                                type="text"
                                placeholder="Buscar un curso..."
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />
                        </Col>

                        <Col md={4}>
                            <Form.Select
                                value={categoria}
                                onChange={(e) => setCategoria(e.target.value)}
                            >
                                {categorias.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </Form.Select>
                        </Col>

                    </Row>

                    <p className="text-secondary mb-4">
                        Se encontraron {cursosFiltrados.length} cursos.
                    </p>

                    {/* Tarjetas reutilizables */}
                    <Row className="g-4">

                        {cursosFiltrados.map((curso) => (
                            <Col key={curso.id} sm={6} lg={4}>
                                <TarjetaCurso curso={curso} />
                            </Col>
                        ))}

                    </Row>

                    {cursosFiltrados.length === 0 && (
                        <Alert variant="info" className="mt-4">
                            No se encontraron cursos con esos criterios.
                        </Alert>
                    )}
                </>
            )}

        </Container>
    );
}

export default Cursos;
