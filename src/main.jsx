import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background px-6 py-24 max-w-3xl mx-auto">
      <h1 className="font-display font-bold text-4xl text-ink mb-6">Privacy Policy</h1>
      <p className="text-muted leading-relaxed">Angel Fleet Master LLC respects your privacy. Information collected through our contact form is used solely to respond to your inquiry. We do not sell or share your data with third parties.</p>
    </div>
  )
}

function Terms() {
  return (
    <div className="min-h-screen bg-background px-6 py-24 max-w-3xl mx-auto">
      <h1 className="font-display font-bold text-4xl text-ink mb-6">Terms of Service</h1>
      <p className="text-muted leading-relaxed">By using this website and requesting services from Angel Fleet Master LLC, you agree to our standard service terms. All work is subject to a written estimate approved by the customer prior to commencement.</p>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
