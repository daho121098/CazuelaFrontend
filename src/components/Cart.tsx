import type { Item } from '../models/Item.ts';

interface Props {
  cart: Item[];
  confirmarVenta: () => void;
}

const Cart = ({ cart, confirmarVenta }: Props) => {
  const total = cart.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );

  return (
    <div>
      <h3>Carrito</h3>

      {cart.map((item, index) => (
        <div key={index}>
          {item.nombre} x {item.cantidad} — Q{item.precio * item.cantidad}
        </div>
      ))}

      <hr />
      <strong>Total: Q{total}</strong>

      <br />
      <button onClick={confirmarVenta}>Confirmar Venta</button>
    </div>
  );
};

export default Cart;
