
import { Link } from 'react-router-dom';

import {
    Container,
    Row,
    Col,
    Card,
    Button,
    Alert,
    Badge
} from 'react-bootstrap';

import useInscripcionStore from '../store/inscripcionStore';

function Inscripciones() {

    // Obtener datos y funciones de Zustand
    const inscripciones = useInscripcionStore(
        (state) => state.inscripciones
    );

    const eliminarInscripcion = useInscripcionStore(
        (state) => state.eliminarInscripcion
    );

    const vaciarInscripciones = useInscripcionStore(
        (state) => state.vaciarInscripciones
    );

    // Calcular cantidad y precio total
    const cantidadCursos = inscripciones.length;

    const total = inscripciones.reduce(
        (acumulado, curso) => acumulado + Number(curso.precio),
        0
    );

    return (
        <Container className="py-5">

            <div className="mb-4">
                <h1 className="fw-bold">Mis inscripciones</h1>

                <p className="text-secondary">
                    Administrá los cursos en los que deseas inscribirte.
                </p>
            </div>

            {inscripciones.length === 0 ? (

                <Alert variant="info" className="text-center py-4">
                    <h5>Todavía no tenés inscripciones.</h5>

                    <p>
                        Explorá nuestro catálogo y elegí los cursos que te interesen.
                    </p>

                    <Button as={Link} to="/cursos" variant="primary">
                        Explorar cursos
                    </Button>
                </Alert>

            ) : (

                <>
                    {/* Resumen de inscripciones */}
                    <Row className="g-3 mb-4">

                        <Col md={6}>
                            <Card className="shadow-sm border-0 h-100">
                                <Card.Body>
                                    <Card.Subtitle className="text-secondary mb-2">
                                        Cursos seleccionados
                                    </Card.Subtitle>

                                    <Card.Title className="display-5 fw-bold">
                                        {cantidadCursos}
                                    </Card.Title>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={6}>
                            <Card className="shadow-sm border-0 h-100">
                                <Card.Body>
                                    <Card.Subtitle className="text-secondary mb-2">
                                        Importe total
                                    </Card.Subtitle>

                                    <Card.Title className="display-5 fw-bold text-primary">
                                        ${total.toLocaleString('es-AR')}
                                    </Card.Title>
                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                    {/* Listado de cursos */}
                    <h4 className="mb-3">Cursos seleccionados</h4>

                    <Row className="g-3">

                        {inscripciones.map((curso) => (

                            <Col md={6} key={curso.id}>

                                <Card className="shadow-sm border-0 h-100">
                                    <Row className="g-0 h-100">

                                        <Col xs={4}>
                                            <Card.Img
                                                src={curso.imagen}
                                                alt={curso.nombre}
                                                className="h-100 rounded-start"
                                                style={{
                                                    objectFit: 'cover',
                                                    minHeight: '180px'
                                                }}
                                            />
                                        </Col>

                                        <Col xs={8}>
                                            <Card.Body className="d-flex flex-column">

                                                <Badge bg="primary" className="align-self-start mb-2">
                                                    {curso.categoria}
                                                </Badge>

                                                <Card.Title>
                                                    {curso.nombre}
                                                </Card.Title>

                                                <p className="text-secondary mb-1">
                                                    Duración: {curso.duracion}
                                                </p>

                                                <h5 className="text-primary fw-bold mt-2">
                                                    ${Number(curso.precio).toLocaleString('es-AR')}
                                                </h5>

                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    className="mt-auto"
                                                    onClick={() => eliminarInscripcion(curso.id)}
                                                >
                                                    Eliminar inscripción
                                                </Button>

                                            </Card.Body>
                                        </Col>

                                    </Row>
                                </Card>

                            </Col>

                        ))}

                    </Row>

                    {}
                    <div className="d-flex flex-wrap gap-2 justify-content-between mt-4">

                        <Button
                            as={Link}
                            to="/cursos"
                            variant="outline-primary"
                        >
                            Agregar más cursos
                        </Button>

                        <Button
                            variant="danger"
                            onClick={vaciarInscripciones}
                        >
                            Vaciar inscripciones
                        </Button>

                    </div>
                </>
            )}

        </Container>
    );
}

export default Inscripciones;
