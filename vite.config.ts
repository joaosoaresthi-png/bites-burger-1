import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  // ADICIONAMOS A SEÇÃO 'server' ABAIXO
  server: {
    port: 8080, // Define a porta do front-end como 8080
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})