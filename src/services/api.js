const API_KEY = '8288b2d4455d99ecb3b0ebf9eb0e92bb'
const BASE_URL = 'https://api.themoviedb.org/3'

export const getPopularMovies = async (page) => {
    try {
        if (!page) page = 1;
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-MX&page=${page}`);
        if (!response.ok) {
            throw new Error('Failed to fetch movies');
        }
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error fetching movies:', error);
        throw error;
    }
}

export const getPopularMoviesByPages = async (pagesArray) => {
    try {
        //const allMovies = [];
        // for (const page of pagesArray) {
        //     const movies = await getPopularMovies(page);
        //     allMovies.push(...movies);
        // }

        // 1. Creamos un arreglo de promesas (sin usar await todavía)
        const moviePromises = pagesArray.map(page => getPopularMovies(page));

        // 2. Esperamos a que todas las promesas se resuelvan en paralelo
        const results = await Promise.all(moviePromises);

        // 3. Aplanamos el arreglo de arreglos en uno solo
        const allMovies = results.flat();

        return allMovies;
    } catch (error) {
        console.error('Error fetching movies by pages:', error);
        throw error;
    }
};


export const searchMovies = async (query) => {
    try {
        const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`); 
        if (!response.ok) {
            throw new Error('Failed to search movies');
        }
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error searching movies:', error);
        throw error;
    }
}

