import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 1. Import the Provider and the Store
import { Provider } from 'react-redux'
import { store } from './app/store'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>  
    <App /> 
    </Provider>    
  </StrictMode>,
)
