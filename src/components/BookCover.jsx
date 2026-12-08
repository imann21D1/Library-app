import { useState } from "react";
import { getCoverUrl } from "../utils/helpers.js";

// Кольори для "намальованої" обкладинки, якщо справжньої немає
const COLORS = ["#2f5d50", "#c9733f", "#5b7db1", "#8a5a83", "#a3473f", "#4d6b3c"];

function BookCover({ coverId, title, size }) {
  const [hasError, setHasError] = useState(false);

  // Якщо обкладинка є і вона завантажилась — показуємо картинку
  if (coverId && !hasError) {
    return (
      <img
        className="cover-img"
        src={getCoverUrl(coverId, size)}
        alt={"Обкладинка: " + title}
        loading="lazy"
        onError={() => setHasError(true)}
      />
    );
  }

  // Інакше малюємо обкладинку-заглушку. Колір залежить від довжини назви.
  const color = COLORS[title.length % COLORS.length];
  return (
    <div className="cover-placeholder" style={{ backgroundColor: color }}>
      <span>{title}</span>
    </div>
  );
}

export default BookCover;
