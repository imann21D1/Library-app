// Стан "помилка" з кнопкою "Спробувати ще раз"
function ErrorMessage({ message, onRetry }) {
  return (
    <div className="message message-error">
      <div className="message-icon">⚠️</div>
      <h3>Щось пішло не так</h3>
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
