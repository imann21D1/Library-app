import { useState } from "react";
import { Link } from "react-router-dom";
import ShelfFilters from "../components/ShelfFilters.jsx";
import ShelfCard from "../components/ShelfCard.jsx";
import EmptyState from "../components/EmptyState.jsx";

function ShelfPage({ shelf, onRemove, onChangeStatus, onSaveReview }) {
  const [status, setStatus] = useState("all"); // фільтр за статусом
  const [sort, setSort] = useState("none"); // сортування за оцінкою

  // Скільки книг у кожному статусі (для лічильників на вкладках)
  const counts = {
    all: shelf.length,
    planned: shelf.filter((b) => b.status === "planned").length,
    reading: shelf.filter((b) => b.status === "reading").length,
    done: shelf.filter((b) => b.status === "done").length,
  };

  // 1. Фільтруємо за статусом
  let visibleBooks = shelf.filter((book) => status === "all" || book.status === status);

  // 2. Сортуємо за оцінкою (книги без оцінки вважаємо як 0)
  if (sort !== "none") {
    visibleBooks = [...visibleBooks].sort((a, b) => {
      const ratingA = a.rating || 0;
      const ratingB = b.rating || 0;
      return sort === "desc" ? ratingB - ratingA : ratingA - ratingB;
    });
  }

  // Полиця зовсім порожня
  if (shelf.length === 0) {
    return (
      <EmptyState
        icon="📖"
        title="Ваша полиця поки порожня"
        text="Знайдіть книги, які хочете прочитати, і додайте їх сюди."
      >
        <Link to="/" className="btn btn-primary">
          Перейти до пошуку
        </Link>
      </EmptyState>
    );
  }

  return (
    <div>
      <div className="page-head">
        <h1>Моя полиця</h1>
        <p>Відмічайте прогрес, ставте оцінки та залишайте нотатки.</p>
      </div>

      <ShelfFilters
        status={status}
        sort={sort}
        counts={counts}
        onStatusChange={setStatus}
        onSortChange={setSort}
      />

      {visibleBooks.length === 0 ? (
        <EmptyState icon="🗂️" title="Немає книг з таким статусом" />
      ) : (
        <div className="shelf-list">
          {visibleBooks.map((book) => (
            <ShelfCard
              key={book.id}
              book={book}
              onRemove={onRemove}
              onChangeStatus={onChangeStatus}
              onSaveReview={onSaveReview}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ShelfPage;
