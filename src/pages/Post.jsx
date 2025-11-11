import React from 'react'
import { useLoaderData, Link } from 'react-router-dom'

const Post = () => {
    const { post } = useLoaderData();

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    {/* Breadcrumb */}
                    <nav aria-label="breadcrumb" className="mb-4">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to="/" className="text-decoration-none">
                                    <i className="fas fa-home me-1"></i>
                                    Inicio
                                </Link>
                            </li>
                            <li className="breadcrumb-item">
                                <Link to="/blog" className="text-decoration-none">
                                    Blog
                                </Link>
                            </li>
                            <li className="breadcrumb-item active" aria-current="page">
                                Post #{post.id}
                            </li>
                        </ol>
                    </nav>

                    {/* Post Header */}
                    <div className="text-center mb-5">
                        <div className="bg-primary rounded-pill d-inline-flex align-items-center justify-content-center px-3 py-1 mb-3">
                            <small className="text-white fw-semibold">
                                <i className="fas fa-tag me-1"></i>
                                Post #{post.id}
                            </small>
                        </div>
                        <h1 className="display-5 fw-bold text-dark mb-3">{post.title}</h1>
                        <div className="d-flex justify-content-center align-items-center text-muted gap-4">
                            <small>
                                <i className="fas fa-user me-1"></i>
                                Por Autor {post.userId || 'Anónimo'}
                            </small>
                            <small>
                                <i className="fas fa-calendar me-1"></i>
                                Publicado hoy
                            </small>
                            <small>
                                <i className="fas fa-clock me-1"></i>
                                5 min lectura
                            </small>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="card border-0 shadow-lg rounded-3 mb-5 overflow-hidden">
                        <div className="card-body p-0">
                            <div className="bg-gradient text-white text-center py-5" 
                                 style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                                <i className="fas fa-newspaper display-1 mb-3 opacity-75"></i>
                                <h3 className="fw-bold">Contenido Destacado</h3>
                            </div>
                        </div>
                    </div>

                    {/* Post Content */}
                    <div className="card border-0 shadow-sm rounded-3">
                        <div className="card-body p-5">
                            <article className="fs-5 lh-base text-dark">
                                <p className="lead fst-italic text-muted mb-4">
                                    "{post.body.charAt(0).toUpperCase() + post.body.slice(1)}"
                                </p>
                                
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
                                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis 
                                    nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                </p>
                                
                                <p>
                                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
                                    eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, 
                                    sunt in culpa qui officia deserunt mollit anim id est laborum.
                                </p>

                                <blockquote className="blockquote bg-light p-4 rounded-3 border-start-4 border-primary my-4">
                                    <p className="mb-2 fst-italic">
                                        "El conocimiento se comparte, la sabiduría se construye en comunidad."
                                    </p>
                                    <footer className="blockquote-footer mt-2">
                                        Filosofía de <cite title="Source Title">Nuestro Blog</cite>
                                    </footer>
                                </blockquote>

                                <p>
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
                                    doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
                                    veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                                </p>
                            </article>

                            {/* Tags */}
                            <div className="mt-5 pt-4 border-top">
                                <h6 className="fw-bold mb-3">
                                    <i className="fas fa-tags me-2"></i>
                                    Etiquetas:
                                </h6>
                                <div className="d-flex flex-wrap gap-2">
                                    {['React', 'JavaScript', 'Desarrollo Web', 'Tutorial'].map(tag => (
                                        <span key={tag} className="badge bg-secondary rounded-pill px-3 py-2">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="d-flex justify-content-between mt-4">
                        <Link to="/blog" className="btn btn-outline-primary rounded-pill px-4">
                            <i className="fas fa-arrow-left me-2"></i>
                            Volver al Blog
                        </Link>
                        <button className="btn btn-primary rounded-pill px-4">
                            <i className="fas fa-share-alt me-2"></i>
                            Compartir
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Post

export const loaderPost = async ({ params }) => {
    const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
    const post = await data.json();
    return { post };
}