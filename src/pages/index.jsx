//Creamos el router y su configuración básica
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Blog, { loaderBlogs } from "./Blog";
import NotFound from "./NotFound";
import LayoutPublic from "../layout/LayoutPublic";
import Post, { loaderPost } from "./Post";
import Login from "./Login";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthProvider } from "../context/AuthContext";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LayoutPublic/>,
        errorElement: <NotFound></NotFound>,
        children: [
            {
                path: "/login",
                element: <Login></Login>
            },
            {
                path: "/",
                element: (
                    <ProtectedRoute>
                        <Home></Home>
                    </ProtectedRoute>
                )
            },
            {
                path: "/about",
                element: (
                    <ProtectedRoute>
                        <About></About>
                    </ProtectedRoute>
                )
            },
            {
                path: "/blog",
                element: (
                    <ProtectedRoute>
                        <Blog></Blog>
                    </ProtectedRoute>
                ),
                loader: loaderBlogs
            },
            {
                path: "/blog/:id",
                element: (
                    <ProtectedRoute>
                        <Post></Post>
                    </ProtectedRoute>
                ),
                loader: loaderPost
            }
        ]
    }
]);

function RouterApp() {
    return (
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    );
}

export default RouterApp;