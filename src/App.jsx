import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import BookPage from "./pages/BookPage.jsx";
import ShelfPage from "./pages/ShelfPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { loadShelf, saveShelf } from "./utils/storage.js";

function App() {
  // Полиця зберігається тут, в App, бо вона потрібна на всіх сторінках.
  // Початкове значення беремо з localStorage.
  const [shelf, setShelf] = useState(loadShelf);

  // Кожного разу, коли полиця змінюється, зберігаємо її в localStorage
  useEffect(() => {
    saveShelf(shelf);
  }, [shelf]);

  // Додати книгу на полицю (зі статусом "В планах")
  function addToShelf(book) {
    const alreadyOnShelf = shelf.some((item) => item.id === book.id);
    if (alreadyOnShelf) return;

    const newItem = {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      coverId: book.coverId,
      status: "planned",
      rating: null,
      note: "",
      addedAt: Date.now(),
    };
    setShelf([...shelf, newItem]);
  }

  function removeFromShelf(id) {
    setShelf(shelf.filter((item) => item.id !== id));
  }

  function changeStatus(id, newStatus) {
    setShelf(
      shelf.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  }

  function saveReview(id, rating, note) {
    setShelf(
      shelf.map((item) => (item.id === id ? { ...item, rating: rating, note: note } : item))
    );
  }

  return (
    <div className="app">
      <Header shelfCount={shelf.length} />

      <main className="container main">
        <Routes>
          <Route
            path="/"
            element={<SearchPage shelf={shelf} onAdd={addToShelf} />}
          />
          <Route
            path="/book/:id"
            element={
              <BookPage shelf={shelf} onAdd={addToShelf} onChangeStatus={changeStatus} />
            }
          />
          <Route
            path="/shelf"
            element={
              <ShelfPage
                shelf={shelf}
                onRemove={removeFromShelf}
                onChangeStatus={changeStatus}
                onSaveReview={saveReview}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
