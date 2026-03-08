import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Layouts
import AdminLayout from './layouts/AdminLayout';
import ParentLayout from './layouts/ParentLayout';
import VolunteerLayout from './layouts/VolunteerLayout';

// Auth
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/auth/Login';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminStudents from './pages/admin/Students';
import AdminStudentDetails from './pages/admin/StudentDetails';
import AdminGenerateUser from './pages/admin/GenerateUser';
import AdminSchedule from './pages/admin/Schedule';
import AdminClasses from './pages/admin/Classes';
import AdminCreateClass from './pages/admin/CreateClass';
import AdminClassDetails from './pages/admin/ClassDetails';
import AdminAttendancePanel from './pages/admin/AttendancePanel';
import AdminAnnouncements from './pages/admin/Announcements';
import AdminAddAnnouncement from './pages/admin/AddAnnouncement';
import AdminQRCode from './pages/admin/QRCode';
import AdminParents from './pages/admin/Parents';
import AdminVolunteers from './pages/admin/Volunteers';
import AdminAISchedule from './pages/admin/AISchedule';
import AdminSettings from './pages/admin/SystemSettings';

// Shared
import Forum from './pages/shared/Forum';
import AnnouncementDetails from './pages/shared/AnnouncementDetails';
import Messages from './pages/shared/Messages';

// Parent pages
import ParentDashboard from './pages/parent/Dashboard';
import ParentSchedule from './pages/parent/Schedule';
import ParentClassList from './pages/parent/ClassList';
import ParentClassDetails from './pages/parent/ClassDetails';
import ParentReportAbsence from './pages/parent/ReportAbsence';
import ParentAttendance from './pages/parent/Attendance';
import ParentAnnouncements from './pages/parent/ParentAnnouncements';
import ParentAlertSettings from './pages/parent/ParentAlertSettings';
import ParentLongAbsence from './pages/parent/ParentLongAbsence';

// Volunteer pages
import VolunteerDashboard from './pages/volunteer/Dashboard';
import VolunteerStudents from './pages/volunteer/VolunteerStudents';
import VolunteerStudentDetails from './pages/volunteer/VolunteerStudentDetails';
import VolunteerClasses from './pages/volunteer/VolunteerClasses';
import VolunteerClassDetails from './pages/volunteer/VolunteerClassDetails';
import VolunteerAttendance from './pages/volunteer/VolunteerAttendance';
import VolunteerSchedule from './pages/volunteer/VolunteerSchedule';
import VolunteerAnnouncements from './pages/volunteer/VolunteerAnnouncements';
import VolunteerReportAbsence from './pages/volunteer/VolunteerReportAbsence';
import VolunteerQRScanner from './pages/volunteer/VolunteerQRScanner';
import VolunteerNewReport from './pages/volunteer/VolunteerNewReport';
import VolunteerReports from './pages/volunteer/VolunteerReports';
import AlertExamples from './components/testowane/AlertExamples';

function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role === 'admin' || user?.role === 'superadmin') return <Navigate to="/admin" replace />;
  if (user?.role === 'parent') return <Navigate to="/parent" replace />;
  return <Navigate to="/volunteer" replace />;
}

function Admin({ page }: { page: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
      <AdminLayout>{page}</AdminLayout>
    </ProtectedRoute>
  );
}

function Parent({ page }: { page: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={['parent']}>
      <ParentLayout>{page}</ParentLayout>
    </ProtectedRoute>
  );
}

function Volunteer({ page }: { page: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={['volunteer']}>
      <VolunteerLayout>{page}</VolunteerLayout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />

          {/* Admin */}
          <Route path="/admin" element={<Admin page={<AdminDashboard />} />} />
          <Route path="/admin/users" element={<Admin page={<AdminUsers />} />} />
          <Route path="/admin/users/generate" element={<Admin page={<AdminGenerateUser />} />} />
          <Route path="/admin/students" element={<Admin page={<AdminStudents />} />} />
          <Route path="/admin/students/:id" element={<Admin page={<AdminStudentDetails />} />} />
          <Route path="/admin/schedule" element={<Admin page={<AdminSchedule />} />} />
          <Route path="/admin/classes" element={<Admin page={<AdminClasses />} />} />
          <Route path="/admin/classes/new" element={<Admin page={<AdminCreateClass />} />} />
          <Route path="/admin/classes/:id" element={<Admin page={<AdminClassDetails />} />} />
          <Route path="/admin/classes/:id/qr" element={<Admin page={<AdminQRCode />} />} />
          <Route path="/admin/attendance" element={<Admin page={<AdminAttendancePanel />} />} />
          <Route path="/admin/announcements" element={<Admin page={<AdminAnnouncements />} />} />
          <Route path="/admin/announcements/new" element={<Admin page={<AdminAddAnnouncement />} />} />
          <Route path="/admin/announcements/:id" element={<Admin page={<AnnouncementDetails />} />} />
          <Route path="/admin/parents" element={<Admin page={<AdminParents />} />} />
          <Route path="/admin/volunteers" element={<Admin page={<AdminVolunteers />} />} />
          <Route path="/admin/ai-schedule" element={<Admin page={<AdminAISchedule />} />} />
          <Route path="/admin/forum" element={<Admin page={<Forum />} />} />
          <Route path="/admin/messages" element={<Admin page={<Messages />} />} />
          <Route path="/admin/settings" element={<Admin page={<AdminSettings />} />} />

          {/* Parent */}
          <Route path="/parent" element={<Parent page={<ParentDashboard />} />} />
          <Route path="/parent/schedule" element={<Parent page={<ParentSchedule />} />} />
          <Route path="/parent/classes" element={<Parent page={<ParentClassList />} />} />
          <Route path="/parent/classes/:id" element={<Parent page={<ParentClassDetails />} />} />
          <Route path="/parent/absence" element={<Parent page={<ParentReportAbsence />} />} />
          <Route path="/parent/long-absence" element={<Parent page={<ParentLongAbsence />} />} />
          <Route path="/parent/attendance" element={<Parent page={<ParentAttendance />} />} />
          <Route path="/parent/announcements" element={<Parent page={<ParentAnnouncements />} />} />
          <Route path="/parent/announcements/:id" element={<Parent page={<AnnouncementDetails />} />} />
          <Route path="/parent/forum" element={<Parent page={<Forum />} />} />
          <Route path="/parent/contact" element={<Parent page={<Messages />} />} />
          <Route path="/parent/alert-settings" element={<Parent page={<ParentAlertSettings />} />} />

          {/* Volunteer */}
          <Route path="/volunteer" element={<Volunteer page={<VolunteerDashboard />} />} />
          <Route path="/volunteer/students" element={<Volunteer page={<VolunteerStudents />} />} />
          <Route path="/volunteer/students/:id" element={<Volunteer page={<VolunteerStudentDetails />} />} />
          <Route path="/volunteer/classes" element={<Volunteer page={<VolunteerClasses />} />} />
          <Route path="/volunteer/classes/:id" element={<Volunteer page={<VolunteerClassDetails />} />} />
          <Route path="/volunteer/attendance" element={<Volunteer page={<VolunteerAttendance />} />} />
          <Route path="/volunteer/scan-qr" element={<Volunteer page={<VolunteerQRScanner />} />} />
          <Route path="/volunteer/reports/new" element={<Volunteer page={<VolunteerNewReport />} />} />
          <Route path="/volunteer/reports" element={<Volunteer page={<VolunteerReports />} />} />
          <Route path="/volunteer/schedule" element={<Volunteer page={<VolunteerSchedule />} />} />
          <Route path="/volunteer/announcements" element={<Volunteer page={<VolunteerAnnouncements />} />} />
          <Route path="/volunteer/forum" element={<Volunteer page={<Forum />} />} />
          <Route path="/volunteer/messages" element={<Volunteer page={<Messages />} />} />
          <Route path="/volunteer/absence" element={<Volunteer page={<VolunteerReportAbsence />} />} />

          {/* Testy */}
          <Route path="/test/alerty" element={<AlertExamples name="Staś" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
