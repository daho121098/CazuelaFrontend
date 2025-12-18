import { useEffect, useState } from 'react';
import { getTamales } from '../api/tamales.api';
import type { Tamal } from '../models/Tamal';

export default function Products() {
  const [tamales, setTamales] = useState<Tamal[]>([]);

  useEffect(() => {
    getTamales().then(setTamales);
  }, []);

  return (
    <>
      <h2>Catálogo de Tamales</h2>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Masa</th>
            <th>Relleno</th>
            <th>Envoltura</th>
            <th>Picante</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          {tamales.map(t => (
            <tr key={t.id}>
              <td>{t.tipoMasa}</td>
              <td>{t.relleno}</td>
              <td>{t.envoltura}</td>
              <td>{t.nivelPicante}</td>
              <td>Q{t.precio}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
