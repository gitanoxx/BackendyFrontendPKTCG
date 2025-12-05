import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/Header/Header';
import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(username, password);
    
    if (result.success) {
      setMessage(result.message);
      setTimeout(() => navigate('/'), 1000);
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="app">
      <div className="imagen-fondo"></div>
      <div className="overlay-container">
        <Header />
        
        <main className="main-content">
          <div className="panel auth-panel">
            <h1>Iniciar Sesión</h1>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Usuario:</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Contraseña:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  required
                />
              </div>
              
              {message && (
                <p className={`message ${message.includes('exitoso') ? 'success' : 'error'}`}>
                  {message}
                </p>
              )}
              
              <button type="submit" className="btn-submit">
                Ingresar
              </button>
              
              <p className="auth-link">
                ¿No tienes cuenta? <span onClick={() => navigate('/register')}>Regístrate aquí</span>
              </p>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default LoginPage;
