import { useState, useEffect } from "react"
import { getPopular, GetMovies } from "../Services/API.js"
import Search from "../components/Search"
import Spinner from "../components/Spinner"
import Card from "../components/Card"
import {test, fetchMyDatabase} from "../Services/appwrite.js"
import hero from "../assets/hero.png"


const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [arr, setArr] = useState([]);
  const [trending, setTrending] = useState([]);
  const [error, setError] = useState(null);

  const loadTrending = async () => {
    const tredningMovies = await fetchMyDatabase();
    setTrending(tredningMovies);
  }

  useEffect(() => {

    loadTrending();
  }, []);
  
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true); 
      setError(null); 
      try {
        const data = !searchTerm.trim() ? await getPopular() : await GetMovies(searchTerm) 
          setArr(data);
           
        if(searchTerm.trim() && data.length > 0) {
          await test(searchTerm, data[0]);
        }
      }
      catch (error) {
          setError(`An error occurred, please try again later`);
        }
      finally {
          setLoading(false); 
      }
    };
    const delayDebounce = setTimeout(() => {
      fetchMovies();
    }, 1000);

    
    return () => {
      clearTimeout(delayDebounce);
    };
  }, [searchTerm]); 

  return (
    <>
     
        <header>
         
          <img src={hero} alt="hero-banner"/>
          <h1>Find <span className="text-gradient">Movies</span> you'll enjoy without the hassle</h1>
           <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />  
        </header>

        {trending.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>
            <ul>
              {trending.map((movie, index )=> (
                <li key={movie.$id}>
                  <p>{index + 1} {movie.title}</p>
                  <img src={movie.url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2 className="mt-10">
            {searchTerm.trim() ? "Search Results" : "Popular Movies"}
              </h2>
              
          {error ? (
            <p className="text-red-500 text-center text-4xl">{error}</p>
              ) : loading ? (
            <Spinner />
                  ) : arr.length === 0 ? <p className="text-red-500 text-center text-4xl">No movies found</p>
                      
                     : (
            <ul>
              {arr.map((movie) => (
                <Card key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
        </>
  )
}
export default Home;
