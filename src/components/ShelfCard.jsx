import { useState } from "react";
import { Link } from "react-router-dom";
import BookCover from "./BookCover.jsx";
import Stars from "./Stars.jsx";
import StatusSwitcher from "./StatusSwitcher.jsx";
import ReviewForm from "./ReviewForm.jsx";

// Картка книги на особистій полиці
function ShelfCard({ book, onRemove, onChangeStatus, onSaveReview }) {
  // Чи відкрита форма оцінки — локальний стан саме цієї картки
  const [isEditing, setIsEditing] = useState(false);

  function handleSave(rating, note) {
    onSaveReview(book.id, rating, note);
    setIsEditing(false);
  }

  return (
    <article className="shelf-card">
      <Link to={"/book/" + book.id} className="shelf-card-cover">
        <BookCover coverId={book.coverId} title={book.title} size="M" />
      </Link>

      <div className="shelf-card-body">
        <div className="shelf-card-top">
          <div>
            <Link to={"/book/" + book.id} className="shelf-card-title">
              {book.title}
            </Link>
            <p className="shelf-card-author">
              {book.author}
              {book.year && " · " + book.year}
            </p>
          </div>
          <button
            className="icon-btn"
            onClick={() => onRemove(book.id)}
            title="Прибрати з полиці"
          >
            ✕
          </button>
        </div>

        <StatusSwitcher
          status={book.status}
          onChange={(newStatus) => onChangeStatus(book.id, newStatus)}
        />

        {isEditing ? (
          <ReviewForm
            initialRating={book.rating}
            initialNote={book.note}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <div className="review">
            <div className="review-row">
              <Stars rating={book.rating} />
              <button className="link-btn" onClick={() => setIsEditing(true)}>
                {book.rating ? "Редагувати" : "Оцінити"}
              </button>
            </div>
            {book.note && <p className="review-note">«{book.note}»</p>}
          </div>
        )}
      </div>
    </article>
  );
}

export default ShelfCard;
