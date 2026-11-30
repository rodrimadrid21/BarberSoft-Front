import { useState } from "react";
import AuthContext from "./AuthContext";
import { login as loginRequest, updateMyProfile, changeMyPassword } from "../api/AuthApi";
import { saveSession, getStoredUser, clearSession, updateStoredUser } from "../utils/session";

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

  // Edita el perfil propio y actualiza el usuario en el estado y en el navegador
  // (así el nombre nuevo se ve enseguida en la barra lateral)
  const updateProfile = async (profile) => {
    const updatedUser = await updateMyProfile(profile);
    updateStoredUser(updatedUser);
    setUser(updatedUser);
  };

  const changePassword = (currentPassword, newPassword) =>
    changeMyPassword({ currentPassword, newPassword });

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
