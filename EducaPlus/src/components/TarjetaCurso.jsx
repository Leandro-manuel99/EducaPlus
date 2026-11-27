
import { Link } from 'react-router-dom';
import { Card, Button, Badge } from 'react-bootstrap';
import useInscripcionStore from '../store/inscripcionStore';

function TarjetaCurso({ curso }) {
    const inscripciones = useInscripcionStore(
        (state) => state.inscripciones
    );

    const agregarInscripcion = useInscripcionStore(
        (state) => state.agregarInscripcion
    );

    const yaInscripto = inscripciones.some(
        (item) => item.id === curso.id
    );

    return (
        <Card className="h-100 shadow-sm border-0">
            <Card.Img
                variant="top"
                src={curso.imagen}
                alt={curso.nombre}
                style={{ height: '200px', objectFit: 'cover' }}
            />

            <Card.Body className="d-flex flex-column">
                <div className="mb-2">
                    <Badge bg="primary">{curso.categoria}</Badge>
                </div>

                <Card.Title>{curso.nombre}</Card.Title>

                <Card.Text className="text-secondary">
                    {curso.descripcion}
                </Card.Text>

                <div className="mt-auto">
                    <p className="mb-1">
                        <strong>Duración:</strong> {curso.duracion}
                    </p>

                    <p className="mb-2">
                        <strong>Nivel:</strong> {curso.nivel}
                    </p>

                    <h4 className="text-primary fw-bold">
                        ${Number(curso.precio).toLocaleString('es-AR')}
                    </h4>

                    <Button
                        variant={yaInscripto ? 'success' : 'primary'}
                        className="w-100 mt-2"
                        onClick={() => agregarInscripcion(curso)}
                        disabled={yaInscripto}
                    >
                        {yaInscripto ? 'Ya estás inscripto' : 'Inscribirme'}
                    </Button>

                    <Button
                        as={Link}
                        to={`/cursos/${curso.id}`}
                        variant="outline-primary"
                        className="w-100 mt-2"
                    >
                        Ver detalles
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}

export default TarjetaCurso;
