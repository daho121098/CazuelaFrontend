import { useEffect, useState } from 'react';
import { getBebidas } from '../api/bebidas.api';

const BebidasList = ({ onAdd }: any) => {
  const [bebidas, setBebidas] = useState<any[]>([]);

  useEffect(() => {
    getBebidas().then(setBebidas);
  }, []);

  return (
    <>
      {bebidas.map(b => (
        <div key={b.id}>
          <strong>{b.nombre}</strong> — Q{b.precio}
          <button
            onClick={() =>
              onAdd({
                tipoProducto: 'Bebida',
                productoId: b.id,
                nombre: b.nombre,
                precio: b.precio,
                cantidad: 1
              })
            }
          >
            Agregar
          </button>
        </div>
      ))}
    </>
  );
};

export default BebidasList;
