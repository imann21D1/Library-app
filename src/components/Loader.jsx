// Стан "завантаження"
function Loader({ text }) {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p>{text || "Завантаження..."}</p>
    </div>
  );
}

export default Loader;
