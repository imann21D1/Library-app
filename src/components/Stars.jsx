// Показує оцінку зірочками: ★★★☆☆
function Stars({ rating }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <span className="stars" title={rating ? "Оцінка: " + rating + " з 5" : "Без оцінки"}>
      {stars.map((star) => (
        <span key={star} className={star <= rating ? "star star-filled" : "star"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default Stars;
