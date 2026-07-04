import SearchSvg from "../assets/search.svg"
const Search = ({ searchTerm, setSearchTerm }) => {
    
    const changeInputHandler = (e) => {
        const value = e.target.value;
        setSearchTerm(value);
    }
    return (
        <div className="search">
            <div>
                <img src={SearchSvg} alt="search-icon" />
                <input
                    type="text"
                    placeholder="Search through thousands of movies"
                    value={searchTerm}
                    onChange={changeInputHandler}
                />
               
                
            </div>
        </div>
        
    )
}

export default Search;