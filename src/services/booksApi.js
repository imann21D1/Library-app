// Усі запити до Open Library API зібрані в цьому файлі.
// Компоненти не викликають fetch напряму — тільки ці функції.

// Адреса API береться зі змінних середовища (файл .env)
const API_URL = import.meta.env.VITE_API_URL || "https://openlibrary.org";

// Скільки книг показуємо на одній сторінці пошуку
export const BOOKS_PER_PAGE = 12;

// Пошук книг за назвою або автором
// searchBy — "title" або "author"
export async function searchBooks(query, searchBy, page) {
  const url =
    API_URL +
    "/search.json?" +
    searchBy + "=" + encodeURIComponent(query) +
    "&page=" + page +
    "&limit=" + BOOKS_PER_PAGE +
    "&fields=key,title,author_name,first_publish_year,cover_i";

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Не вдалося завантажити книги. Спробуйте ще раз.");
  }

  const data = await response.json();

  // Перетворюємо відповідь API у простий формат, зручний для компонентів
  const books = data.docs.map((doc) => ({
    id: doc.key.replace("/works/", ""),
    title: doc.title,
    author: doc.author_name ? doc.author_name.join(", ") : "Невідомий автор",
    year: doc.first_publish_year || null,
    coverId: doc.cover_i || null,
  }));

  return { books: books, total: data.numFound };
}

// Отримання інформації про одну книгу за її id (наприклад "OL45804W")
export async function getBookById(id) {
  const response = await fetch(API_URL + "/works/" + id + ".json");
  if (!response.ok) {
    throw new Error("Книгу не знайдено або сервер недоступний.");
  }
  const work = await response.json();

  // Автор зберігається окремо, тому робимо ще один запит
  let author = "Невідомий автор";
  if (work.authors && work.authors.length > 0) {
    const authorKey = work.authors[0].author.key; // "/authors/OL23919A"
    const authorResponse = await fetch(API_URL + authorKey + ".json");
    if (authorResponse.ok) {
      const authorData = await authorResponse.json();
      author = authorData.name;
    }
  }

  // Опис буває рядком або об'єктом { value: "..." }
  let description = "";
  if (typeof work.description === "string") {
    description = work.description;
  } else if (work.description) {
    description = work.description.value;
  }
  // Прибираємо службові посилання, які часто є в кінці опису
  description = description.split("----------")[0].split("([source]")[0].trim();

  // Рік першого видання: спочатку з самої книги, інакше — через пошук
  let year = null;
  if (work.first_publish_date) {
    const match = work.first_publish_date.match(/\d{4}/); // шукаємо 4 цифри року
    if (match) year = match[0];
  }
  if (!year) {
    year = await findFirstYear(id, work.title);
  }

  return {
    id: id,
    title: work.title,
    author: author,
    year: year,
    coverId: work.covers ? work.covers[0] : null,
    description: description,
    subjects: work.subjects ? work.subjects.slice(0, 6) : [],
  };
}

// Допоміжна функція: шукає рік першого видання через пошук за назвою
async function findFirstYear(id, title) {
  try {
    const url =
      API_URL +
      "/search.json?title=" + encodeURIComponent(title) +
      "&limit=20&fields=key,first_publish_year";
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    const found = data.docs.find((doc) => doc.key === "/works/" + id);
    return found ? found.first_publish_year : null;
  } catch {
    return null;
  }
}
