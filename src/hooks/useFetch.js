import { useEffect, useState } from "react";

// Pide datos al montar el componente y maneja loading y error.
// fetchFn tiene que ser una función de src/api/ (referencia estable),
// así el efecto corre una sola vez.
const useFetch = (fetchFn) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Si el componente se desmonta antes de que llegue la respuesta,
    // no actualizamos el estado (cleanup del efecto)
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
