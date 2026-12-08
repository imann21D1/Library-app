import { STATUSES } from "../utils/helpers.js";

// Фільтр за статусом і сортування за оцінкою
function ShelfFilters({ status, sort, counts, onStatusChange, onSortChange }) {
  return (
    <div className="shelf-filters">
      <div className="tabs">
        <button
          className={status === "all" ? "tab tab-active" : "tab"}
          onClick={() => onStatusChange("all")}
        >
          Усі <span className="tab-count">{counts.all}</span>
        </button>

        {STATUSES.map((item) => (
          <button
            key={item.value}
            className={status === item.value ? "tab tab-active" : "tab"}
            onClick={() => onStatusChange(item.value)}
          >
            {item.label} <span className="tab-count">{counts[item.value]}</span>
          </button>
        ))}
      </div>

      <label className="sort">
        Сортування:
        <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="none">За датою додавання</option>
          <option value="desc">Оцінка: від високої</option>
          <option value="asc">Оцінка: від низької</option>
        </select>
      </label>
    </div>
  );
}

export default ShelfFilters;
