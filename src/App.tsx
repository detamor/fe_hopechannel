import { useState } from 'react';
import { AuthProvider, useAuth } from './lib/auth-context';
import Sidebar from './components/layout/Sidebar';
import Login from './pages/auth/login';
import Signup from './pages/auth/signup';
import Dashboard from './pages/dashboard';
import EmployeeList from './pages/employees/employeeList';
import { LeaveRequest } from './pages/leave/LeaveRequest';
import { AttendanceOffice } from './pages/attendance/AttendanceOffice';
import { ProgramList } from './pages/programs/ProgramList';
import { HRCalendar } from './pages/calendar/HRCalendar';
import { MusicDashboard } from './pages/music/MusicDashboard';
import { Settings } from './pages/settings/Settings';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigate = (page: string, id?: string) => {
    setCurrentPage(page);
  };

  // If not authenticated, show auth pages
  if (!isAuthenticated) {
    // Simple routing for auth pages - you can enhance this with hash routing
    const hash = window.location.hash;
    if (hash === '#signup') {
      return <Signup />;
    }
    return <Login />;
  }

  // Main application with sidebar
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      
      <main className="flex-1 overflow-y-auto">
        {/* Route to different pages based on currentPage */}
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'employees/list' && <EmployeeList onNavigate={handleNavigate} />}
        {currentPage === 'leave/request' && <LeaveRequest />}
        {currentPage === 'attendance/office' && <AttendanceOffice />}
        {currentPage === 'programs/list' && <ProgramList />}
        {currentPage === 'calendar' && <HRCalendar />}
        {currentPage === 'music/arrangement' && <MusicDashboard />}
        {currentPage === 'settings' && <Settings />}
        
        {/* Add more page routes as needed */}
        {!['dashboard', 'employees/list', 'leave/request', 'attendance/office', 'programs/list', 'calendar', 'music/arrangement', 'settings'].includes(currentPage) && (
          <div className="p-8">
            <div className="text-center py-12">
              <h2 className="mb-2">Halaman {currentPage}</h2>
              <p className="text-slate-600">Halaman ini sedang dalam pengembangan</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
