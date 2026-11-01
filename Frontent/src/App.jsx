import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Citizen from './pages/dashboard/Citizen'
import Veterinary from './pages/dashboard/Veterinary'
import Engions from './pages/dashboard/Engions'
import Government from './pages/dashboard/Government'
import AdminMaps from './pages/AdminMaps'
import AdminResources from './pages/AdminResources'
import VetVaccines from './pages/VetVaccines'
import VetLabs from './pages/VetLabs'

// Helper component to handle both URL routes and hash routes (#citizen, #veterinary, #engions, #government)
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
          ) : hash === '#veterinary' ? (
            <Veterinary />
          ) : hash === '#engions' ? (
            <Engions />
          ) : hash === '#government' ? (
            <Government />
          ) : (
            <Landing />
          )
        }
      />
      {/* Direct routes to all new UI/UX Dashboards */}
      <Route path="/citizen" element={<Citizen />} />
      <Route path="/farmer" element={<Citizen />} />
      <Route path="/veterinary" element={<Veterinary />} />
      <Route path="/vet" element={<Veterinary />} />
      <Route path="/engions" element={<Engions />} />
      <Route path="/ngo" element={<Engions />} />
      <Route path="/government" element={<Government />} />
      <Route path="/admin" element={<Government />} />

      {/* Auth and sub-pages */}
      <Route path="/login" element={<Login />} />
      <Route path="/admin/maps" element={<AdminMaps />} />
      <Route path="/admin/resources" element={<AdminResources />} />
      <Route path="/ngo/vaccines" element={<VetVaccines />} />
      <Route path="/ngo/labs" element={<VetLabs />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  )
}
