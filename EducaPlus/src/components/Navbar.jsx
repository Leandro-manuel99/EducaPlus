
import {
    Container,
    Nav,
    Navbar as BootstrapNavbar,
    Badge
} from 'react-bootstrap';

import { Link } from 'react-router-dom';

import useInscripcionStore from '../store/inscripcionStore';

function Navbar() {

    // Obtener cantidad de inscripciones
    const cantidadInscripciones = useInscripcionStore(
        (state) => state.inscripciones.length
    );

    return (
        <BootstrapNavbar
            expand="lg"
            bg="white"
            className="shadow-sm py-3"
        >
            <Container>

                <BootstrapNavbar.Brand
                    as={Link}
                    to="/"
                    className="fw-bold fs-4 text-primary"
                >
                    EducaPlus
                </BootstrapNavbar.Brand>

                <BootstrapNavbar.Toggle
                    aria-controls="navbar-educaplus"
                />

                <BootstrapNavbar.Collapse id="navbar-educaplus">

                    <Nav className="ms-auto align-items-lg-center gap-lg-3">

                        <Nav.Link as={Link} to="/">
                            Inicio
                        </Nav.Link>

                        <Nav.Link as={Link} to="/cursos">
                            Cursos
                        </Nav.Link>

                        <Nav.Link as={Link} to="/inscripciones">
                            Mis inscripciones{' '}
                            <Badge bg="primary">
                                {cantidadInscripciones}
                            </Badge>
                        </Nav.Link>

                        <Nav.Link as={Link} to="/contacto">
                            Contacto
                        </Nav.Link>

                    </Nav>

                </BootstrapNavbar.Collapse>

            </Container>
        </BootstrapNavbar>
    );
}

export default Navbar;
