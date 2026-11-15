import dts from 'unplugin-dts/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    ssr: 'src/index.ts',
    outDir: 'dist',
    target: 'node26',
  },
  plugins: [
    dts({
      bundleTypes: true,
      outDir: 'dist',
      entryRoot: 'src',
    }),
  ],
});
