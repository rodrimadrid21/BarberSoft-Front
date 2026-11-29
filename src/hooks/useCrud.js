import useFetch from "./useFetch";

// Lógica de ABM que comparten todas las entidades.
// Recibe las funciones de su archivo de src/api/ y mantiene la lista
// actualizada en el estado sin volver a pedirla entera.
// Si una operación falla, el error se propaga para que la vista lo muestre.
const useCrud = ({ getAll, create, update, remove }) => {
  const { data: items, setData: setItems, loading, error } = useFetch(getAll);

  const addItem = async (item) => {
    const newItem = await create(item);
    setItems([...items, newItem]);
  };

  const editItem = async (id, item) => {
    const updatedItem = await update(id, item);

    // Si el back no devuelve el objeto (204), usamos los datos que mandamos
    setItems(
      items.map((current) => (current.id === id ? updatedItem || { ...current, ...item } : current))
    );
  };

  const removeItem = async (id) => {
    await remove(id);
    setItems(items.filter((current) => current.id !== id));
  };

  // setItems se expone para operaciones propias de una entidad (ej. cambiar el estado de un turno)
  return { items, setItems, loading, error, addItem, editItem, removeItem };
};

export default useCrud;
