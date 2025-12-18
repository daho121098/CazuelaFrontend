import { useEffect, useState } from 'react';
import { getTamales } from '../api/tamales.api';

const TamalesList = ({ onAdd }: any) => {
  const [tamales, setTamales] = useState<any[]>([]);

  useEffect(() => {
    getTamales().then(setTamales);
  }, []);

  return (
    <>
      {tamales.map(t => (
        <div key={t.id}>
          <strong>{t.nombre}</strong> — Q{t.precio}
          <button
            onClick={() =>
              onAdd({
                tipoProducto: 'Tamal',
                productoId: t.id,
                nombre: t.nombre,
                precio: t.precio,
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

export default TamalesList;
