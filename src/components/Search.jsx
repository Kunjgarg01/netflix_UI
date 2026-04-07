import { useState, useEffect } from "react";

export default function Search({ movies, setSearchQuery, filterType }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const getPlaceholder = () => {
    if (filterType === 'TV') return 'Search TV shows...';
    if (filterType === 'Movie') return 'Search movies...';
    if (filterType === 'Game') return 'Search games...';
    return 'Search all...';
  };

  useEffect(() => {
    if (!query) {
      setSuggestions([]);
      setSearchQuery("");
      return;
    }

    const result = movies.filter((m) =>
      m.title.toLowerCase().includes(query.toLowerCase()) ||
      String(m.id).includes(query)
    );

    setSuggestions(result.slice(0, 5));
    setSearchQuery(query);
  }, [query, movies, setSearchQuery]);

  const handleSuggestionClick = (title) => {
    setQuery(title);
    setSuggestions([]);
    setSearchQuery(title);
  };

  return (
    <div className="search-container">
      <input
        className="search"
        placeholder={getPlaceholder()}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((s) => (
            <li key={s.id} onClick={() => handleSuggestionClick(s.title)}>
              {s.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}