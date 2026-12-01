import { getYear } from "../utils/getYear.js";

// A listagem mostra SOMENTE título e ano de publicação (RF03).
export default function BookList({ books, selectedBook, onSelect }) {
  return (
    <ul className="book-list" aria-label="Lista de livros">
      {books.map((book) => {
        const isSelected = selectedBook?.index === book.index;
        return (
          <li key={book.index ?? book.title}>
            <button
              type="button"
              className={`book-item ${isSelected ? "book-item--selected" : ""}`}
              onClick={() => onSelect(book)}
              aria-pressed={isSelected}
            >
              <span className="book-item__title">{book.title}</span>
              <span className="book-item__year">{getYear(book.releaseDate)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
