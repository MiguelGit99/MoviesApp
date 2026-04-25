import MovieCard from "../components/MovieCard";
import { useState, useEffect } from 'react'
import { useLoaderData } from 'react-router-dom';
import { searchMovies, getPopularMovies, getPopularMoviesByPages } from "../services/api";
import '../css/Home.css'

function Home() {
    //const { movies: initialMovies } = useLoaderData();
    const { movies: initialMovies } = useLoaderData();

    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState(initialMovies || []);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    // useEffect(() => {
    //     const loadPopularhMovies = async () => {
    //         try {
    //             //const popularMovies = await getPopularMovies();
    //             const popularMovies = await getPopularMoviesByPages([1,2,3]);
    //             //alert(popularMovies.length);
    //             setMovies(popularMovies);
    //         } catch (error) {
    //             console.error('Error fetching movies:', error);
    //             setError(error);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     // setTimeout(() => {
    //     //     loadPopularhMovies();
    //     // }, 2000); // Refresh every N seconds
    //     loadPopularhMovies();
    // }, []);


    // const movies = [
    //     {
    //         id: 1,
    //         title: 'The Shawshank Redemption',
    //         releaseDate: '1994-09-23',
    //     },
    //     {
    //         id: 2,
    //         title: 'The Godfather',
    //         releaseDate: '1972-03-15',
    //     },
    //     {
    //         id: 3,
    //         title: 'The Dark Knight',
    //         releaseDate: '2008-07-18',
    //     },
    //     {
    //         id: 4,
    //         title: 'Pulp Fiction',
    //         releaseDate: '1994-10-14',
    //     }
    // ]

    // function handleSearchSubmit(event) {
    //     event.preventDefault();
    //     const query = event.target.elements.search.value;
    //     console.log('Search query:', query);
    //     alert(`Search for: ${query}`);
    // }

    const handleSearchSubmit = async (event) => {
        event.preventDefault();

        //const query = event.target.elements.search.value;
        console.log('Search query:', searchQuery);
        
        if(!searchQuery.trim()) return; // Prevent empty search
        if(loading) return; // Prevent search while loading

        setLoading(true);
        
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            console.log(`Search for: ${searchQuery} - ${searchResults.length} results found`);
            setError(null);
        } catch (error) {
            console.error('Error searching movies:', error);
            setError(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
        <div className="search-bar">
            <form onSubmit={handleSearchSubmit} className="search-form">
                <input type="text" placeholder="Search movies..." className="search-input" 
                    id="search" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="search-button">Search</button>
            </form>
        </div>

        {error && <p>Error fetching movies: {error.message}</p>}


        {loading ? (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
            // <div className="loading">Loading...</div>
        ) : (
            <div className="home">
                <div className="movies-grid">
                    {Array.isArray(movies) && movies.map((movie, index) => (
                        (movie?.title && movie.title.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()) ||
                        movie?.releaseDate && movie.releaseDate.includes(searchQuery))
                        && (
                            <MovieCard key={movie.id+index} movie={movie} />
                        )
                    ))}
                </div>
            </div>
        )}
        </>
    )
}

export default Home;