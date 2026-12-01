import { describe, it, expect } from "vitest";
import { getYear } from "./getYear.js";

describe("getYear", () => {
  it("extrai o ano do formato em inglês (Jun 26, 1997)", () => {
    expect(getYear("Jun 26, 1997")).toBe("1997");
  });

  it("extrai o ano do formato em português (26 de junho de 1998)", () => {
    expect(getYear("26 de junho de 1998")).toBe("1998");
  });

  it("extrai o ano do formato ISO (1999-07-08)", () => {
    expect(getYear("1999-07-08")).toBe("1999");
  });

  it("retorna mensagem padrão quando não há data", () => {
    expect(getYear(undefined)).toBe("Ano não informado");
    expect(getYear("")).toBe("Ano não informado");
  });
});
