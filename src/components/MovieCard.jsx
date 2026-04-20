import '../css/MovieCard.css'
import { useMovieContext } from '../contexts/MovieContext';

function MovieCard({ movie }) {
    const { addFavorites, removeFavorites, isFavorite } = useMovieContext();
    const favorite = isFavorite(movie.id);
    //console.log('MovieCard render:', movie.title, 'Favorite:', favorite);
    
    function handleFavoriteClick(e) {
        e.preventDefault();

        if (favorite) removeFavorites(movie.id);
        else addFavorites(movie);
        
        //console.log('Add Favorite button clicked for movie:', movie.title);
        //alert('Favorite click!');
    }

    return (
        <>
        <div> {/* este div es necesario para la animacion del mouse hover en el movie-card } */ }
            <div className="movie-card" data-tooltip={movie.overview}>
                <div className="movie-poster" >
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                    <div className="movie-overlay">
                        <button className={`favorite-btn ${favorite ? 'active' : ''}`} onClick={(e) => handleFavoriteClick(e)}>
                            ♥ 
                        </button>
                    </div>
                </div>
                <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie?.release_date?.split('-')[0]}</p>
                </div>
            </div>
        </div>
        </>
    )
}

export default MovieCard