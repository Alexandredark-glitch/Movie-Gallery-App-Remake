import NoImg from "../assets/no-movie.png";
import star from "../assets/star.svg";
import {useMovieStore} from "../Store/store.js"
const Card = ({ movie }) => {
    
    const addToFavorites = useMovieStore((state) => state.addFavorites);
    const removeFromFavorites = useMovieStore((state) => state.removeFavorite);
    
    const favorited = useMovieStore((state) => Boolean(state.favorites[movie.id]));
    
    const handleClick = () => {
        if (favorited) {
            removeFromFavorites(movie.id);
        }
        else {
            addToFavorites(movie);
        }
    }

    return (
        <div className="movie-card relative overflow-hidden ">
             <div className="relative aspect-2/3 overflow-hidden w-full group">
                
                <div className={`absolute bg-black/60 inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`} />
                
                <img 
                    src={movie.poster_path ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}` : NoImg} 
                    alt={movie.title}
                    className="w-full h-full object-cover"
                />


                <button 
                    onClick={handleClick} 
                    className={`absolute top-4 right-4 text-2xl p-1 z-20 cursor-pointer ${favorited ? "text-red-500" : "text-white"} opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:scale-110`}
                >
                   ♡
                </button>
            </div>


            <div className="mt-4">
                <h3>{movie.title}</h3>
                <div className="content">

                    <div className="rating">
                        <img src={star} alt="rating" />
                        <p>{movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}</p>
                    </div>
                    <span>•</span>
                    <p className="lang">{movie.original_language}</p>
                    <span>•</span>
                    <p className="year">{ movie.release_date ? movie.release_date.split("-")[0] : "N/A" }</p>
                </div>
            </div>            
    </div>
            )
}
export default Card