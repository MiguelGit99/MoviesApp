import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Favorites from '../pages/Favorites';
import Layout from '../layouts/Layout'; // El que tiene NavBar y Outlet
import { getPopularMoviesByPages } from '../services/api';

// 1. Definimos las rutas hijas dentro del Layout
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true, // Esto indica que es la ruta por defecto de "/"
        element: <Home />,
        loader: async () => {
            const movies = await getPopularMoviesByPages([1, 2]);
            return { movies };
        }
      },
      {
        path: "favorites",
        element: <Favorites />,
      },
    ],
  },
]);
