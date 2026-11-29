import { useState } from "react";
import AuthContext from "./AuthContext";
import { login as loginRequest } from "../api/AuthApi";
import { saveSession, getStoredUser, clearSession } from "../utils/session";

// Envuelve a toda la app para que cualquier componente sepa quién está logueado.
// El usuario arranca con lo guardado en el navegador (si recargás, no perdés la sesión).
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const login = async (email, password, remember) => {
    const data = await loginRequest(email, password);
    saveSession(data.token, data.user, remember);
    setUser(data.user);
  };

  const logout = () => {
    clearSession();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
