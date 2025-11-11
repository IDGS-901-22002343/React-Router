import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container-fluid px-0">
      {/* Hero Section */}
      <div className="bg-gradient text-white py-5" 
           style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-4">
                {user?.username ? `¡Bienvenido, ${user.username}!` : '¡Bienvenido!'}
              </h1>
              <p className="lead mb-4 fs-5">
                Descubre un mundo de contenido fascinante en nuestro blog. 
                Explora artículos interesantes, comparte tus ideas y únete a nuestra comunidad.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/blog" className="btn btn-light btn-lg rounded-pill px-4 py-2 fw-semibold">
                  <i className="fas fa-newspaper me-2"></i>
                  Explorar Blog
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg rounded-pill px-4 py-2 fw-semibold">
                  <i className="fas fa-info-circle me-2"></i>
                  Conoce Más
                </Link>
              </div>
            </div>
            <div className="col-lg-4 text-center">
              <div className="bg-white rounded-3 p-4 shadow-lg mt-4 mt-lg-0">
                <i className="fas fa-blog text-primary display-1 mb-3"></i>
                <h5 className="text-dark fw-bold">Tu Espacio Digital</h5>
                <p className="text-muted mb-0">
                  Donde las ideas cobran vida
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-5">
        <div className="row text-center mb-5">
          <div className="col">
            <h2 className="fw-bold text-dark">¿Qué encontrarás aquí?</h2>
            <p className="text-muted lead">Descubre todas nuestras características</p>
          </div>
        </div>
        
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 rounded-3">
              <div className="card-body text-center p-4">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="fas fa-newspaper text-white fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">Artículos Interesantes</h5>
                <p className="card-text text-muted">
                  Explora una amplia variedad de posts sobre tecnología, desarrollo, y mucho más.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 rounded-3">
              <div className="card-body text-center p-4">
                <div className="bg-success rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="fas fa-users text-white fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">Comunidad Activa</h5>
                <p className="card-text text-muted">
                  Únete a nuestra comunidad de lectores y comparte tus opiniones.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 rounded-3">
              <div className="card-body text-center p-4">
                <div className="bg-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{ width: '70px', height: '70px' }}>
                  <i className="fas fa-rocket text-white fs-3"></i>
                </div>
                <h5 className="card-title fw-bold">Contenido Fresco</h5>
                <p className="card-text text-muted">
                  Nuevos artículos publicados regularmente para mantenerte actualizado.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="row mt-5 pt-5">
          <div className="col-12 text-center">
            <h3 className="fw-bold mb-4">Nuestra Comunidad en Números</h3>
          </div>
          <div className="col-md-3 col-6 text-center">
            <div className="border rounded-3 p-3">
              <h2 className="text-primary fw-bold">500+</h2>
              <p className="text-muted mb-0">Artículos</p>
            </div>
          </div>
          <div className="col-md-3 col-6 text-center">
            <div className="border rounded-3 p-3">
              <h2 className="text-success fw-bold">10K+</h2>
              <p className="text-muted mb-0">Lectores</p>
            </div>
          </div>
          <div className="col-md-3 col-6 text-center">
            <div className="border rounded-3 p-3">
              <h2 className="text-warning fw-bold">50+</h2>
              <p className="text-muted mb-0">Autores</p>
            </div>
          </div>
          <div className="col-md-3 col-6 text-center">
            <div className="border rounded-3 p-3">
              <h2 className="text-info fw-bold">99%</h2>
              <p className="text-muted mb-0">Satisfacción</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home;