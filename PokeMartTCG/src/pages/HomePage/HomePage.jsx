import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import Header from '../../components/Header/Header';
import MiniCart from '../../components/MiniCart/MiniCart';
import { getCardImage } from '../../services/spriteService';
import { API_ENDPOINTS } from '../../config/api';
import './HomePage.css'

function HomePage() {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const [pokemonCards, setPokemonCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_ENDPOINTS.PRODUCTS);
      if (response.ok) {
        const data = await response.json();
        setPokemonCards(data);
      }
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (card) => {
    addToCart(card);
  };

  return (
    <div className="app">
      <div className="imagen-fondo"></div>
      <div className="overlay-container">
        <Header />
        
        <main className="main-content">
          <div className="panel">
            <h1>¡Bienvenido a PokeMart TCG!</h1>
            <p>Tu tienda oficial de cartas Pokémon</p>
            <h2 className="section-title">Cartas Destacadas</h2>
            {loading ? (
              <p>Cargando productos...</p>
            ) : (
              <div className="cards-grid">
                {pokemonCards.map(card => (
                <div key={card.id} className="tcg-card">
                  <div className="card-image">
                    <img 
                      src={getCardImage(card.cardId)} 
                      alt={card.name}
                      className="pokemon-card-img"
                    />
                  </div>
                  <div className="card-info">
                    <h3 className="card-name">{card.name}</h3>
                    <p className="card-set">{card.set}</p>
                    <p className="card-price">{card.price}</p>
                    
                    {!isAuthenticated ? (
                      <button className="btn-login-required" disabled>
                        Inicia Sesión
                      </button>
                    ) : (
                      <button 
                        className="btn-add-to-cart"
                        onClick={() => handleAddToCart(card)}
                      >
                        Agregar al Carrito
                      </button>
                    )}
                  </div>
                </div>
              ))}
              </div>
            )}
          </div>
        </main>
        
        {/* Mini carrito flotante */}
        {isAuthenticated && <MiniCart />}
      </div>
    </div>  
  )
}
export default HomePage