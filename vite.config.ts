import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";

export default defineConfig({
	plugins: [tailwindcss(), nodePolyfills()],
	base: "./",
	build: {
		target: "esnext",
		outDir: path.resolve(__dirname, "./dist"),
		emptyOutDir: true,
	},
	optimizeDeps: {
		esbuildOptions: {
			target: "esnext",
		},
		exclude: ["web-demuxer", "wavesurfer.js"],
	},
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src/app"),
		},
	},
	server: {
		cors: true,
	},
});
