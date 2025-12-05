import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { InventoryProvider, useInventory } from './InventoryContext.jsx';
import { AuthProvider, useAuth } from './AuthContext.jsx';

const AllProviders = ({ children }) => (
  <AuthProvider>
    <InventoryProvider>{children}</InventoryProvider>
  </AuthProvider>
);

describe('InventoryContext - Test de Inventario', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('debe agregar una carta al inventario del usuario', async () => {
    // 1. Primero crear y loguear un usuario
    const { result: authResult } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    
    act(() => {
      authResult.current.register('maria456', 'pass456', 'pass456');
    });

    // 2. Renderizar el hook de inventario
    const { result: invResult } = renderHook(() => useInventory(), { wrapper: AllProviders });

    // 3. Esperar a que el inventario se cargue
    await waitFor(() => {
      expect(invResult.current.inventory).toBeDefined();
    });

    // 4. Crear una carta de prueba (addToInventory espera un array)
    const cartasInventario = [{
      id: '5',
      name: 'Charizard EX',
      price: 25000,
      image: 'charizard.jpg',
      quantity: 1
    }];

    // 5. Agregar al inventario
    act(() => {
      invResult.current.addToInventory(cartasInventario);
    });

    // 6. Verificar que se agregó correctamente
    await waitFor(() => {
      expect(invResult.current.inventory).toHaveLength(1);
      expect(invResult.current.inventory[0].name).toBe('Charizard EX');
      expect(invResult.current.inventory[0].quantity).toBe(1);
    });
  });
});
