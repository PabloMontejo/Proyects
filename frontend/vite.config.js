import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Configuracion de Vite (el motor que compila y sirve la app React).
export default defineConfig({
    plugins: [react()],
});
