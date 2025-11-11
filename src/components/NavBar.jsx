import React, { useState, useRef, useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showUserCard, setShowUserCard] = useState(false);
  const userCardRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setShowUserCard(false);
  }

  const toggleUserCard = () => {
    setShowUserCard(!showUserCard);
  }

  // Cerrar la card al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userCardRef.current && !userCardRef.current.contains(event.target)) {
        setShowUserCard(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        {/* Brand */}
        <NavLink to="/" className="navbar-brand fw-bold">
          <i className="fas fa-blog me-2"></i>
          MiBlogApp
        </NavLink>

        {/* Toggle button para móviles */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Contenido del navbar */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Links de navegación */}
          <div className="navbar-nav me-auto">
            {user ? (
              <>
                <NavLink to="/" className="nav-link">
                  <i className="fas fa-home me-1"></i>
                  Inicio
                </NavLink>
                <NavLink to="/about" className="nav-link">
                  <i className="fas fa-info-circle me-1"></i>
                  Acerca de
                </NavLink>
                <NavLink to="/blog" className="nav-link">
                  <i className="fas fa-newspaper me-1"></i>
                  Blog
                </NavLink>
              </>
            ) : (
              <NavLink to="/login" className="nav-link">
                <i className="fas fa-sign-in-alt me-1"></i>
                Login
              </NavLink>
            )}
          </div>

          {/* User menu */}
          {user && (
            <div className="position-relative" ref={userCardRef}>
              <button 
                className="btn btn-outline-light rounded-circle d-flex align-items-center justify-content-center"
                style={{ 
                  width: '45px', 
                  height: '45px', 
                  fontSize: '16px',
                  fontWeight: 'bold',
                  border: '2px solid rgba(255,255,255,0.8)'
                }}
                onClick={toggleUserCard}
              >
                {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
              </button>
              
              {/* Card de usuario */}
              {showUserCard && (
                <div 
                  className="card position-absolute end-0 mt-2 border-0 shadow-lg"
                  style={{ 
                    width: '250px',
                    zIndex: 1000
                  }}
                >
                  <div className="card-header bg-primary text-white py-3">
                    <div className="d-flex align-items-center">
                      <div 
                        className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center me-3"
                        style={{ 
                          width: '45px', 
                          height: '45px',
                          fontSize: '16px',
                          fontWeight: 'bold'
                        }}
                      >
                        {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <h6 className="card-title mb-0 fw-bold">{user.username}</h6>
                        <small className="opacity-75">{user.email || 'usuario@ejemplo.com'}</small>
                      </div>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <small className="text-muted d-block">
                        <i className="fas fa-user-tag me-2"></i>
                        {user.role || 'Usuario'}
                      </small>
                      <small className="text-muted">
                        <i className="fas fa-calendar me-2"></i>
                        Miembro desde {user.joinDate || 'hoy'}
                      </small>
                    </div>
                    <hr />
                    <button 
                      className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center"
                      onClick={handleLogout}
                    >
                      <i className="fas fa-sign-out-alt me-2"></i>
                      Cerrar Sesión
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default NavBar