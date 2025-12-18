import { useEffect, useState } from 'react';
import { getCombos } from '../api/combos.api';

export default function CombosPage() {
  const [combos, setCombos] = useState<any[]>([]);

  useEffect(() => {
    getCombos().then(setCombos);
  }, []);

  return (
    <div>
      <h2>Combos</h2>

      {combos.map(c => (
        <div key={c.id} style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
          <h3>{c.nombre}</h3>
          <p>{c.descripcion}</p>
          <strong>Q{c.precio}</strong>
        </div>
      ))}
    </div>
  );
}
