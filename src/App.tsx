import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Tamales from './Pages/Tamales';
import Bebidas from './Pages/Bebidas';
import Combos from './Pages/Combos';
import Ventas from './Pages/Ventas';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/tamales">Tamales</Link> |{" "}
        <Link to="/bebidas">Bebidas</Link> |{" "}
        <Link to="/combos">Combos</Link> |{" "}
        <Link to="/ventas">Ventas</Link>
      </nav>

      <Routes>
        <Route path="/tamales" element={<Tamales />} />
        <Route path="/bebidas" element={<Bebidas />} />
        <Route path="/combos" element={<Combos />} />
        <Route path="/ventas" element={<Ventas />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
