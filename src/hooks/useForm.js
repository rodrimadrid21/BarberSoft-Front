import { useState } from "react";

// Formulario controlado: valores, errores, validación y envío.
// - validate: función de src/utils/validations.js
// - onSubmit: recibe los valores ya validados (puede ser async).
//   Si falla, su mensaje se muestra como error general del formulario.
const useForm = (initialValues, validate, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setValues({
      ...values,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSaving(true);

    try {
      await onSubmit(values);
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      // Siempre se apaga: hay formularios que quedan abiertos después de guardar (Configuración)
      setSaving(false);
    }
  };

  return { values, errors, saving, handleChange, handleSubmit };
};

export default useForm;
