import { getInitials, softBadge } from "../../../utils/format";
import { USER_ROLE_LABELS } from "../../../constants/enums";

// Editar y Eliminar solo se muestran si la vista pasa los callbacks (según permisos)
const UserCard = ({ user, onEdit, onDelete }) => {
  const { name, email, role } = user;

  return (
    <article className="card card-body item-card d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-3">
        <div className="item-card__avatar">{getInitials(name)}</div>

        <div>
          <h3 className="item-card__title">{name}</h3>

          <div className="item-card__detail d-flex flex-wrap align-items-center gap-2">
            <span>
              <i className="bi bi-envelope me-1" aria-hidden="true" />
              {email}
            </span>

            <span className={softBadge("warning")}>{USER_ROLE_LABELS[role] || role}</span>
          </div>
        </div>
      </div>

      <div className="d-flex gap-2">
        {onEdit && (
          <button className="btn btn-sm btn-primary flex-fill text-nowrap" type="button" onClick={() => onEdit(user)}>
            <i className="bi bi-pencil me-1" aria-hidden="true" />
            Editar
          </button>
        )}

        {onDelete && (
          <button className="btn btn-sm btn-outline-danger flex-fill text-nowrap" type="button" onClick={() => onDelete(user)}>
            <i className="bi bi-trash me-1" aria-hidden="true" />
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
};

export default UserCard;
