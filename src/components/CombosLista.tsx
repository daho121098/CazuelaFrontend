import { useEffect, useState } from 'react';
import { getCombos } from '../api/combos.api';

const CombosList = ({ onAdd }: any) => {
  const [combos, setCombos] = useState<any[]>([]);

  useEffect(() => {
    getCombos().then(setCombos);
  }, []);

  return (
    <>
      {combos.map(c => (
        <div key={c.id}>
          <strong>{c.nombre}</strong> — Q{c.precio}
          <button
            onClick={() =>
              onAdd({
                tipoProducto: 'Combo',
                productoId: c.id,
                nombre: c.nombre,
                precio: c.precio,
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

export default CombosList;
