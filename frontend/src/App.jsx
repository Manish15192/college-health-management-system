import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Layouts
import DoctorLayout from './layouts/DoctorLayout';
import StudentLayout from './layouts/StudentLayout';
import AuthLayout from './layouts/AuthLayout';

// Doctor Pages
import DoctorDashboard from './pages/doctor/Dashboard';
import Appointments from './pages/doctor/Appointments';
import Reports from './pages/doctor/Reports';
import Medicines from './pages/doctor/Medicines';
import DoctorLogin from './pages/doctor/DoctorLogin';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import BookAppointment from './pages/student/BookAppointment';
import StudentReports from './pages/student/Reports';
import StudentLogin from './pages/student/StudentLogin';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import './App.css';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Doctor Routes */}
          <Route path="/doctor" element={<DoctorLayout />}>
            <Route index element={<DoctorDashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="reports" element={<Reports />} />
            <Route path="medicines" element={<Medicines />} />
          </Route>

          {/* Student Routes */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="book-appointment" element={<BookAppointment />} />
            <Route path="reports" element={<StudentReports />} />
          </Route>

          {/* Login Routes */}
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/doctor/login" element={<DoctorLogin />} />

          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/student/login" replace />} />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/student/login" replace />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
