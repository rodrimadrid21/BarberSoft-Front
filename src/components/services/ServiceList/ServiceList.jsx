import ServiceCard from "../ServiceCard/ServiceCard";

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
