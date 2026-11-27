import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app.jsx' // pastikan huruf A besar/kecilnya sesuai nama file-mu
import './index.css' // <-- INI YANG PALING PENTING UNTUK MEMANGGIL DESAIN!

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)