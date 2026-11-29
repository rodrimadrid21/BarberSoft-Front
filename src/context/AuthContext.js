import { createContext } from "react";

// Estado global de la sesión: { user, login, logout }.
// Lo provee AuthProvider y se lee con el hook useAuth.
const AuthContext = createContext(null);

export default AuthContext;
