
import { useState } from 'react';

import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button,
    Alert
} from 'react-bootstrap';

function Contacto() {

    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [asunto, setAsunto] = useState('');
    const [mensaje, setMensaje] = useState('');

    const [errores, setErrores] = useState({});
    const [enviado, setEnviado] = useState(false);

    // Validar formulario
    const validarFormulario = () => {

        const nuevosErrores = {};

        if (!nombre.trim()) {
            nuevosErrores.nombre = 'Ingresá tu nombre.';
        }

        if (!email.trim()) {
            nuevosErrores.email = 'Ingresá tu correo electrónico.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nuevosErrores.email = 'Ingresá un correo electrónico válido.';
        }

        if (!asunto.trim()) {
            nuevosErrores.asunto = 'Ingresá un asunto.';
        }

        if (!mensaje.trim()) {
            nuevosErrores.mensaje = 'Escribí tu consulta.';
        } else if (mensaje.trim().length < 10) {
            nuevosErrores.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
        }

        setErrores(nuevosErrores);

        return Object.keys(nuevosErrores).length === 0;
    };

    // Enviar formulario
    const manejarEnvio = (e) => {
        e.preventDefault();

        setEnviado(false);

        if (validarFormulario()) {

            console.log('Datos del formulario:', {
                nombre,
                email,
                asunto,
                mensaje
            });

            setEnviado(true);

            setNombre('');
            setEmail('');
            setAsunto('');
            setMensaje('');
        }
    };

    return (
        <Container className="py-5">

            <div className="text-center mb-5">
                <h1 className="fw-bold">Contacto</h1>

                <p className="text-secondary">
                    ¿Tenés alguna consulta? Estamos para ayudarte.
                </p>
            </div>

            <Row className="justify-content-center">

                <Col lg={7}>

                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-4">

                            {enviado && (
                                <Alert variant="success">
                                    ¡Formulario enviado correctamente!
                                    Nos pondremos en contacto con vos.
                                </Alert>
                            )}

                            <Form onSubmit={manejarEnvio} noValidate>

                                <Form.Group className="mb-3">
                                    <Form.Label>Nombre completo</Form.Label>

                                    <Form.Control
                                        type="text"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        isInvalid={!!errores.nombre}
                                        placeholder="Ingresá tu nombre"
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errores.nombre}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Correo electrónico</Form.Label>

                                    <Form.Control
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        isInvalid={!!errores.email}
                                        placeholder="ejemplo@correo.com"
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errores.email}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Asunto</Form.Label>

                                    <Form.Control
                                        type="text"
                                        value={asunto}
                                        onChange={(e) => setAsunto(e.target.value)}
                                        isInvalid={!!errores.asunto}
                                        placeholder="Motivo de tu consulta"
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errores.asunto}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Mensaje</Form.Label>

                                    <Form.Control
                                        as="textarea"
                                        rows={5}
                                        value={mensaje}
                                        onChange={(e) => setMensaje(e.target.value)}
                                        isInvalid={!!errores.mensaje}
                                        placeholder="Escribí tu consulta..."
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errores.mensaje}
                                    </Form.Control.Feedback>
                                </Form.Group>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-100"
                                >
                                    Enviar consulta
                                </Button>

                            </Form>

                        </Card.Body>
                    </Card>

                </Col>

            </Row>

        </Container>
    );
}

export default Contacto;
