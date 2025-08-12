import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthProvider from './Context/AuthProvider.jsx'
import CartProvider from './Context/CartProvider.jsx'
import ProductProvider from './Context/ProductProvider.jsx'
import { BrowserRouter } from 'react-router-dom'
import CategoryProvider from './Context/CategoryProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>

      <ProductProvider>
        <CartProvider>
          <CategoryProvider>
 <App />
          </CategoryProvider>
 
        </CartProvider>
        
      </ProductProvider>

    </AuthProvider>
   
    </BrowserRouter>
  </StrictMode>,
)
