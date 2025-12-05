import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { API_ENDPOINTS } from '../config/api';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar carrito del backend al iniciar
  useEffect(() => {
    if (user) {
      loadCart();
    } else {
      setCartItems([]);
    }
  }, [user]);

  const loadCart = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const response = await fetch(API_ENDPOINTS.CART(user.id));
      if (response.ok) {
        const data = await response.json();
        // Aplanar la estructura: combinar product con el item
        const flattenedData = data.map(item => ({
          id: item.product.id,
          cartItemId: item.id,
          name: item.product.name,
          price: item.product.price,
          cardId: item.product.cardId,
          set: item.product.set,
          quantity: item.quantity
        }));
        setCartItems(flattenedData);
      }
    } catch (error) {
      console.error('Error cargando carrito:', error);
    } finally {
      setLoading(false);
    }
  };

  // Agregar item al carrito
  const addToCart = async (card) => {
    if (!user) return;
    
    try {
      const response = await fetch(API_ENDPOINTS.CART_ADD(user.id), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: card.id,
          quantity: 1
        })
      });

      if (response.ok) {
        await loadCart();
      }
    } catch (error) {
      console.error('Error agregando al carrito:', error);
    }
  };

  // Quitar item del carrito
  const removeFromCart = async (cardId) => {
    if (!user) return;
    
    // Encontrar el cartItemId correspondiente
    const item = cartItems.find(item => item.id === cardId);
    if (!item) return;
    
    try {
      const response = await fetch(API_ENDPOINTS.CART_REMOVE(user.id, item.cartItemId), {
        method: 'DELETE'
      });

      if (response.ok) {
        await loadCart();
      }
    } catch (error) {
      console.error('Error eliminando del carrito:', error);
    }
  };

  // Actualizar cantidad de un item
  const updateQuantity = async (cardId, newQuantity) => {
    if (!user) return;
    
    if (newQuantity <= 0) {
      removeFromCart(cardId);
      return;
    }

    // Encontrar el cartItemId correspondiente
    const item = cartItems.find(item => item.id === cardId);
    if (!item) return;

    try {
      const response = await fetch(API_ENDPOINTS.CART_UPDATE(user.id, item.cartItemId), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity: newQuantity })
      });

      if (response.ok) {
        await loadCart();
      }
    } catch (error) {
      console.error('Error actualizando cantidad:', error);
    }
  };

  // Vaciar carrito
  const clearCart = async () => {
    if (!user) return;
    
    try {
      const response = await fetch(API_ENDPOINTS.CART_CLEAR(user.id), {
        method: 'DELETE'
      });

      if (response.ok) {
        setCartItems([]);
      }
    } catch (error) {
      console.error('Error vaciando carrito:', error);
    }
  };

  // Calcular total de items
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // Calcular precio total (quitar el símbolo ₽ y convertir a número)
  const getCartPrice = () => {
    return cartItems.reduce((total, item) => {
      // Manejar tanto strings como números
      let price;
      if (typeof item.price === 'string') {
        price = parseInt(item.price.replace('₽', '').replace(/,/g, ''));
      } else {
        price = item.price;
      }
      return total + (price * item.quantity);
    }, 0);
  };

  // Realizar checkout
  const checkout = async () => {
    if (!user) return { success: false, message: 'Usuario no autenticado' };
    
    try {
      const response = await fetch(API_ENDPOINTS.CART_CHECKOUT(user.id), {
        method: 'POST'
      });

      const data = await response.json();

      if (response.ok) {
        setCartItems([]);
        return { success: true, message: data.message, newBalance: data.newBalance };
      } else {
        return { success: false, message: data.message || 'Error al procesar la compra' };
      }
    } catch (error) {
      console.error('Error en checkout:', error);
      return { success: false, message: 'Error de conexión con el servidor' };
    }
  };

  const value = {
    cartItems,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartPrice,
    checkout
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
