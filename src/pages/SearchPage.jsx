import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import SearchForm from "../components/SearchForm.jsx";
import BookCard from "../components/BookCard.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { searchBooks, BOOKS_PER_PAGE } from "../services/booksApi.js";

// Готові запити, щоб швидко спробувати пошук
const SUGGESTIONS = [
  { text: "Harry Potter", by: "title" },
  { text: "Тарас Шевченко", by: "author" },
  { text: "The Little Prince", by: "title" },
  { text: "Agatha Christie", by: "author" },
];

function SearchPage({ shelf, onAdd }) {
  // Параметри пошуку зберігаємо в адресі сторінки: /?q=...&by=title&page=2
  // Тому після переходу на книгу і кнопки "Назад" результати не губляться
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const searchBy = searchParams.get("by") || "title";
  const page = Number(searchParams.get("page")) || 1;

  const [books, setBooks] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  // Завантажуємо книги, коли змінюється запит, тип пошуку або сторінка
  useEffect(() => {
    if (!query) return;

    async function loadBooks() {
      setIsLoading(true);
      setError("");
      try {
        const result = await searchBooks(query, searchBy, page);
        setBooks(result.books);
        setTotal(result.total);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadBooks();
  }, [query, searchBy, page, retryCount]);

  function handleSearch(text, by) {
    setSearchParams({ q: text, by: by, page: 1 });
  }

  function handlePageChange(newPage) {
    setSearchParams({ q: query, by: searchBy, page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function isOnShelf(id) {
    return shelf.some((item) => item.id === id);
  }

  const totalPages = Math.ceil(total / BOOKS_PER_PAGE);

  return (
    <div>
      <section className="hero">
        <h1>Знайдіть свою наступну книгу</h1>
        <p>Мільйони книг з Open Library — шукайте за назвою або автором і збирайте власну полицю.</p>

        {/* key потрібен, щоб форма оновилась, якщо запит змінився в адресі */}
        <SearchForm
          key={query + searchBy}
          initialQuery={query}
          initialSearchBy={searchBy}
          onSearch={handleSearch}
        />

        <div className="suggestions">
          <span>Спробуйте:</span>
          {SUGGESTIONS.map((item) => (
            <button
              key={item.text}
              className="chip"
              onClick={() => handleSearch(item.text, item.by)}
            >
              {item.text}
            </button>
          ))}
        </div>
      </section>

      {/* Ще нічого не шукали */}
      {!query && (
        <EmptyState
          icon="🔎"
          title="Почніть пошук"
          text="Введіть назву книги або ім'я автора у поле вище."
        />
      )}

      {/* Три стани: завантаження, помилка, порожній результат */}
      {query && isLoading && <Loader text="Шукаємо книги..." />}

      {query && !isLoading && error && (
        <ErrorMessage message={error} onRetry={() => setRetryCount(retryCount + 1)} />
      )}

      {query && !isLoading && !error && books.length === 0 && (
        <EmptyState
          icon="📭"
          title="Нічого не знайдено"
          text={"За запитом «" + query + "» книг немає. Перевірте написання або шукайте за автором."}
        />
      )}

      {/* Результати */}
      {query && !isLoading && !error && books.length > 0 && (
        <section>
          <p className="results-info">
            Знайдено книг: <b>{total.toLocaleString("uk-UA")}</b>
          </p>

          <div className="book-grid">
            {books.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                isOnShelf={isOnShelf(book.id)}
                onAdd={onAdd}
              />
            ))}
          </div>

          <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </section>
      )}
    </div>
  );
}

export default SearchPage;
