// Terrazzo is used only to validate the DTCG token files (npm run check:tokens).
// It resolves the resolver's default theme (light); scripts/build.mjs resolves both themes and fails on any broken reference.
import { defineConfig } from '@terrazzo/cli';

export default defineConfig({
  tokens: ['./tokens/land-gasti.resolver.json'],
  outDir: './build/terrazzo/',
  plugins: [],
});
