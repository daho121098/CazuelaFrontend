import { useState } from 'react';
import Tabs from '../components/Tabs';
import TamalesList from '../components/TamalesLista';
import BebidasList from '../components/BebidasLista';
import CombosList from '../components/CombosLista';
import Cart from '../components/Cart';
import { registrarVenta } from '../api/ventas.api';


const VentaPage = () => {
  const [tab, setTab] = useState('Tamales');
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart(prev => {
      const found = prev.find(
        p => p.productoId === item.productoId && p.tipoProducto === item.tipoProducto
      );
      if (found) {
        return prev.map(p =>
          p === found ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, item];
    });
  };

  const confirmarVenta = async () => {
  if (cart.length === 0) {
    alert('El carrito está vacío');
    return;
  }

  try {
    const response = await registrarVenta(cart);
    alert(`Venta registrada correctamente. Total Q${response.total}`);
    setCart([]);
  } catch (error) {
    alert('Error al registrar la venta');
    console.error(error);
  }
};

  return (
    <>
      <h2>Nueva Venta</h2>
      <Tabs active={tab} setActive={setTab} />

      {tab === 'Tamales' && <TamalesList onAdd={addToCart} />}
      {tab === 'Bebidas' && <BebidasList onAdd={addToCart} />}
      {tab === 'Combos' && <CombosList onAdd={addToCart} />}

    <Cart cart={cart} confirmarVenta={confirmarVenta} />
    </>
  );
};

export default VentaPage;
