const api_url = "https://api.themoviedb.org/3";
const api_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const getPopular = async () => {

        const response = await fetch(`${api_url}/movie/popular?api_key=${api_KEY}`);
        const data = await response.json();
        return data.results;
}

export const GetMovies = async (query) => {
        const response = await fetch(`${api_url}/search/movie?api_key=${api_KEY}&query=${query}`);
        const data = await response.json();
        return data.results;
}