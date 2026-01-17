import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import api from './api.js'
import {AuthProvider} from './context/AuthContext.jsx'
const initApp=async()=>{
  try{
    await api.get('/sanctum/csrf-cookie');
    console.log('csrf Cookie initialized');
  }catch(error){
    console.log('failed to initialize csrf cookie:', error);
  }
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)

initApp();
