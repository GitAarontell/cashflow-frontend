import { defineConfig } from 'vite' // define config is a helper from vite that gives you type hinds and ide support
import react from '@vitejs/plugin-react' // @vitejs/plugin-react is the official vite pkugin to enable react + jsx/tsx support, includes things like fast refresh

// https://vite.dev/config/
export default defineConfig({ // this exports the config using define config
  plugins: [react()], // the plugins array tells vite to use the react plugin so vite knows how to handle react specific stuff like jsx transformation, fast refresh, hmr
})

// summary: sets up vite to work with react
