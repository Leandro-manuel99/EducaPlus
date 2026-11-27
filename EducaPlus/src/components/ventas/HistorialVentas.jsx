
import {
    Card,
    Table,
    Badge
} from 'react-bootstrap';

function HistorialVentas({ ventas }) {

    return (
        <Card className="shadow-sm border-0 mt-4">
            <Card.Body className="p-4">

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Historial de ventas</h5>

                    <Badge bg="primary">
                        {ventas.length} ventas
                    </Badge>
                </div>

                {ventas.length === 0 ? (
                    <p className="text-secondary">
                        Todavía no hay ventas registradas.
                    </p>
                ) : (
                    <Table responsive striped hover>
                        <thead>
                            <tr>
                                <th>Número</th>
                                <th>Fecha</th>
                                <th>Productos</th>
                                <th>Total</th>
                            </tr>
                        </thead>

                        <tbody>
                            {ventas
                                .slice()
                                .reverse()
                                .map((venta) => (
                                    <tr key={venta.id}>
                                        <td>#{venta.id}</td>

                                        <td>
                                            {new Date(venta.fecha).toLocaleString('es-AR')}
                                        </td>

                                        <td>
                                            {venta.productos
                                                ? venta.productos.map((item) =>
                                                    `${item.nombreProducto} (x${item.cantidad})`
                                                ).join(', ')
                                                : `${venta.nombreProducto} (x${venta.cantidad})`}
                                        </td>

                                        <td>
                                            <strong>
                                                $ {Number(venta.total).toLocaleString('es-AR')}
                                            </strong>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </Table>
                )}

            </Card.Body>
        </Card>
    );
}

export default HistorialVentas;
