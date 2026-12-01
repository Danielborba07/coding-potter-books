import { useEffect, useRef } from "react";
import { getYear } from "../utils/getYear.js";

export default function BookDetails({ book, onClose }) {
  const ref = useRef(null);

  // Em telas pequenas, leva o card à vista quando um livro é selecionado
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [book]);

  return (
    <article className="card" ref={ref} aria-labelledby="book-title">
      {book.cover ? (
        <img
          className="card__cover"
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
        />
      ) : (
        <div className="card__cover card__cover--empty">Sem capa</div>
      )}

      <div className="card__body">
        <h2 id="book-title" className="card__title">{book.title}</h2>
        <p className="card__meta">
          Publicado em {getYear(book.releaseDate)}
          {book.pages ? ` · ${book.pages} páginas` : ""}
        </p>
        <p className="card__description">{book.description || "Sem descrição disponível."}</p>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Fechar detalhes
        </button>
      </div>
    </article>
  );
}
