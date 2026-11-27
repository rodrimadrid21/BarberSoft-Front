import ClientCard from "../ClientCard/ClientCard";

// Solo usa utilidades de Bootstrap, por eso no tiene .css propio
const ClientList = ({ clients, onEdit, onDelete }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {clients.map((client) => (
        <ClientCard
          key={client.id}
          client={client}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ClientList;
