import { useState } from "react";

// Si onSubmit falla, su mensaje queda como error general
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
      // También al guardar bien: hay forms que no se cierran
      setSaving(false);
    }
  };

  return { values, errors, saving, handleChange, handleSubmit };
};

export default useForm;
