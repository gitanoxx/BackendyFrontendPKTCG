import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext.jsx';
import { AuthProvider } from './AuthContext.jsx';

// Wrapper que incluye ambos providers necesarios
const AllProviders = ({ children }) => (
  <AuthProvider>
    <CartProvider>{children}</CartProvider>
  </AuthProvider>
);

describe('CartContext - Test de Agregar al Carrito', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('debe agregar una carta al carrito correctamente', () => {
    // 1. Renderizar el hook useCart con los providers
    const { result } = renderHook(() => useCart(), { wrapper: AllProviders });

    // 2. Crear una carta de prueba (con precio como número para simplicidad)
    const cartaPrueba = {
      id: '1',
      name: 'Pikachu VMAX',
      price: 15000, // Precio como número
      image: 'pikachu.jpg'
    };

    // 3. Agregar la carta al carrito
    act(() => {
      result.current.addToCart(cartaPrueba);
    });

    // 4. Verificar que el carrito tiene 1 item
    expect(result.current.cartItems).toHaveLength(1);
    
    // 5. Verificar que la carta se agregó correctamente
    expect(result.current.cartItems[0].name).toBe('Pikachu VMAX');
    expect(result.current.cartItems[0].quantity).toBe(1);
    
    // 6. Verificar que el total de items es 1
    expect(result.current.getCartTotal()).toBe(1);
    
    // 7. Verificar que el precio total es correcto
    expect(result.current.getCartPrice()).toBe(15000);
  });
});
