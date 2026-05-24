import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import LandingPage      from './pages/LandingPage'
import LoginPage        from './pages/auth/LoginPage'
import RegisterPage     from './pages/auth/RegisterPage'
import CustomerDashboard from './pages/customer/Dashboard'
import ProviderDashboard from './pages/provider/Dashboard'
import AdminDashboard   from './pages/admin/Dashboard'
import ServicesPage     from './pages/ServicesPage'
import BookingPage      from './pages/BookingPage'
import ChatPage         from './pages/ChatPage'
import ProfilePage      from './pages/ProfilePage'
import ProviderProfile  from './pages/ProviderProfile'
import NotFound         from './pages/NotFound'

const ProtectedRoute = ({ children, role }) => {
  const { user, isAuthenticated } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (role && user?.role !== role) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/"        element={<LandingPage />} />
      <Route path="/login"   element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/provider/:id" element={<ProviderProfile />} />

      <Route path="/dashboard" element={
        <ProtectedRoute role="customer">
          <CustomerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/book/:providerId" element={
        <ProtectedRoute role="customer">
          <BookingPage />
        </ProtectedRoute>
      } />
      <Route path="/chat" element={
        <ProtectedRoute>
          <ChatPage />
        </ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      } />

      <Route path="/provider/dashboard" element={
        <ProtectedRoute role="provider">
          <ProviderDashboard />
        </ProtectedRoute>
      } />

      <Route path="/admin" element={
        <ProtectedRoute role="admin">
          <AdminDashboard />
        </ProtectedRoute>
      } />

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
