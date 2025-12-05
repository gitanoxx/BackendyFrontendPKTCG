import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Header from './Header.jsx';
import { AuthProvider } from '../../contexts/AuthContext.jsx';
import { CartProvider } from '../../contexts/CartContext.jsx';

// Wrapper con todos los providers necesarios
const AllProviders = ({ children }) => (
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>{children}</CartProvider>
    </AuthProvider>
  </BrowserRouter>
);

describe('Header Component - Test de Renderizado', () => {
  it('debe mostrar el logo de PokeMart en el header', () => {
    // 1. Renderizar el componente Header con todos sus providers
    render(
      <AllProviders>
        <Header />
      </AllProviders>
    );

    // 2. Buscar el logo por su texto alternativo
    const logo = screen.getByAltText('Logo de PokeMart');
    
    // 3. Verificar que el logo está presente en el documento
    expect(logo).toBeInTheDocument();
    
    // 4. Verificar que es una imagen
    expect(logo.tagName).toBe('IMG');
  });
});
