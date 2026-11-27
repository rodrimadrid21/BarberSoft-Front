import ServiceCard from "../ServiceCard/ServiceCard";

// Solo usa utilidades de Bootstrap, por eso no tiene .css propio
const ServiceList = ({ services, onEdit, onDelete }) => {
  return (
    <div className="d-flex flex-column gap-3">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          service={service}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ServiceList;
