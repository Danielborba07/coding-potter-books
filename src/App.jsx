import { useState } from "react";
import { fetchBooks } from "./api/potterApi.js";
import BookList from "./components/BookList.jsx";
import BookDetails from "./components/BookDetails.jsx";
import Loading from "./components/Loading.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  async function handleSearch() {
    setLoading(true);
    setError(false);
    setSelectedBook(null);

    try {
      const data = await fetchBooks();
      setBooks(data);
    } catch (err) {
      console.error(err);
      setBooks([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <h1 className="header__title">Catálogo de Livros Harry Potter</h1>
        <p className="header__subtitle">Dados da PotterAPI</p>
        <button type="button" className="btn" onClick={handleSearch} disabled={loading}>
          Buscar Livros
        </button>
      </header>

      {loading && <Loading />}

      {error && !loading && <ErrorMessage onRetry={handleSearch} />}

      {!loading && selectedBook && (
        <BookDetails book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}

      {!loading && books.length > 0 && (
        <BookList books={books} selectedBook={selectedBook} onSelect={setSelectedBook} />
      )}
    </main>
  );
}
