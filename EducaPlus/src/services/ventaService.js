
import api from './api';

// Obtener todas las ventas
export const obtenerVentas = async () => {
    const respuesta = await api.get('/ventas');
    return respuesta.data;
};

// Registrar una venta
export const crearVenta = async (venta) => {
    const respuesta = await api.post('/ventas', venta);
    return respuesta.data;
};
