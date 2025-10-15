// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

import React from "react"; // namespace JSX (opsional di TS baru, tetap umum dipakai)
import ReactDOM from "react-dom/client"; // API untuk render ke DOM modern
import App from "./App"; // komponen root
import "./index.css"; // gaya global sederhana

// Buat root React dan render <App /> ke elemen #root di index.html
// createRoot(...).render(...): API concurrent modern untuk mounting aplikasi.
ReactDOM.createRoot(document.getElementById("root")!).render(
  // React.StrictMode: membantu mendeteksi pola antipola saat dev (double invoke efek tertentu di dev untuk warning).
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
