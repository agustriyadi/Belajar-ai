import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const mulai = (data) => {
  window.__awal = data || {}
  createRoot(document.getElementById('root')).render(<App />)
}
const hot = window.claude?.hot
hot?.ready ? hot.ready(mulai) : mulai(hot?.data ?? {})
