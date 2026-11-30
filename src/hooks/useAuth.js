import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { USER_ROLE } from "../constants/enums";

// Lee la sesión desde el contexto y agrega atajos para preguntar por el rol
const useAuth = () => {
  const { user, login, logout, updateProfile, changePassword } = useContext(AuthContext);

  return {
    user,
    login,
    logout,
    updateProfile,
    changePassword,
    isBarber: user?.role === USER_ROLE.BARBER,
    isSysAdmin: user?.role === USER_ROLE.SYS_ADMIN,
    // Admin o SysAdmin: pueden borrar, gestionar servicios, etc.
    isAdminOrAbove: user?.role === USER_ROLE.ADMIN || user?.role === USER_ROLE.SYS_ADMIN,
  };
};

export default useAuth;
