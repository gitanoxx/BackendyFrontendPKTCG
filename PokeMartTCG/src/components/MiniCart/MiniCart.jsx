import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import './MiniCart.css';

function MiniCart() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, getCartPrice } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  if (getCartTotal() === 0) return null;

  return (
    <>
      {/* Botón flotante */}
      <button 
        className="mini-cart-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        🛒 {getCartTotal()}
      </button>

      {/* Panel del mini carrito */}
      {isOpen && (
        <div className="mini-cart-panel">
          <div className="mini-cart-header">
            <h3>Mi Carrito</h3>
            <button className="btn-close" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="mini-cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="mini-cart-item">
                <div className="mini-item-info">
                  <div className="mini-item-name-container">
                    <span className="mini-item-name">{item.name}</span>
                    <span className="mini-item-set">{item.set}</span>
                  </div>
                  <span className="mini-item-price">{item.price}</span>
                </div>
                
                <div className="mini-item-controls">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="mini-btn"
                  >
                    -
                  </button>
                  <span className="mini-quantity">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="mini-btn"
                  >
                    +
                  </button>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="mini-btn-remove"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mini-cart-footer">
            <div className="mini-cart-total">
              <strong>Total:</strong> ₽{getCartPrice()}
            </div>
            <button 
              className="mini-btn-checkout"
              onClick={() => {
                setIsOpen(false);
                navigate('/cart');
              }}
            >
              Ir al Carrito
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default MiniCart;
