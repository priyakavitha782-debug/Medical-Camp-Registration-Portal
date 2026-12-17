import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/Home/HomePage';
import CampDetailsPage from './pages/CampDetails/CampDetailsPage';
import RegistrationPage from './pages/Registration/RegistrationPage';
import ContactPage from './pages/Contact/ContactPage';
import AdminDashboardPage from './pages/Admin/AdminDashboardPage';

/**
 * Root application router connecting the four Level 1 pages
 * inside a shared Layout (Navbar + Footer).
 */
function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/camp-details" element={<CampDetailsPage />} />
        <Route path="/registration" element={<RegistrationPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}

export default App;
