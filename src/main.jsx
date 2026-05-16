import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/Nav.css"
import "./styles/Global.css"
import "./styles/Footer.css"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ToastContainer } from 'react-toastify'
createRoot(document.getElementById('root')).render(
  //<StrictMode>
   <BrowserRouter>
      <App />
      <ToastContainer></ToastContainer>
   </BrowserRouter>
    
  //</StrictMode>,
)
