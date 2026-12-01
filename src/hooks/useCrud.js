import useFetch from "./useFetch";

// ABM común: actualiza la lista sin volver a pedirla
const useCrud = ({ getAll, create, update, remove }) => {
  const { data: items, setData: setItems, loading, error } = useFetch(getAll);

  const addItem = async (item) => {
    const newItem = await create(item);
    setItems([...items, newItem]);
  };

  const editItem = async (id, item) => {
    const updatedItem = await update(id, item);

    // Con 204 se usan los datos enviados
    setItems(
      items.map((current) => (current.id === id ? updatedItem || { ...current, ...item } : current))
    );
  };

  const removeItem = async (id) => {
    await remove(id);
    setItems(items.filter((current) => current.id !== id));
  };

  return { items, setItems, loading, error, addItem, editItem, removeItem };
};

export default useCrud;
