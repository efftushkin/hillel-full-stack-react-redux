import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.jsx'
import { store } from './redux/store'

/**
 * Application Entry Point
 *
 * The Redux Provider makes the store available to every component.
 *
 * Component hierarchy:
 * Provider (Redux store)
 *   App
 *     Dashboard
 *       ThemeControls
 *         ThemeDisplay
 *       UserList
 *         AddUserForm
 *         UserCard
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
