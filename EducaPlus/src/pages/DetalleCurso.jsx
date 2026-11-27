
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Badge,
    Spinner,
    Alert
} from 'react-bootstrap';

import { obtenerCursoPorId } from '../services/cursoService';
import useInscripcionStore from '../store/inscripcionStore';

function DetalleCurso() {

    const { id } = useParams();

    const [curso, setCurso] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    // Obtener funciones y datos de Zustand
    const inscripciones = useInscripcionStore(
        (state) => state.inscripciones
    );

    const agregarInscripcion = useInscripcionStore(
        (state) => state.agregarInscripcion
    );

    // Obtener el curso seleccionado
    
    useEffect(() => {
    let activo = true;

    obtenerCursoPorId(id)
        .then((datos) => {
            if (activo) {
                setCurso(datos);
                setError('');
            }
        })
        .catch((error) => {
            console.error(error);

            if (activo) {
                setError('No se pudo encontrar el curso solicitado.');
                setCurso(null);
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
    }, [id]);


    // Comprobar si el curso ya está agregado
    const yaInscripto = curso
        ? inscripciones.some((item) => item.id === curso.id)
        : false;

    // Inscribirse en el curso
    const manejarInscripcion = () => {

        if (yaInscripto) {
            setMensaje('Ya estás inscripto en este curso.');
            return;
        }

        agregarInscripcion(curso);
        setMensaje('¡El curso se agregó a tus inscripciones!');
    };

    if (cargando) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2">Cargando curso...</p>
            </Container>
        );
    }

    if (error || !curso) {
        return (
            <Container className="py-5">
                <Alert variant="danger">
                    {error || 'Curso no encontrado.'}
                </Alert>

                <Button as={Link} to="/cursos" variant="primary">
                    Volver a cursos
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">

            <Button
                as={Link}
                to="/cursos"
                variant="outline-secondary"
                className="mb-4"
            >
                ← Volver a cursos
            </Button>

            <Row className="g-4 align-items-center">

                <Col lg={6}>
                    <img
                        src={curso.imagen}
                        alt={curso.nombre}
                        className="img-fluid rounded shadow"
                        style={{
                            width: '100%',
                            height: '350px',
                            objectFit: 'cover'
                        }}
                    />
                </Col>

                <Col lg={6}>

                    <Badge bg="primary" className="mb-3">
                        {curso.categoria}
                    </Badge>

                    <h1 className="fw-bold mb-3">
                        {curso.nombre}
                    </h1>

                    <p className="text-secondary">
                        {curso.descripcionCompleta}
                    </p>

                    <Card className="border-0 shadow-sm mt-4">
                        <Card.Body>

                            <h3 className="text-primary fw-bold">
                                ${Number(curso.precio).toLocaleString('es-AR')}
                            </h3>

                            <hr />

                            <p>
                                <strong>Duración:</strong> {curso.duracion}
                            </p>

                            <p>
                                <strong>Nivel:</strong> {curso.nivel}
                            </p>

                            <p>
                                <strong>Profesor:</strong> {curso.profesor}
                            </p>

                            <p>
                                <strong>Categoría:</strong> {curso.categoria}
                            </p>

                            {mensaje && (
                                <Alert
                                    variant={yaInscripto ? 'info' : 'success'}
                                    className="mt-3"
                                >
                                    {mensaje}
                                </Alert>
                            )}

                            <Button
                                variant={yaInscripto ? 'success' : 'primary'}
                                className="w-100 mt-3"
                                onClick={manejarInscripcion}
                                disabled={yaInscripto}
                            >
                                {yaInscripto
                                    ? 'Ya estás inscripto'
                                    : 'Inscribirme'}
                            </Button>

                        </Card.Body>
                    </Card>

                </Col>

            </Row>

        </Container>
    );
}

export default DetalleCurso;
