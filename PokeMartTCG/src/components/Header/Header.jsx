import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import logoPokemart from '../../assets/logo_pokemart.png';

function Header() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartTotal } = useCart();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <img 
        src={logoPokemart} 
        className='logoPokemart' 
        alt="Logo de PokeMart"
        onClick={() => navigate('/')}
        style={{ cursor: 'pointer' }}
      />
      
      {/* Mostrar dinero si está autenticado */}
      {isAuthenticated && (
        <div className="user-money">
          <span className="money-label">Dinero:</span>
          <span className="money-amount">₽{user.dinero.toLocaleString()}</span>
        </div>
      )}
      
      <div className="buttons-container">
        <div className="auth-buttons">
          {!isAuthenticated ? (
            <>
              <button className="btn-Login" onClick={() => navigate('/login')}>
                Login
              </button>
              <button className="btn-Register" onClick={() => navigate('/register')}>
                Register
              </button>
            </>
          ) : (
            <button className="btn-Logout" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          )}
        </div>
        
        <div className="nav-buttons">
          <button 
            className="btn-Inventario"
            onClick={() => navigate('/inventory')}
          >
            Inventario
          </button>
          <button 
            className="btn-Carrito"
            onClick={() => navigate('/cart')}
          >
            Carrito {getCartTotal() > 0 && <span className="cart-badge">{getCartTotal()}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
