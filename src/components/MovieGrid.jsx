import { useRef, useCallback, useState, useMemo } from "react";

export default function MovieGrid({ movies, hasMore, onLoadMore }) {
  const [visibleCount, setVisibleCount] = useState(20);
  const observer = useRef();

  const visibleMovies = useMemo(() => movies.slice(0, visibleCount), [movies, visibleCount]);

  const lastMovieRef = useCallback((node) => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (visibleCount < movies.length) {
          setVisibleCount(prev => Math.min(prev + 20, movies.length));
        } else if (hasMore) {
          onLoadMore();
        }
      }
    });

    if (node) observer.current.observe(node);
  }, [visibleCount, movies.length, hasMore, onLoadMore]);

  return (
    <div className="grid">
      {visibleMovies.map((m, i) => (
        <div
          key={m.id}
          ref={i === visibleMovies.length - 1 ? lastMovieRef : null}
          className="card"
        >
          <img src={m.posterURL} alt={m.title} />
          <p>{m.title}</p>
        </div>
      ))}
    </div>
  );
}