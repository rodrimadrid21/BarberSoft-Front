import { useState } from "react";
import useServices from "../../../hooks/useServices";
import useAuth from "../../../hooks/useAuth";
import DataState from "../../common/DataState/DataState";
import Modal from "../../common/Modal/Modal";
import ConfirmModal from "../../common/ConfirmModal/ConfirmModal";
import ServiceList from "../ServiceList/ServiceList";
import ServiceForm from "../ServiceForm/ServiceForm";

// Vista de /services. Usa los estilos compartidos de index.css
// (.page, .panel), por eso no tiene .css propio.
const ServiceView = () => {
  const { items: services, loading, error, addItem, editItem, removeItem } = useServices();
  // El barbero solo ve los servicios; Admin y SysAdmin los gestionan
  const { isAdminOrAbove } = useAuth();

  const [search, setSearch] = useState("");
  // "all" | "active" | "inactive"
  const [activeFilter, setActiveFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [serviceToEdit, setServiceToEdit] = useState(null);
  const [serviceToDelete, setServiceToDelete] = useState(null);

  // Estados derivados: se calculan en cada render
  // Activos primero y, dentro de cada grupo, de la A a la Z
  const filteredServices = services
    .filter((service) => service.name.toLowerCase().includes(search.toLowerCase()))
    .filter(
      (service) =>
        activeFilter === "all" ||
        (activeFilter === "active" && service.isActive) ||
        (activeFilter === "inactive" && !service.isActive)
    )
    .sort((a, b) => Number(b.isActive) - Number(a.isActive) || a.name.localeCompare(b.name, "es"));

  const openCreateForm = () => {
    setServiceToEdit(null);
    setFormOpen(true);
  };

  const openEditForm = (service) => {
    setServiceToEdit(service);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setServiceToEdit(null);
  };

  const handleSave = async (values) => {
    if (serviceToEdit) {
      await editItem(serviceToEdit.id, values);
    } else {
      await addItem(values);
    }

    closeForm();
  };

  const handleDelete = async () => {
    await removeItem(serviceToDelete.id);
    setServiceToDelete(null);
  };

  return (
    <main className="page">
      <div className="page__content">
        {/* Igual que la Agenda: el título arriba y, debajo, el subtítulo con el botón */}
        <header className="page-header">
          <p className="page-header__label">Administración</p>
          <h1 className="page-header__title">Servicios</h1>

          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <p className="page-header__description">
              Gestioná los servicios disponibles, su duración y precio.
            </p>

            {isAdminOrAbove && (
              <button className="btn btn-primary px-4 py-2" type="button" onClick={openCreateForm}>
                <i className="bi bi-plus-lg me-2" aria-hidden="true" />
                Nuevo servicio
              </button>
            )}
          </div>
        </header>

        <section className="card card-body p-3 p-md-4">
          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
            <div>
              <p className="panel__label">Catálogo</p>
              <h2 className="panel__title">
                Servicios disponibles
                {!loading && !error && <span className="panel__count"> · {services.length}</span>}
              </h2>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-2">
              <select
                className="form-select"
                aria-label="Filtrar por estado"
                value={activeFilter}
                onChange={(event) => setActiveFilter(event.target.value)}
              >
                <option value="all">Todos</option>
                <option value="active">Activos</option>
                <option value="inactive">Inactivos</option>
              </select>

              <input
                className="form-control search-input"
                type="search"
                placeholder="Buscar servicio..."
                aria-label="Buscar servicio"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <DataState
            loading={loading}
            error={error}
            isEmpty={filteredServices.length === 0}
            emptyMessage={
              search || activeFilter !== "all"
                ? "Ningún servicio coincide con los filtros."
                : "Todavía no hay servicios cargados."
            }
          >
            <ServiceList
              services={filteredServices}
              onEdit={isAdminOrAbove ? openEditForm : null}
              onDelete={isAdminOrAbove ? setServiceToDelete : null}
            />
          </DataState>
        </section>
      </div>

      {formOpen && (
        <Modal
          label={serviceToEdit ? "Editar servicio" : "Nuevo servicio"}
          title={serviceToEdit ? "Modificar servicio" : "Crear servicio"}
          onClose={closeForm}
        >
          <ServiceForm service={serviceToEdit} onSubmit={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {serviceToDelete && (
        <ConfirmModal
          title="Eliminar servicio"
          onConfirm={handleDelete}
          onCancel={() => setServiceToDelete(null)}
        >
          ¿Seguro que querés eliminar el servicio <strong>{serviceToDelete.name}</strong>? Si ya se
          usó en turnos, conviene marcarlo como inactivo en lugar de eliminarlo.
        </ConfirmModal>
      )}
    </main>
  );
};

export default ServiceView;
