import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from '../../components/Header/Header';
import './RegisterPage.css';

function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(username, password, confirmPassword);
    
    if (result.success) {
      setMessage(result.message);
      setTimeout(() => navigate('/'), 1500);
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
            <h1>Crear Cuenta</h1>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Usuario:</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Mínimo 3 caracteres"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Contraseña:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 4 caracteres"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Confirmar Contraseña:</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repite tu contraseña"
                  required
                />
              </div>
              
              {message && (
                <p className={`message ${message.includes('exitoso') || message.includes('Bienvenido') ? 'success' : 'error'}`}>
                  {message}
                </p>
              )}
              
              <button type="submit" className="btn-submit">
                Registrarse
              </button>
              
              <p className="auth-link">
                ¿Ya tienes cuenta? <span onClick={() => navigate('/login')}>Inicia sesión aquí</span>
              </p>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}

export default RegisterPage;
