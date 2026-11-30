import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import CategoryGalleryPage from './pages/CategoryGalleryPage'
import GalleryPage from './pages/GalleryPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminGallery from './pages/admin/AdminGallery'
import AdminEnquiries from './pages/admin/AdminEnquiries'
import AdminSettings from './pages/admin/AdminSettings'
import { AuthProvider } from './context/AuthContext'
import { SettingsProvider } from './context/SettingsContext'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <BrowserRouter>
          <Routes>
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/gallery" element={<ProtectedRoute><AdminGallery /></ProtectedRoute>} />
            <Route path="/admin/enquiries" element={<ProtectedRoute><AdminEnquiries /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />

            {/* Public Routes */}
            <Route path="/" element={<><Navbar /><HomePage /><Footer /><WhatsAppFloat /></>} />
            <Route path="/services" element={<><Navbar /><ServicesPage /><Footer /><WhatsAppFloat /></>} />
            <Route path="/gallery" element={<><Navbar /><GalleryPage /><Footer /><WhatsAppFloat /></>} />
            <Route path="/gallery/:slug" element={<><Navbar /><CategoryGalleryPage /><Footer /><WhatsAppFloat /></>} />
            <Route path="/about" element={<><Navbar /><AboutPage /><Footer /><WhatsAppFloat /></>} />
            <Route path="/contact" element={<><Navbar /><ContactPage /><Footer /><WhatsAppFloat /></>} />
          </Routes>
        </BrowserRouter>
      </SettingsProvider>
    </AuthProvider>
  )
}
