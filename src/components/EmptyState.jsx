// Стан "порожній результат"
// children — додатковий вміст (наприклад, кнопка-посилання)
function EmptyState({ icon, title, text, children }) {
  return (
    <div className="message">
      <div className="message-icon">{icon}</div>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}

export default EmptyState;
