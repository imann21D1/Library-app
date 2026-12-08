import { useState } from "react";

const MAX_NOTE_LENGTH = 300;

// Контрольована форма: оцінка від 1 до 5 і нотатка до книги
function ReviewForm({ initialRating, initialNote, onSave, onCancel }) {
  const [rating, setRating] = useState(initialRating || 0);
  const [note, setNote] = useState(initialNote || "");
  const [errors, setErrors] = useState({});

  // Перевірка полів. Повертає об'єкт з помилками (порожній — помилок немає)
  function validate() {
    const newErrors = {};

    if (rating < 1 || rating > 5) {
      newErrors.rating = "Оберіть оцінку від 1 до 5";
    }

    const text = note.trim();
    if (text.length > 0 && text.length < 3) {
      newErrors.note = "Нотатка занадто коротка (мінімум 3 символи)";
    }
    if (text.length > MAX_NOTE_LENGTH) {
      newErrors.note = "Нотатка не може бути довшою за " + MAX_NOTE_LENGTH + " символів";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    // Якщо є хоча б одна помилка — не зберігаємо
    if (Object.keys(newErrors).length > 0) return;

    onSave(rating, note.trim());
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label>Ваша оцінка</label>
        <div className="star-picker">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={star <= rating ? "star-pick star-pick-active" : "star-pick"}
              onClick={() => setRating(star)}
              aria-label={"Оцінка " + star}
            >
              ★
            </button>
          ))}
          <span className="star-picker-value">{rating > 0 ? rating + " / 5" : ""}</span>
        </div>
        {errors.rating && <p className="field-error">{errors.rating}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="note">Нотатка</label>
        <textarea
          id="note"
          className={errors.note ? "textarea input-error" : "textarea"}
          rows="3"
          placeholder="Що сподобалось, цитата, думки..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <div className="form-hint">
          <span className={note.length > MAX_NOTE_LENGTH ? "counter counter-over" : "counter"}>
            {note.length} / {MAX_NOTE_LENGTH}
          </span>
        </div>
        {errors.note && <p className="field-error">{errors.note}</p>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-small">
          Зберегти
        </button>
        <button type="button" className="btn btn-ghost btn-small" onClick={onCancel}>
          Скасувати
        </button>
      </div>
    </form>
  );
}

export default ReviewForm;
