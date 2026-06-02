import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import DepartmentReport from './pages/DepartmentReport';

function AppLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <Sidebar />
      <main style={{ marginLeft: 220, minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <AppLayout><Dashboard /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/employees" element={
            <ProtectedRoute>
              <AppLayout><EmployeeList /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/employees/new" element={
            <ProtectedRoute>
              <AppLayout><EmployeeForm /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/employees/:id/edit" element={
            <ProtectedRoute>
              <AppLayout><EmployeeForm /></AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/report" element={
            <ProtectedRoute>
              <AppLayout><DepartmentReport /></AppLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
