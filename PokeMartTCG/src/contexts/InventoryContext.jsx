import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { API_ENDPOINTS } from '../config/api';

const InventoryContext = createContext();

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory debe usarse dentro de InventoryProvider');
  }
  return context;
};

export const InventoryProvider = ({ children }) => {
  const { user } = useAuth();
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);

  // Cargar inventario del usuario desde el backend
  useEffect(() => {
    if (user) {
      loadInventory();
    } else {
      setInventory([]);
    }
  }, [user]);

  const loadInventory = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const response = await fetch(API_ENDPOINTS.INVENTORY(user.id));
      if (response.ok) {
        const data = await response.json();
        // Aplanar la estructura: combinar product con el item
        const flattenedData = data.map(item => ({
          id: item.product.id,
          inventoryItemId: item.id,
          name: item.product.name,
          price: item.product.price,
          cardId: item.product.cardId,
          set: item.product.set,
          quantity: item.quantity
        }));
        setInventory(flattenedData);
      }
    } catch (error) {
      console.error('Error cargando inventario:', error);
    } finally {
      setLoading(false);
    }
  };

  // Recargar inventario (útil después de una compra)
  const refreshInventory = async () => {
    await loadInventory();
  };

  // Obtener total de cartas en inventario
  const getInventoryTotal = () => {
    return inventory.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    inventory,
    loading,
    refreshInventory,
    getInventoryTotal
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
};
