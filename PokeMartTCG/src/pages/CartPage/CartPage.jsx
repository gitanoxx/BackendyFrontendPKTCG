import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useInventory } from '../../contexts/InventoryContext';
import { getCardImage } from '../../services/spriteService';
import Header from '../../components/Header/Header';
import './CartPage.css';

function CartPage() {
  const navigate = useNavigate();
  const { user, updateMoney } = useAuth();
  const { cartItems, removeFromCart, updateQuantity, getCartPrice, checkout } = useCart();
  const { refreshInventory } = useInventory();
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    const totalPrice = getCartPrice();
    
    // Validar que hay dinero suficiente
    if (user.dinero < totalPrice) {
      setMessage('❌ No tienes suficiente dinero para esta compra');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setIsProcessing(true);
    
    try {
      const result = await checkout();
      
      if (result.success) {
        // Actualizar dinero del usuario
        updateMoney(result.newBalance);
        
        // Recargar inventario
        await refreshInventory();
        
        // Mostrar mensaje de éxito
        setMessage('✅ ¡Compra exitosa! Las cartas se agregaron a tu inventario');
        
        // Redirigir después de 2 segundos
        setTimeout(() => {
          setMessage('');
          navigate('/inventory');
        }, 2000);
      } else {
        setMessage(`❌ ${result.message}`);
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error en checkout:', error);
      setMessage('❌ Error al procesar la compra');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="app">
      <div className="imagen-fondo"></div>
      <div className="overlay-container">
        <Header />
        
        <main className="main-content">
          <div className="panel">
            <h1>🛒 Tu Carrito</h1>
            
            {cartItems.length === 0 ? (
              <p className="cart-empty">Tu carrito está vacío</p>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <img 
                        src={getCardImage(item.cardId)} 
                        alt={item.name}
                        className="cart-item-image"
                      />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <p className="cart-item-set">Set: {item.set}</p>
                        <p className="cart-item-price">{item.price} c/u</p>
                      </div>
                      <div className="cart-item-actions">
                        <div className="quantity-controls">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="btn-quantity"
                          >
                            -
                          </button>
                          <span className="quantity">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="btn-quantity"
                          >
                            +
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="btn-remove"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="cart-summary">
                  {message && (
                    <p className={`checkout-message ${message.includes('exitosa') ? 'success' : 'error'}`}>
                      {message}
                    </p>
                  )}
                  <h2>Total: ₽{getCartPrice()}</h2>
                  <p className="user-balance">Tu dinero: ₽{user.dinero}</p>
                  <button 
                    className="btn-checkout"
                    onClick={handleCheckout}
                    disabled={isProcessing || !!message}
                  >
                    {isProcessing ? 'Procesando...' : 'Comprar'}
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default CartPage;
