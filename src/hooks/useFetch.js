import { useEffect, useState } from "react";

// fetchFn debe ser estable (de src/api) para que el efecto corra una vez
const useFetch = (fetchFn) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Cleanup: no actualizar si ya se desmontó
    let ignore = false;

    const loadData = async () => {
      try {
        const result = await fetchFn();
        if (!ignore) setData(result);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadData();

    return () => {
      ignore = true;
    };
  }, [fetchFn]);

  return { data, setData, loading, error };
};

export default useFetch;
