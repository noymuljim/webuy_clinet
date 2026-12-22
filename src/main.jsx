import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './router/router'
import { ToastContainer } from 'react-toastify'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AuthProvider from './context/AuthProvider'
import { CartProvider } from './context/CartContext'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        
       <CartProvider>
    <RouterProvider router={router} />
</CartProvider>
        
        <ToastContainer />
      </AuthProvider>
    </QueryClientProvider>



  </StrictMode>,
)
