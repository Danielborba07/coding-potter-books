export default function Loading({ message = "Buscando livros..." }) {
  return (
    <p className="loading" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      {message}
    </p>
  );
}
