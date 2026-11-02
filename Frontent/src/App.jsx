import React, { Component, useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Citizen from './pages/dashboard/Citizen'
import Veterinary from './pages/dashboard/Veterinary'
import Ngo from './pages/dashboard/Ngo'
import Government from './pages/dashboard/Government'
import AdminMaps from './pages/AdminMaps'
import AdminResources from './pages/AdminResources'
import VetVaccines from './pages/VetVaccines'
import VetLabs from './pages/VetLabs'
import NotFound from './pages/NotFound'

// ErrorBoundary to catch and show errors gracefully instead of a blank screen
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("PashuSahay Runtime Catch:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '24px', fontFamily: 'sans-serif', maxWidth: '600px', margin: '40px auto', background: '#FEF2F2', border: '1px solid #F87171', borderRadius: '12px', color: '#991B1B' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 8px' }}>PashuSahay Render Error Caught</h2>
          <p style={{ fontSize: '13px', margin: '0 0 16px', background: '#fff', padding: '10px', borderRadius: '6px', border: '1px solid #FCA5A5' }}>
            {this.state.error?.message || 'Unknown render error'}
          </p>
          <button 
            onClick={() => { this.setState({ hasError: false }); window.location.reload(); }} 
            style={{ background: '#DC2626', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Helper component to handle both URL routes and hash routes (#citizen, #veterinary, #ngo, #government)
function AppRoutes() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <Routes>
      <Route
        path="/"
        element={
          hash === '#citizen' ? (
            <Citizen />
          ) : hash === '#veterinary' || hash === '#vet' ? (
            <Veterinary />
          ) : hash === '#ngo' ? (
            <Ngo />
          ) : hash === '#government' || hash === '#admin' ? (
            <Government />
          ) : hash === '#farmer' || hash === '#engions' ? (
            <NotFound />
          ) : (
            <Landing />
          )
        }
      />
      {/* Primary Clean Dashboards */}
      <Route path="/citizen" element={<Citizen />} />
      <Route path="/veterinary" element={<Veterinary />} />
      <Route path="/vet" element={<Veterinary />} />
      <Route path="/ngo" element={<Ngo />} />
      <Route path="/government" element={<Government />} />
      <Route path="/admin" element={<Government />} />

      {/* Auth and sub-pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/admin/maps" element={<AdminMaps />} />
      <Route path="/admin/resources" element={<AdminResources />} />
      <Route path="/ngo/vaccines" element={<VetVaccines />} />
      <Route path="/ngo/labs" element={<VetLabs />} />

      {/* Explicitly Deprecated / Removed Paths -> Return 404 Invalid Path */}
      <Route path="/farmer" element={<NotFound />} />
      <Route path="/farmer/*" element={<NotFound />} />
      <Route path="/engions" element={<NotFound />} />
      <Route path="/engions/*" element={<NotFound />} />

      {/* Catch-all fallback for any invalid or undefined route -> Return 404 Invalid Path */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
