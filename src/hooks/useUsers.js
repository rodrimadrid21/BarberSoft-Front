import useCrud from "./useCrud";
import { getUsers, createUser, updateUser, deleteUser } from "../api/UserApi";

// Expone { items, loading, error, addItem, editItem, removeItem } para usuarios
const useUsers = () =>
  useCrud({
    getAll: getUsers,
    create: createUser,
    update: updateUser,
    remove: deleteUser,
  });

export default useUsers;
