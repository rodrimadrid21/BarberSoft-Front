import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { USER_ROLE } from "../constants/enums";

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
    isAdminOrAbove: user?.role === USER_ROLE.ADMIN || user?.role === USER_ROLE.SYS_ADMIN,
  };
};

export default useAuth;
