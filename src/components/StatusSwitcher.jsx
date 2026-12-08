import { STATUSES } from "../utils/helpers.js";

// Три кнопки для перемикання статусу книги
function StatusSwitcher({ status, onChange }) {
  return (
    <div className="status-switcher">
      {STATUSES.map((item) => (
        <button
          key={item.value}
          type="button"
          className={
            item.value === status
              ? "status-btn status-btn-active status-" + item.value
              : "status-btn"
          }
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default StatusSwitcher;
