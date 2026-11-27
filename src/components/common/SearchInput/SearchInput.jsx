import "./SearchInput.css";

// Input de búsqueda controlado: el valor vive en el padre.
const SearchInput = ({ value, onChange, placeholder = "Buscar..." }) => {
  return (
    <div className="search-input">
      <i className="bi bi-search search-input__icon" aria-hidden="true" />

      <input
        className="form-control search-input__field"
        type="search"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
};

export default SearchInput;
