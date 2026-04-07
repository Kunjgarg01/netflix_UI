import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Search from "./Search";
import MovieGrid from "./MovieGrid";

const API_KEY = 'a35824b968b2c10d7b082b5f1b497a92';

export default function Home({ user }) {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterType, setFilterType] = useState("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async (type, pageNum) => {
    let endpoint = 'movie/popular';
    let params = '';
    if (type === 'TV') endpoint = 'tv/popular';
    else if (type === 'Game') {
      endpoint = 'discover/movie';
      params = '&with_genres=28'; // Action genre
    }

    const url = `https://api.themoviedb.org/3/${endpoint}?api_key=${API_KEY}${params}&page=${pageNum}`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      const mapped = data.results.map(m => ({
        id: m.id,
        title: m.title || m.name,
        posterURL: m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : 'https://via.placeholder.com/200x300?text=No+Image',
        type: type === 'TV' ? 'TV' : type === 'Game' ? 'Game' : 'Movie'
      }));
      if (pageNum === 1) {
        setMovies(mapped);
      } else {
        setMovies(prev => [...prev, ...mapped]);
      }
      setHasMore(data.page < data.total_pages);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setMovies([]);
    setHasMore(true);
    setLoading(true);
    fetchData(filterType, 1);
  }, [filterType]);

  useEffect(() => {
    if (page > 1) {
      fetchData(filterType, page);
    }
  }, [page, filterType]);

  useEffect(() => {
    let filteredMovies = movies;
    if (filterType !== "all") {
      filteredMovies = filteredMovies.filter((m) => m.type === filterType);
    }
    if (searchQuery) {
      filteredMovies = filteredMovies.filter((m) =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(m.id).includes(searchQuery)
      );
    }
    setFiltered(filteredMovies);
  }, [movies, filterType, searchQuery]);

  const handleFilter = (type) => {
    setFilterType(type);
    setSearchQuery(""); // Reset search when changing filter
  };

  if (loading && page === 1) {
    return <div style={{ color: 'white', textAlign: 'center', padding: '50px' }}>Loading movies...</div>;
  }

  if (error) {
    return <div style={{ color: 'white', textAlign: 'center', padding: '50px' }}>Error: {error}</div>;
  }

  const topMovie = filtered[0]; // Today's top show

  return (
    <div className="home">
      <Navbar onFilter={handleFilter} onSignIn={() => navigate('/signin-options')} />

      {topMovie && (
        <div className="banner">
          <img src={topMovie.posterURL} alt={topMovie.title} />
          <h2>{topMovie.title}</h2>
        </div>
      )}

      <Search movies={movies} setSearchQuery={setSearchQuery} filterType={filterType} />
      <MovieGrid movies={filtered} hasMore={hasMore} onLoadMore={() => setPage(prev => prev + 1)} />
    </div>
  );
}