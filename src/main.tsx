import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'

const root = document.getElementById('root');

if (!root) {
  throw new Error("Root Element Not Found");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// so now that we are using react 19, any react 17+ you can use "jsx": "react-jsx", in the tsconfig compiler options and it will compile the typescript
// into javascript that uses jsx which is a library react uses instead of react.createelement to create elements. The jsx import is added at compilation
// so we don't even need to import it. Thats what that line tells the compiler to do.


/// user: Jiana
/// password: password

/// sha-265 a;sdlkfjagohapofhasdlkfna;oneaoifjeoij312313423423424
/// solarwinds microsoft servers