// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react'; // <--- 1. Importamos el adaptador

// https://astro.build/config
export default defineConfig({
  integrations: [
    react() // <--- 2. Lo activamos aquí
  ],
});