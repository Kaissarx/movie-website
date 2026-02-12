import '../assets/css/MovieCard.css'
function MovieCard({movie}) {
    function handleFavorite() {
        // Logic to add the movie to favorites
        alert("Added to favorites!");
    }
    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={handleFavorite}>🤍</button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
                <p>{movie.overview.length > 200 ? movie.overview.slice(0,120)+"...":movie.overview}</p>
            </div>
        </div>
    )
}

export default MovieCard