import { useState } from "react";

// Estado de un formulario controlado + sus errores.
// validate es una función de src/utils/validations.js
const useForm = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setValues({
      ...values,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Devuelve true si no hay errores
  const validateForm = () => {
    const newErrors = validate(values);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { values, errors, setErrors, handleChange, validateForm };
};

export default useForm;
