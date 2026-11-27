
import {
    Card,
    Table,
    Button,
    Form,
    Badge
} from 'react-bootstrap';

function Carrito({
    carrito,
    productos,
    totalCarrito,
    unidadesCarrito,
    modificarCantidad,
    eliminarDelCarrito,
    confirmarVenta,
    procesando
}) {
    return (
        <Card className="shadow-sm border-0 mb-4">
            <Card.Body className="p-4">

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Carrito de compras</h5>

                    <Badge bg="primary">
                        {unidadesCarrito} unidades
                    </Badge>
                </div>

                <Table responsive striped hover bordered>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio unitario</th>
                            <th>Cantidad</th>
                            <th>Subtotal</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {carrito.map((item) => (
                            <tr key={item.productoId}>
                                <td>{item.nombreProducto}</td>

                                <td>
                                    $ {item.precioUnitario.toLocaleString('es-AR')}
                                </td>

                                <td style={{ minWidth: '110px' }}>
                                    <Form.Control
                                        type="number"
                                        min="1"
                                        max={
                                            productos.find(
                                                (p) => p.id === item.productoId
                                            )?.stock
                                        }
                                        value={item.cantidad}
                                        onChange={(e) =>
                                            modificarCantidad(
                                                item.productoId,
                                                e.target.value
                                            )
                                        }
                                    />
                                </td>

                                <td>
                                    $ {item.subtotal.toLocaleString('es-AR')}
                                </td>

                                <td>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onClick={() =>
                                            eliminarDelCarrito(item.productoId)
                                        }
                                    >
                                        Quitar
                                    </Button>
                                </td>
                            </tr>
                        ))}

                        {carrito.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center text-secondary">
                                    Todavía no agregaste productos.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div>
                        <span className="text-secondary">
                            Total de la compra
                        </span>

                        <h3>
                            $ {totalCarrito.toLocaleString('es-AR')}
                        </h3>
                    </div>

                    <Button
                        variant="success"
                        size="lg"
                        onClick={confirmarVenta}
                        disabled={carrito.length === 0 || procesando}
                    >
                        {procesando ? 'Procesando...' : 'Confirmar venta'}
                    </Button>
                </div>

            </Card.Body>
        </Card>
    );
}

export default Carrito;
