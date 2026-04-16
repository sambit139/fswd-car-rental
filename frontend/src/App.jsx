import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';

import Navbar  from './components/Navbar';
import Footer  from './components/Footer';

// Pages
import Home           from './pages/Home';
import Cars           from './pages/Cars';
import Login          from './pages/Login';
import Register       from './pages/Register';
import CarDetails     from './pages/CarDetails';
import Booking        from './pages/Booking';
import BookingHistory from './pages/BookingHistory';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCars     from './pages/admin/ManageCars';
import CarForm        from './pages/admin/CarForm';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        {/* Toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e293b',
              color: '#f1f5f9',
              border: '1px solid #334155',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#1e293b' } },
            error:   { iconTheme: { primary: '#ef4444', secondary: '#1e293b' } },
          }}
        />

        <div className="min-h-screen flex flex-col">
          <Navbar />

          <main className="flex-1">
            <Routes>
              {/* Public */}
              <Route path="/"         element={<Home />} />
              <Route path="/cars"     element={<Cars />} />
              <Route path="/cars/:id" element={<CarDetails />} />
              <Route path="/login"    element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected (auth required) */}
              <Route path="/book/:id"  element={<ProtectedRoute><Booking /></ProtectedRoute>} />
              <Route path="/bookings"  element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />

              {/* Admin only */}
              <Route path="/admin"             element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/cars"         element={<AdminRoute><ManageCars /></AdminRoute>} />
              <Route path="/admin/cars/new"     element={<AdminRoute><CarForm /></AdminRoute>} />
              <Route path="/admin/cars/:id/edit" element={<AdminRoute><CarForm /></AdminRoute>} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
