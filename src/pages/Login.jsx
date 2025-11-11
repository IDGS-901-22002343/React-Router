import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (username.trim() && password.trim()) {
      login({ 
        username: username.trim(), 
        role: 'user',
        email: `${username.trim()}@example.com`,
        joinDate: new Date().toLocaleDateString()
      });
      navigate('/');
    } else {
      alert('Por favor ingresa usuario y contraseña');
    }
  };

  return (
    <div className="container-fluid vh-100" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="row h-100 justify-content-center align-items-center">
        <div className="col-md-5 col-lg-4">
          <div className="card shadow-lg border-0 rounded-3">
            <div className="card-body p-5">
              <div className="text-center mb-4">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '60px', height: '60px' }}>
                  <i className="fas fa-lock text-white fs-4"></i>
                </div>
                <h2 className="card-title fw-bold text-dark">Bienvenido</h2>
                <p className="text-muted">Ingresa a tu cuenta</p>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Usuario</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="fas fa-user text-muted"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control border-start-0"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Ingresa tu usuario"
                      style={{ paddingLeft: '0' }}
                    />
                  </div>
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-semibold">Contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="fas fa-key text-muted"></i>
                    </span>
                    <input
                      type="password"
                      className="form-control border-start-0"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Ingresa tu contraseña"
                      style={{ paddingLeft: '0' }}
                    />
                  </div>
                </div>
                
                <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold rounded-3">
                  <i className="fas fa-sign-in-alt me-2"></i>
                  Iniciar Sesión
                </button>
              </form>
              
              <div className="text-center mt-4">
                <small className="text-muted">
                  <i className="fas fa-info-circle me-1"></i>
                  Puedes usar cualquier usuario y contraseña
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;