// PotterAPI: https://github.com/fedeperin/potterapi
export const BOOKS_URL = "https://potterapi-fedeperin.vercel.app/pt/books";

/**
 * Busca os livros na PotterAPI (requisição HTTP GET).
 * Lança um erro se a requisição falhar ou se a resposta não for uma lista.
 */
export async function fetchBooks(url = BOOKS_URL) {
  const response = await fetch(url, { method: "GET" });

  if (!response.ok) {
    throw new Error(`Falha na requisição (HTTP ${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Resposta inesperada da API");
  }

  return data;
}
