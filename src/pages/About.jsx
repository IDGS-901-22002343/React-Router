import React from 'react';

const About = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          {/* Header Section */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-dark mb-4">Acerca de Nosotros</h1>
            <p className="lead text-muted fs-5">
              Conoce más sobre nuestra misión, visión y el equipo detrás de este proyecto.
            </p>
          </div>

          {/* Mission Section */}
          <div className="row align-items-center mb-5">
            <div className="col-md-6">
              <div className="bg-primary rounded-3 p-4 text-white h-100">
                <h3 className="fw-bold mb-3">
                  <i className="fas fa-bullseye me-2"></i>
                  Nuestra Misión
                </h3>
                <p className="mb-0">
                  Crear una plataforma donde desarrolladores y entusiastas de la tecnología 
                  puedan compartir conocimientos, experiencias y aprender unos de otros en 
                  un ambiente colaborativo y amigable.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="bg-gradient rounded-3 p-4 text-white h-100" 
                   style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <h3 className="fw-bold mb-3">
                  <i className="fas fa-eye me-2"></i>
                  Nuestra Visión
                </h3>
                <p className="mb-0">
                  Ser la comunidad de referencia para desarrollores hispanohablantes, 
                  fomentando el crecimiento profesional y el intercambio de ideas innovadoras 
                  en el mundo del desarrollo web.
                </p>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="card border-0 shadow-lg rounded-3 mb-5">
            <div className="card-body p-5">
              <h2 className="text-center fw-bold mb-4">Nuestro Equipo</h2>
              <div className="row g-4">
                <div className="col-md-4 text-center">
                  <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '120px', height: '120px' }}>
                    <i className="fas fa-user-tie text-primary fs-1"></i>
                  </div>
                  <h5 className="fw-bold">Desarrollador Frontend</h5>
                  <p className="text-muted">
                    Especialista en React, Vue.js y experiencias de usuario increíbles.
                  </p>
                </div>
                
                <div className="col-md-4 text-center">
                  <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '120px', height: '120px' }}>
                    <i className="fas fa-server text-success fs-1"></i>
                  </div>
                  <h5 className="fw-bold">Desarrollador Backend</h5>
                  <p className="text-muted">
                    Experto en Node.js, bases de datos y arquitecturas escalables.
                  </p>
                </div>
                
                <div className="col-md-4 text-center">
                  <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '120px', height: '120px' }}>
                    <i className="fas fa-paint-brush text-warning fs-1"></i>
                  </div>
                  <h5 className="fw-bold">Diseñador UI/UX</h5>
                  <p className="text-muted">
                    Creador de interfaces intuitivas y experiencias memorables.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="row text-center g-4">
            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-body py-4">
                  <h3 className="fw-bold text-primary display-6">500+</h3>
                  <p className="text-muted mb-0">Artículos Publicados</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-body py-4">
                  <h3 className="fw-bold text-success display-6">10K+</h3>
                  <p className="text-muted mb-0">Usuarios Activos</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-body py-4">
                  <h3 className="fw-bold text-warning display-6">2+</h3>
                  <p className="text-muted mb-0">Años de Experiencia</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card border-0 shadow-sm rounded-3 h-100">
                <div className="card-body py-4">
                  <h3 className="fw-bold text-info display-6">24/7</h3>
                  <p className="text-muted mb-0">Soporte Activo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About;