import MovieCard from "../components/Card";
import { useMovieStore } from "../Store/store.js";
const Favorites = () => {
  
    const favoritesObj = useMovieStore((state) => state.favorites);
    const favorites = Object.values(favoritesObj);
    
    return (  
        <div className="all-movies">
            <h1 className="font-bold mb-10">Current <span className="text-gradient">Favorites</span> List</h1>

            {favorites.length && (<ul>
                {favorites.map((movie) => (<MovieCard movie={movie} key={movie.id} />))}
            </ul>)}

            {!favorites.length && <p className="text-center font-extrabold text-5xl text-white">No favorites yet</p>}
             
        </div>
    )
}

export default Favorites