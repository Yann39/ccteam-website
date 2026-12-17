// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // À adapter au domaine final (utilisé pour les URL canoniques et Open Graph)
  site: 'https://ccteam.example.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
