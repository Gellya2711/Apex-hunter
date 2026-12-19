import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import BoxBoxF1App from './BoxBoxF1App.jsx'

const tg = window.Telegram?.WebApp

if (tg) {
  try {
    tg.ready()
    tg.expand()
    if (tg.setHeaderColor) tg.setHeaderColor('#090d16')
    if (tg.setBackgroundColor) tg.setBackgroundColor('#090d16')
  } catch (e) {
    console.warn('Telegram WebApp init warning:', e)
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BoxBoxF1App />
  </React.StrictMode>
)
