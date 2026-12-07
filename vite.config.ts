/// <reference types="vitest/config" />

import { resolve } from "node:path"
import dts from "unplugin-dts/vite"
import { defineConfig } from "vite"

export default defineConfig({
	oxc: {
		exclude: [/\.js$/, /\.d\.[cm]?ts$/]
	},
	build: {
		copyPublicDir: false,
		sourcemap: true,
		lib: {
			entry: resolve(__dirname, "src/index.ts"),
			name: "carte-facile",
			fileName: "carte-facile.esm",
			cssFileName: "carte-facile",
			formats: ["es"]
		},

		rolldownOptions: {
			external: ["maplibre-gl"],
			output: {
				name: "CarteFacile",
				globals: {
					"maplibre-gl": "maplibregl"
				}
			},
			plugins: [dts({ entryRoot: "src", include: ["src"] })]
		}
	}
})
