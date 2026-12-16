import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
*/

//temporarily adding ssl certificates
import fs from 'fs';
import path from 'path';
export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      key: fs.readFileSync(path.resolve(__dirname, 'keys/localhost+2-key.pem')),
      cert: fs.readFileSync(path.resolve(__dirname, 'keys/localhost+2.pem')),
    },
  }
})

