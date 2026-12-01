/**
 * Extrai o ano de publicação do campo `releaseDate` retornado pela API.
 * A API pode retornar formatos como "Jun 26, 1997" ou "26 de junho de 1997",
 * então procuramos primeiro por um número de 4 dígitos e, como alternativa,
 * tentamos interpretar a string como data.
 */
export function getYear(releaseDate) {
  if (!releaseDate) return "Ano não informado";

  const text = String(releaseDate);
  const match = text.match(/\b(1[5-9]\d{2}|20\d{2})\b/);
  if (match) return match[1];

  const parsed = new Date(text);
  if (!Number.isNaN(parsed.getTime())) return String(parsed.getFullYear());

  return "Ano não informado";
}
