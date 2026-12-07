import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
	plugins: [tailwindcss()],
	server: {
		watch: {
			usePolling: true,
			interval: 1000,
		},
		hmr: true,
		proxy: {
			"/api": "http://127.0.0.1:3000",
		},
	},
});
