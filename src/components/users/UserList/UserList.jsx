import UserCard from "../UserCard/UserCard";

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
