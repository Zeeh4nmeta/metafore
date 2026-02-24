import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  splitting: false,
  clean: true,
  sourcemap: true,
  external: ['react', 'react-dom'],
  outExtension: ({ format }) => ({
    js: format === 'cjs' ? '.js' : '.mjs'
  })
});
