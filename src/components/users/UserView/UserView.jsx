import { useState } from "react";
import useUsers from "../../../hooks/useUsers";
import useAuth from "../../../hooks/useAuth";
import { USER_ROLE } from "../../../constants/enums";
import DataState from "../../common/DataState/DataState";
import Modal from "../../common/Modal/Modal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import UserList from "../UserList/UserList";
import UserForm from "../UserForm/UserForm";

// Vista de /users. Usa los estilos compartidos de index.css
// (.page, .panel, .stat-card), por eso no tiene .css propio.
const UserView = () => {
  const { items: users, loading, error, addItem, editItem, removeItem } = useUsers();
  const { isBarber, isSysAdmin, isAdminOrAbove } = useAuth();

  // SysAdmin gestiona a todos; Admin solo a los barberos; el barbero solo mira la lista
  const canManage = (user) => isSysAdmin || (isAdminOrAbove && user.role === USER_ROLE.BARBER);

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);

  // Estado derivado: busca por nombre o email
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const openCreateForm = () => {
    setUserToEdit(null);
    setFormOpen(true);
  };

  const openEditForm = (user) => {
    setUserToEdit(user);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setUserToEdit(null);
  };

  const handleSave = async (values) => {
    if (userToEdit) {
      await editItem(userToEdit.id, values);
    } else {
      await addItem(values);
    }

    closeForm();
  };

  const handleDelete = async () => {
    await removeItem(userToDelete.id);
    setUserToDelete(null);
  };

  return (
    <main className="page">
      <div className="page__content">
        <header className="page-header d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <p className="page-header__label">Administración</p>
            <h1 className="page-header__title">Usuarios</h1>
            <p className="page-header__description">
              Gestioná los usuarios que pueden ingresar al sistema.
            </p>
          </div>

          {!isBarber && (
            <button className="btn btn-primary px-4 py-2" type="button" onClick={openCreateForm}>
              <i className="bi bi-plus-lg me-2" aria-hidden="true" />
              Nuevo usuario
            </button>
          )}
        </header>

        <div className="row g-3 mb-4">
          <div className="col-6 col-lg-3">
            <article className="card card-body h-100 p-4">
              <p className="stat-card__label">Usuarios registrados</p>
              <h2 className="stat-card__value">{loading || error ? "—" : users.length}</h2>
            </article>
          </div>
        </div>

        <section className="card card-body p-3 p-md-4">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
            <div>
              <p className="panel__label">Registros</p>
              <h2 className="panel__title">Todos los usuarios</h2>
            </div>

            <input
              className="form-control search-input"
              type="search"
              placeholder="Buscar usuario..."
              aria-label="Buscar usuario"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <DataState
            loading={loading}
            error={error}
            isEmpty={filteredUsers.length === 0}
            emptyMessage={
              search
                ? "Ningún usuario coincide con la búsqueda."
                : "Todavía no hay usuarios registrados."
            }
          >
            <UserList
              users={filteredUsers}
              canManage={canManage}
              onEdit={openEditForm}
              onDelete={setUserToDelete}
            />
          </DataState>
        </section>
      </div>

      {formOpen && (
        <Modal
          label={userToEdit ? "Editar usuario" : "Nuevo usuario"}
          title={userToEdit ? "Modificar usuario" : "Registrar usuario"}
          onClose={closeForm}
        >
          <UserForm user={userToEdit} onSubmit={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {userToDelete && (
        <ConfirmModal
          title="Eliminar usuario"
          onConfirm={handleDelete}
          onCancel={() => setUserToDelete(null)}
        >
          ¿Seguro que querés eliminar a <strong>{userToDelete.name}</strong>? Ya no va a poder
          ingresar al sistema.
        </ConfirmModal>
      )}
    </main>
  );
};

export default UserView;
