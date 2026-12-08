import { Link } from "react-router-dom";
import BookCover from "./BookCover.jsx";

// Картка книги в результатах пошуку
function BookCard({ book, isOnShelf, onAdd }) {
  return (
    <article className="book-card">
      <Link to={"/book/" + book.id} className="book-card-cover">
        <BookCover coverId={book.coverId} title={book.title} size="M" />
      </Link>

      <div className="book-card-body">
        <Link to={"/book/" + book.id} className="book-card-title">
          {book.title}
        </Link>
        <p className="book-card-author">{book.author}</p>
        {book.year && <p className="book-card-year">{book.year} р.</p>}
      </div>

      <button
        className={isOnShelf ? "btn btn-small btn-added" : "btn btn-small btn-outline"}
        onClick={() => onAdd(book)}
        disabled={isOnShelf}
      >
        {isOnShelf ? "✓ На полиці" : "+ На полицю"}
      </button>
    </article>
  );
}

export default BookCard;
