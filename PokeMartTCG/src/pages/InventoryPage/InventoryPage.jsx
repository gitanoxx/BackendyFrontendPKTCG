import { useState } from 'react';
import { useInventory } from '../../contexts/InventoryContext';
import { useAuth } from '../../contexts/AuthContext';
import { getCardImage, getCardImageHiRes } from '../../services/spriteService';
import Header from '../../components/Header/Header';
import './InventoryPage.css';

function InventoryPage() {
  const { inventory, getInventoryTotal } = useInventory();
  const { isAuthenticated } = useAuth();
  const [zoomedCard, setZoomedCard] = useState(null);

  if (!isAuthenticated) {
    return (
      <div className="app">
        <div className="imagen-fondo"></div>
        <div className="overlay-container">
          <Header />
          <main className="main-content">
            <div className="panel">
              <h1>📦 Mi Inventario</h1>
              <p className="inventory-empty">Debes iniciar sesión para ver tu inventario</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="imagen-fondo"></div>
      <div className="overlay-container">
        <Header />
        
        <main className="main-content">
          <div className="panel">
            <div className="inventory-header">
              <h1>📦 Mi Inventario</h1>
              <p className="inventory-count">
                {getInventoryTotal() === 0 
                  ? 'No tienes cartas aún' 
                  : `${getInventoryTotal()} carta${getInventoryTotal() > 1 ? 's' : ''} en tu colección`}
              </p>
            </div>
            
            {inventory.length === 0 ? (
              <div className="inventory-empty-container">
                <p className="inventory-empty">Tu inventario está vacío</p>
                <p className="inventory-tip">¡Compra algunas cartas en la tienda!</p>
              </div>
            ) : (
              <div className="inventory-grid">
                {inventory.map(item => (
                  <div key={item.id} className="inventory-card">
                    <div 
                      className="inventory-card-image"
                      onClick={() => setZoomedCard(item)}
                    >
                      <img 
                        src={getCardImage(item.cardId)} 
                        alt={item.name}
                        className="pokemon-card-img"
                      />
                      <div className="quantity-badge">{item.quantity}x</div>
                    </div>
                    <div className="inventory-card-info">
                      <h3 className="inventory-card-name">{item.name}</h3>
                      <p className="inventory-card-set">{item.set}</p>
                      <p className="inventory-card-price">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>

        {/* Visor de carta con zoom */}
        {zoomedCard && (
          <div className="zoom-overlay" onClick={() => setZoomedCard(null)}>
            <img 
              src={getCardImageHiRes(zoomedCard.cardId)} 
              alt={zoomedCard.name}
              className="zoomed-card"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default InventoryPage;
