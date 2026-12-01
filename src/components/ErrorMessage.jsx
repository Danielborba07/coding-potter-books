export default function ErrorMessage({ onRetry }) {
  return (
    <div className="error" role="alert">
      <p>Não foi possível buscar os livros. Verifique sua conexão e tente novamente.</p>
      <button type="button" className="btn" onClick={onRetry}>
        Tentar novamente
      </button>
    </div>
  );
}
