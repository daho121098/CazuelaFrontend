import { useEffect, useState } from 'react';
import { getBebidas } from '../api/bebidas.api';
import type { Bebida } from '../models/Bebida';

export default function Bebidas() {
  const [bebidas, setBebidas] = useState<Bebida[]>([]);

  useEffect(() => {
    getBebidas().then(setBebidas);
  }, []);

  return (
    <div>
      <h2>Bebidas</h2>
      <ul>
        {bebidas.map(b => (
          <li key={b.id}>
            {b.tipo} - {b.presentacion} - Q{b.precio}
          </li>
        ))}
      </ul>
    </div>
  );
}
