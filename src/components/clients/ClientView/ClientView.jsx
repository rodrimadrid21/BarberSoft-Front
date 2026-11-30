import { useState } from "react";
import useClients from "../../../hooks/useClients";
import useAuth from "../../../hooks/useAuth";
import DataState from "../../common/DataState/DataState";
import Modal from "../../common/Modal/Modal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import ClientList from "../ClientList/ClientList";
import ClientForm from "../ClientForm/ClientForm";

// Vista de /clients. Usa los estilos compartidos de index.css
// (.page, .panel), por eso no tiene .css propio.
const ClientView = () => {
  const { items: clients, loading, error, addItem, editItem, removeItem } = useClients();
  // Solo Admin y SysAdmin pueden borrar clientes
  const { isAdminOrAbove } = useAuth();

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [clientToEdit, setClientToEdit] = useState(null);
  const [clientToDelete, setClientToDelete] = useState(null);

  // Estado derivado: busca por nombre o teléfono y ordena de la A a la Z
  const filteredClients = clients
    .filter(
      (client) =>
        client.name.toLowerCase().includes(search.toLowerCase()) || client.phone.includes(search)
    )
    .sort((a, b) => a.name.localeCompare(b.name, "es"));

  const openCreateForm = () => {
    setClientToEdit(null);
    setFormOpen(true);
  };

  const openEditForm = (client) => {
    setClientToEdit(client);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setClientToEdit(null);
  };

  // Si falla, el error lo muestra el formulario y el modal queda abierto
  const handleSave = async (values) => {
    if (clientToEdit) {
      await editItem(clientToEdit.id, values);
    } else {
      await addItem(values);
    }

    closeForm();
  };

  // Si falla, el error lo muestra ConfirmModal y el modal queda abierto
  const handleDelete = async () => {
    await removeItem(clientToDelete.id);
    setClientToDelete(null);
  };

  return (
    <main className="page">
      <div className="page__content">
        {/* Igual que la Agenda: el título arriba y, debajo, el subtítulo con el botón */}
        <header className="page-header">
          <p className="page-header__label">Administración</p>
          <h1 className="page-header__title">Clientes</h1>

          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <p className="page-header__description">
              Gestioná los clientes registrados en la barbería.
            </p>

            <button className="btn btn-primary px-4 py-2" type="button" onClick={openCreateForm}>
              <i className="bi bi-plus-lg me-2" aria-hidden="true" />
              Nuevo cliente
            </button>
          </div>
        </header>

        <section className="card card-body p-3 p-md-4">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
            <div>
              <p className="panel__label">Registros</p>
              <h2 className="panel__title">
                Todos los clientes
                {!loading && !error && <span className="panel__count"> · {clients.length}</span>}
              </h2>
            </div>

            <input
              className="form-control search-input"
              type="search"
              placeholder="Buscar por nombre o teléfono..."
              aria-label="Buscar cliente por nombre o teléfono"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <DataState
            loading={loading}
            error={error}
            isEmpty={filteredClients.length === 0}
            emptyMessage={
              search
                ? "Ningún cliente coincide con la búsqueda."
                : "Todavía no hay clientes registrados."
            }
          >
            <ClientList clients={filteredClients} onEdit={openEditForm} onDelete={isAdminOrAbove ? setClientToDelete : null} />
          </DataState>
        </section>
      </div>

      {formOpen && (
        <Modal
          label={clientToEdit ? "Editar cliente" : "Nuevo cliente"}
          title={clientToEdit ? "Modificar cliente" : "Registrar cliente"}
          onClose={closeForm}
        >
          <ClientForm client={clientToEdit} onSubmit={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {clientToDelete && (
        <ConfirmModal
          title="Eliminar cliente"
          onConfirm={handleDelete}
          onCancel={() => setClientToDelete(null)}
        >
          ¿Seguro que querés eliminar a <strong>{clientToDelete.name}</strong>? Esta acción no se
          puede deshacer.
        </ConfirmModal>
      )}
    </main>
  );
};

export default ClientView;
