import { defineConfig } from "vitest/config";

// Não transformar funções em RPC durante testes unitários dos handlers.
export default defineConfig({
  test: { environment: "node", maxWorkers: 2 },
});