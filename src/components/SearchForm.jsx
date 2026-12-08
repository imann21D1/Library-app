import { useState } from "react";

// Контрольована форма пошуку: значення полів зберігаються в стані
function SearchForm({ initialQuery, initialSearchBy, onSearch }) {
  const [query, setQuery] = useState(initialQuery);
  const [searchBy, setSearchBy] = useState(initialSearchBy);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // щоб сторінка не перезавантажувалась

    const text = query.trim();
    if (text.length < 2) {
      setError("Введіть щонайменше 2 символи");
      return;
    }

    setError("");
    onSearch(text, searchBy);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-row">
        <select
          className="search-select"
          value={searchBy}
          onChange={(e) => setSearchBy(e.target.value)}
        >
          <option value="title">За назвою</option>
          <option value="author">За автором</option>
        </select>

        <input
          className={error ? "search-input input-error" : "search-input"}
          type="text"
          placeholder={searchBy === "title" ? "Наприклад: Гаррі Поттер" : "Наприклад: Tolkien"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button className="btn btn-primary" type="submit">
          Знайти
        </button>
      </div>

      {error && <p className="field-error">{error}</p>}
    </form>
  );
}

export default SearchForm;
