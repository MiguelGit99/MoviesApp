import '../css/Favorites.css'
import MovieCard from '../components/MovieCard';
import { useMovieContext } from '../contexts/MovieContext';

function Favorites() {
    const { favorites } = useMovieContext();

    return (
        <div className="favorites">
            <h2>Favorite Movies</h2>
            {favorites.length > 0 ? (
                <div className="favorites-grid">
                    {favorites.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                        )
                    )}
                </div>
            ) : (
                <div className="favorites-empty">
                    <h2>Not Favorite Movies Yet</h2>
                </div>
            )}
        </div>
    );
}

export default Favorites;
