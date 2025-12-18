import axios from './axios.config';

export const registrarVenta = async (items: any[]) => {
  const response = await axios.post('/ventas', {
    items: items.map(i => ({
      tipoProducto: i.tipoProducto,
      productoId: i.productoId,
      cantidad: i.cantidad
    }))
  });

  return response.data;
};
