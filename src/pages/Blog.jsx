import React from 'react'
import { Link, useLoaderData } from 'react-router-dom'

const Blog = () => {
    const {blogs} = useLoaderData();

    return (
        <div className="container py-5">
            <div className="text-center mb-5">
                <h1 className="display-4 fw-bold text-dark mb-3">Nuestro Blog</h1>
                <p className="lead text-muted fs-5">
                    Descubre los últimos artículos y noticias sobre desarrollo web
                </p>
            </div>

            {blogs.length > 0 ? (
                <div className="row g-4">
                    {blogs.map(blog => (
                        <div key={blog.id} className="col-md-6 col-lg-4">
                            <div className="card border-0 shadow-sm h-100 rounded-3 transition-all" 
                                 style={{ transition: 'all 0.3s ease' }}>
                                <div className="card-body d-flex flex-column p-4">
                                    <div className="d-flex align-items-center mb-3">
                                        <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                                             style={{ width: '40px', height: '40px' }}>
                                            <i className="fas fa-feather text-white"></i>
                                        </div>
                                        <div>
                                            <small className="text-muted">Post #{blog.id}</small>
                                            <small className="text-muted d-block">
                                                <i className="fas fa-user me-1"></i>
                                                Autor {blog.userId || 'Anónimo'}
                                            </small>
                                        </div>
                                    </div>
                                    
                                    <h5 className="card-title fw-bold text-dark line-clamp-2" 
                                        style={{ 
                                            display: '-webkit-box',
                                            WebkitLineClamp: 2,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden'
                                        }}>
                                        {blog.title}
                                    </h5>
                                    
                                    <p className="card-text text-muted flex-grow-1"
                                       style={{ 
                                            display: '-webkit-box',
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: 'vertical',
                                            overflow: 'hidden'
                                        }}>
                                        {blog.body}
                                    </p>
                                    
                                    <Link 
                                        to={`/blog/${blog.id}`} 
                                        className="btn btn-outline-primary mt-auto rounded-pill d-flex align-items-center justify-content-center"
                                    >
                                        <i className="fas fa-book-open me-2"></i>
                                        Leer Más
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-5">
                    <div className="bg-light rounded-3 p-5">
                        <i className="fas fa-inbox display-1 text-muted mb-3"></i>
                        <h3 className="text-dark mb-3">No hay posts disponibles</h3>
                        <p className="text-muted mb-4">Vuelve más tarde para ver nuevo contenido</p>
                        <button className="btn btn-primary rounded-pill px-4">
                            <i className="fas fa-sync me-2"></i>
                            Recargar
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Blog

export const loaderBlogs = async () => {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts');
    const blogs = await data.json();
    // Limitar a 12 posts para mejor visualización
    return { blogs: blogs.slice(0, 12) };
}