import UserCard from "../UserCard/UserCard";

// Solo usa utilidades de Bootstrap, por eso no tiene .css propio
const UserList = ({ users, onEdit, onDelete }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default UserList;
