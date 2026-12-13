import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const parsePrice = (costStr) => Number(String(costStr).replace(/[^0-9.]/g, '')) || 0;

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () =>
    cartItems.reduce(
      (total, item) => total + parsePrice(item.cost) * item.quantity,
      0
    );

  const calculateItemSubtotal = (item) =>
    (parsePrice(item.cost) * item.quantity).toFixed(2);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert('Próximamente');
  };

  return (
    <div className="cart-container">
      <h2>Total del Carrito: ${calculateTotalAmount().toFixed(2)}</h2>

      {cartItems.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.name} className="cart-item-card">
            <img src={item.image} alt={item.name} width="100" />
            <div>
              <h3>{item.name}</h3>
              <p>Precio unitario: {item.cost}</p>
              <p>Subtotal: ${calculateItemSubtotal(item)}</p>
              <div>
                <button type="button" onClick={() => handleDecrement(item)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => handleIncrement(item)}>
                  +
                </button>
              </div>
              <button type="button" onClick={() => handleRemove(item.name)}>
                Eliminar
              </button>
            </div>
          </div>
        ))
      )}

      <div className="cart-actions">
        <button type="button" onClick={onContinueShopping}>
          Continuar comprando
        </button>
        <button type="button" onClick={handleCheckout}>
          Pagar
        </button>
      </div>
    </div>
  );
}

export default CartItem;
