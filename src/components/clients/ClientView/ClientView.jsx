import { useState } from "react";
import useClients from "../../../hooks/useClients";
import PageHeader from "../../common/PageHeader/PageHeader";
import SearchInput from "../../common/SearchInput/SearchInput";
import DataState from "../../common/DataState/DataState";
import Modal from "../../common/Modal/Modal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import ClientList from "../ClientList/ClientList";
import ClientForm from "../ClientForm/ClientForm";
import "./ClientView.css";

const ClientView = () => {
  const { clients, loading, error, addClient, editClient, removeClient } = useClients();

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [clientToEdit, setClientToEdit] = useState(null);
  const [clientToDelete, setClientToDelete] = useState(null);

  // Estado derivado: se calcula en cada render, no hace falta guardarlo en useState
  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(search.toLowerCase())
  );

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

  // Si falla, el error lo muestra ClientForm y el modal queda abierto
  const handleSave = async (values) => {
    if (clientToEdit) {
      await editClient(clientToEdit.id, values);
    } else {
      await addClient(values);
    }

    closeForm();
  };

  // Si falla, el error lo muestra ConfirmModal y el modal queda abierto
  const handleDelete = async () => {
    await removeClient(clientToDelete.id);
    setClientToDelete(null);
  };

  return (
    <main className="client-view">
      <PageHeader
        label="Administración"
        title="Clientes"
        description="Gestioná los clientes registrados en la barbería."
      >
        <button className="btn btn-primary client-view__new-button" type="button" onClick={openCreateForm}>
          <i className="bi bi-plus-lg me-2" aria-hidden="true" />
          Nuevo cliente
        </button>
      </PageHeader>

      <section className="client-view__summary">
        <article className="client-view__summary-card">
          <p>Clientes registrados</p>
          <h2>{loading || error ? "—" : clients.length}</h2>
        </article>
      </section>

      <section className="client-view__panel">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
          <div>
            <p className="client-view__panel-label">Registros</p>
            <h2 className="client-view__panel-title">Todos los clientes</h2>
          </div>

          <SearchInput value={search} onChange={setSearch} placeholder="Buscar cliente..." />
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
          <ClientList clients={filteredClients} onEdit={openEditForm} onDelete={setClientToDelete} />
        </DataState>
      </section>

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
          errorMessage="No se pudo eliminar el cliente. Intentá de nuevo."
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
