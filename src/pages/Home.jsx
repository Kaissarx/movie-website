import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react";
import '../assets/css/Home.css'
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.log("Error fetching popular movies:", error);
                setError("Failed to load movies. Please try again later.");

            }
            finally {
                setLoading(false);
             }
        }
        loadPopularMovies();
    }, [])


    const [searchQuery, setSearchQuery] = useState("");

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim())return
        if(loading)return
        setLoading(true);
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);

        }catch(error){
            setError("Failed to search movies. Please try again later.");

        }finally{
            setLoading(false);
        }


        setSearchQuery("");
    };
    return (
        <>
            <div className="home">
                <form onSubmit={handleSearch} className="search-form">
                    <input type="text" placeholder="Search for ..." className="search-input"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit" className="search-button">Search</button>
                </form>
                {error && <div className="error-message">{error}</div>}
                {loading ? <div className="loading">Loading...</div> :  <div className="movies-grid">
                    {movies.map((movie) => (movie.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) && <MovieCard movie={movie} key={movie.id} />))}
                </div>}

            </div>
        </>
    )
}
export default Home