import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
	plugins: [
		react(),
		tsconfigPaths(),
		dts({ insertTypesEntry: true, outDir: 'dist/types', include: ['src'], exclude: ['stories'] })
	],
	build: {
		lib: {
			entry: 'src/index.ts',
			name: 'ComponentLibrary',
			formats: ['es', 'cjs'],
			fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs')
		},
		rollupOptions: {
			external: ['react', 'react-dom']
		}
	}
});