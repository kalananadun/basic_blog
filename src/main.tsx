import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {store} from  "./app/store";
import {Provider} from "react-redux";
import {BrowserRouter} from "react-router"
createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
      <BrowserRouter>
        <App/>
      </BrowserRouter>
  </StrictMode>,
  </Provider>
)
