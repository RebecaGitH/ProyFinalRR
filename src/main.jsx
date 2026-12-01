import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from'./App.jsx'
import Principal from'./Principal.jsx'
import { BrowserRouter, Form} from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Principal />
    </BrowserRouter>
  </StrictMode>,
)
