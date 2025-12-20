import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./App.css"
import App from './components/App.jsx'
import { Provider } from 'react-redux'
import appStore from './redux/appStore.js'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <Provider store={appStore}>
      <App />
    </Provider>
  // </StrictMode>,
)