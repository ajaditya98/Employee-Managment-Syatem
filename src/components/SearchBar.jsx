function SearchBar({
    search,
    setsearch,
}){
    return (
        <input type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e)=>setsearch(e.target.value)}
        className="search-input"/>

    );
}
export default SearchBar;