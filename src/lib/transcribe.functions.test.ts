import { afterEach, expect, test, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: () => ({ handler: (handler: unknown) => handler }),
  }),
}));
vi.mock("@tanstack/react-start/server", () => ({
  getRequest: () => new Request("https://example.test", {
    headers: { authorization: "Bearer test-session" },
  }),
}));

afterEach(() => vi.unstubAllGlobals());

test("a transcrição estável envia só áudio e formato, sem pistas fixas nem aprendidas", async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ text: "Fragmento de pele." })));
  vi.stubGlobal("fetch", fetchMock);
  const { transcribeAudio } = await import("./transcribe.functions");
  // O mock do builder devolve o handler para testar o pedido externo sem servidor.
  const handler = transcribeAudio as unknown as (input: {
    data: { audioBase64: string; format: string; pistas: string };
  }) => Promise<{ text: string }>;
  const resultado = await handler({ data: {
    audioBase64: "YXVkaW8tdGVzdGU=", format: "webm", pistas: "placa, pápula",
  } });
  expect(fetchMock).toHaveBeenCalledTimes(1);
  const chamada = fetchMock.mock.calls[0];
  if (!chamada) throw new Error("Falta o pedido de transcrição.");
  const opcoes = chamada[1] as RequestInit;
  expect(JSON.parse(String(opcoes.body))).toEqual({
    audioBase64: "YXVkaW8tdGVzdGU=", format: "webm",
  });
  expect(resultado.text).toBe("Fragmento de pele.");
});