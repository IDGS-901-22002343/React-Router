import React from 'react'
import { Outlet, useNavigation } from 'react-router-dom'
import NavBar from '../components/NavBar'

const LayoutPublic = () => {
    const navigation = useNavigation();

    return (
        <>
            <NavBar />
            <main>
                {navigation.state === 'loading' && (
                    <div className='alert alert-info my-5 text-center'>
                        <i className="fas fa-spinner fa-spin me-2"></i>
                        Cargando...
                    </div>
                )}
                <Outlet />
            </main>
            <footer className="bg-dark text-white py-4 mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6">
                            <h5 className="fw-bold">
                                <i className="fas fa-blog me-2"></i>
                                MiBlogApp
                            </h5>
                            <p className="text-muted mb-0">
                                La mejor plataforma para compartir conocimiento y conectar con la comunidad.
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <div className="d-flex justify-content-md-end gap-3 mt-3 mt-md-0">
                                <a href="#" className="text-white text-decoration-none">
                                    <i className="fab fa-facebook fs-5"></i>
                                </a>
                                <a href="#" className="text-white text-decoration-none">
                                    <i className="fab fa-twitter fs-5"></i>
                                </a>
                                <a href="#" className="text-white text-decoration-none">
                                    <i className="fab fa-linkedin fs-5"></i>
                                </a>
                                <a href="#" className="text-white text-decoration-none">
                                    <i className="fab fa-github fs-5"></i>
                                </a>
                            </div>
                            <p className="text-muted mt-2 mb-0">
                                &copy; 2024 MiBlogApp. Todos los derechos reservados.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default LayoutPublic