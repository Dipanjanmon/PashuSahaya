import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import AdminMaps from './pages/AdminMaps'
import AdminResources from './pages/AdminResources'
import NGODashboard from './pages/NGODashboard'
import VetVaccines from './pages/VetVaccines'
import VetLabs from './pages/VetLabs'
import FarmerDashboard from './pages/FarmerDashboard'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/maps" element={<AdminMaps />} />
          <Route path="/admin/resources" element={<AdminResources />} />
          <Route path="/ngo" element={<NGODashboard />} />
          <Route path="/ngo/vaccines" element={<VetVaccines />} />
          <Route path="/ngo/labs" element={<VetLabs />} />
          <Route path="/farmer" element={<FarmerDashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
