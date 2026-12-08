// Робота з localStorage: щоб полиця не зникала після перезавантаження

const STORAGE_KEY = "library-shelf";

export function loadShelf() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveShelf(shelf) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shelf));
  } catch {
    // якщо localStorage недоступний — просто нічого не зберігаємо
  }
}
