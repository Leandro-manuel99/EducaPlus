
import { Container } from 'react-bootstrap';

function Footer() {

    return (
        <footer className="bg-dark text-white py-4 mt-auto">

            <Container className="text-center">

                <h5 className="fw-bold">EducaPlus</h5>

                <p className="mb-1">
                    Aprendé hoy, construí tu futuro.
                </p>

                <small className="text-secondary">
                    © 2026 EducaPlus - Todos los derechos reservados.
                </small>

            </Container>

        </footer>
    );
}

export default Footer;
