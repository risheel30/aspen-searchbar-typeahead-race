import { useState, useEffect, useRef } from 'react';

export function useSearchQuery(query, debounceMs = 150) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const url = '/api/search?q=' + encodeURIComponent(query);
      setLoading(true);
      fetch(url)
        .then((r) => r.json())
        .then((data) => {
          setResults(data.results);
        })
        .catch((e) => {
          setError(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }, debounceMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [query, debounceMs]);

  return { results, loading, error };
}
