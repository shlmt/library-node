import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// The API port is read from the server's .env, so both sides stay in sync.
export default defineConfig(({ mode }) => {
  const serverDir = fileURLToPath(new URL("..", import.meta.url));
  const { PORT = "3000" } = loadEnv(mode, serverDir, "PORT");
  const proxy = { "/api": process.env.API_URL || `http://localhost:${PORT}` };

  return { plugins: [react()], server: { proxy }, preview: { proxy } };
});
