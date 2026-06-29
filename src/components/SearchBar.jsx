function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      className="form-control my-3"
      placeholder="Search by First Name, Last Name or Email..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;