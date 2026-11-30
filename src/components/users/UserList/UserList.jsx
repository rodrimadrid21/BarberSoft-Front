import UserCard from "../UserCard/UserCard";

// Solo usa utilidades de Bootstrap, por eso no tiene .css propio
// canManage(user) dice si el usuario logueado puede editar/borrar a ese usuario;
// currentUserId sirve para marcar su propia tarjeta con "Vos"
const UserList = ({ users, currentUserId, canManage, onEdit, onDelete }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          isCurrentUser={user.id === currentUserId}
          onEdit={canManage(user) ? onEdit : null}
          onDelete={canManage(user) ? onDelete : null}
        />
      ))}
    </div>
  );
};

export default UserList;
