import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import BookCover from "../components/BookCover.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import StatusSwitcher from "../components/StatusSwitcher.jsx";
import { getBookById } from "../services/booksApi.js";

function BookPage({ shelf, onAdd, onChangeStatus }) {
  const { id } = useParams(); // id книги з адреси /book/:id
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    async function loadBook() {
      setIsLoading(true);
      setError("");
      try {
        const data = await getBookById(id);
        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadBook();
  }, [id, retryCount]);

  // Шукаємо цю книгу на полиці (якщо її там немає — буде undefined)
  const shelfItem = shelf.find((item) => item.id === id);

  if (isLoading) return <Loader text="Завантажуємо книгу..." />;

  if (error) {
    return <ErrorMessage message={error} onRetry={() => setRetryCount(retryCount + 1)} />;
  }

  return (
    <div className="book-page">
      <button className="link-btn back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="book-details">
        <div className="book-details-cover">
          <BookCover coverId={book.coverId} title={book.title} size="L" />
        </div>

        <div className="book-details-info">
          <h1 className="book-title">{book.title}</h1>
          <p className="book-author">{book.author}</p>

          <div className="book-meta">
            <div className="meta-item">
              <span className="meta-label">Рік першого видання</span>
              <span className="meta-value">{book.year || "невідомо"}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Ідентифікатор</span>
              <span className="meta-value">{book.id}</span>
            </div>
          </div>

          {/* Блок полиці: або кнопка "Додати", або перемикач статусу */}
          <div className="book-shelf-box">
            {shelfItem ? (
              <>
                <p className="book-shelf-title">На вашій полиці. Статус:</p>
                <StatusSwitcher
                  status={shelfItem.status}
                  onChange={(newStatus) => onChangeStatus(id, newStatus)}
                />
                <Link to="/shelf" className="link-btn">
                  Перейти до полиці →
                </Link>
              </>
            ) : (
              <button className="btn btn-primary" onClick={() => onAdd(book)}>
                + Додати на полицю
              </button>
            )}
          </div>

          <h2 className="section-title">Опис</h2>
          {book.description ? (
            <p className="book-description">{book.description}</p>
          ) : (
            <p className="book-description muted">Опис для цієї книги відсутній.</p>
          )}

          {book.subjects.length > 0 && (
            <div className="subjects">
              {book.subjects.map((subject) => (
                <span key={subject} className="chip chip-static">
                  {subject}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookPage;
