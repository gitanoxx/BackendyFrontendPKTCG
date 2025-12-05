import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext.jsx';

describe('AuthContext - Test de Registro', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('debe registrar un nuevo usuario correctamente', () => {
    // 1. Preparar el wrapper con el Provider
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;
    
    // 2. Renderizar el hook useAuth
    const { result } = renderHook(() => useAuth(), { wrapper });

    // 3. Ejecutar la función de registro
    act(() => {
      const response = result.current.register('juan123', 'mipass123', 'mipass123');
      
      // 4. Verificar que el registro fue exitoso
      expect(response.success).toBe(true);
      expect(response.message).toBe('Registro exitoso. ¡Bienvenido a PokeMart!');
    });

    // 5. Verificar que el usuario quedó guardado
    expect(result.current.user).not.toBeNull();
    expect(result.current.user.username).toBe('juan123');
    expect(result.current.user.dinero).toBe(30000);
  });
});
