
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
    Container,
    Row,
    Col,
    Card,
    Table,
    Button,
    Badge,
    Spinner,
    Alert
} from 'react-bootstrap';

import { obtenerCursos } from '../services/cursoService';

function Inicio() {

    const [cursos, setCursos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    // Obtener cursos del backend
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

    const totalCursos = cursos.length;

    const totalCategorias = new Set(
        cursos.map((curso) => curso.categoria)
    ).size;

    const cursosPrincipiantes = cursos.filter(
        (curso) => curso.nivel === 'Principiante'
    ).length;

    const ultimosCursos = [...cursos]
        .sort((a, b) => Number(b.id) - Number(a.id))
        .slice(0, 5);

    if (cargando) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2">Cargando panel...</p>
            </Container>
        );
    }

    return (
        <Container className="py-4">

            <div className="mb-4">
                <h2>Bienvenido a EducaPlus</h2>
                <p className="text-secondary">
                    Tu plataforma de aprendizaje online.
                </p>
            </div>

            {error && (
                <Alert variant="danger">
                    {error}
                </Alert>
            )}

            {!error && (
                <>
                    <Row className="g-3 mb-4">

                        <Col md={4}>
                            <Card className="shadow-sm border-0 h-100">
                                <Card.Body>
                                    <Card.Subtitle className="text-secondary mb-2">
                                        Total de cursos
                                    </Card.Subtitle>
                                    <Card.Title className="display-5 fw-bold">
                                        {totalCursos}
                                    </Card.Title>
                                    <Card.Text className="text-secondary">
                                        Cursos disponibles
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="shadow-sm border-0 h-100">
                                <Card.Body>
                                    <Card.Subtitle className="text-secondary mb-2">
                                        Categorías
                                    </Card.Subtitle>
                                    <Card.Title className="display-5 fw-bold text-primary">
                                        {totalCategorias}
                                    </Card.Title>
                                    <Card.Text className="text-secondary">
                                        Áreas de aprendizaje
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                        <Col md={4}>
                            <Card className="shadow-sm border-0 h-100">
                                <Card.Body>
                                    <Card.Subtitle className="text-secondary mb-2">
                                        Nivel principiante
                                    </Card.Subtitle>
                                    <Card.Title className="display-5 fw-bold text-success">
                                        {cursosPrincipiantes}
                                    </Card.Title>
                                    <Card.Text className="text-secondary">
                                        Cursos para comenzar
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>

                    </Row>

                    <Card className="shadow-sm border-0 mb-4">
                        <Card.Body>
                            <h5 className="mb-3">Explorá EducaPlus</h5>

                            <Button
                                as={Link}
                                to="/cursos"
                                variant="primary"
                                className="me-2 mb-2"
                            >
                                Ver cursos
                            </Button>

                            <Button
                                as={Link}
                                to="/inscripciones"
                                variant="outline-primary"
                                className="mb-2"
                            >
                                Mis inscripciones
                            </Button>
                        </Card.Body>
                    </Card>

                    <Card className="shadow-sm border-0">
                        <Card.Body>

                            <h5 className="mb-3">
                                Cursos disponibles
                            </h5>

                            <Table responsive hover striped>
                                <thead className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        <th>Curso</th>
                                        <th>Categoría</th>
                                        <th>Precio</th>
                                        <th>Nivel</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {ultimosCursos.map((curso) => (
                                        <tr key={curso.id}>
                                            <td>{curso.id}</td>
                                            <td>{curso.nombre}</td>
                                            <td>{curso.categoria}</td>
                                            <td>
                                                ${Number(curso.precio).toLocaleString('es-AR')}
                                            </td>
                                            <td>
                                                <Badge bg="success">
                                                    {curso.nivel}
                                                </Badge>
                                            </td>
                                        </tr>
                                    ))}

                                    {ultimosCursos.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="text-center">
                                                Todavía no hay cursos disponibles.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </Table>

                        </Card.Body>
                    </Card>
                </>
            )}

        </Container>
    );
}

export default Inicio;
