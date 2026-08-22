import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import About from './pages/About';
import Land from './pages/Land';
import Flat from './pages/Flat';
import House from './pages/House';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminLand from './pages/admin/AdminLand';
import AdminFlat from './pages/admin/AdminFlat';
import AdminHouse from './pages/admin/AdminHouse';
import AdminContact from './pages/admin/AdminContact';
import AdminChat from './pages/admin/AdminChat';
import ChatWidget from './components/ChatWidget';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <Router>
          <ScrollToTop />
          <LoadingScreen />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1a1a1a',
                color: '#fff',
                border: '1px solid #7f1d1d',
              },
            }}
          />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Navbar />
                  <Home />
                  <Footer />
                  <ChatWidget />
                </>
              }
            />
            <Route
              path="/about"
              element={
                <>
                  <Navbar />
                  <About />
                  <Footer />
                  <ChatWidget />
                </>
              }
            />
            <Route
              path="/land"
              element={
                <>
                  <Navbar />
                  <Land />
                  <Footer />
                  <ChatWidget />
                </>
              }
            />
            <Route
              path="/flat"
              element={
                <>
                  <Navbar />
                  <Flat />
                  <Footer />
                  <ChatWidget />
                </>
              }
            />
            <Route
              path="/house"
              element={
                <>
                  <Navbar />
                  <House />
                  <Footer />
                  <ChatWidget />
                </>
              }
            />
            <Route
              path="/contact"
              element={
                <>
                  <Navbar />
                  <Contact />
                  <Footer />
                  <ChatWidget />
                </>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/profile"
              element={
                <>
                  <Navbar />
                  <Profile />
                </>
              }
            />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="land" element={<AdminLand />} />
              <Route path="flat" element={<AdminFlat />} />
              <Route path="house" element={<AdminHouse />} />
              <Route path="contact" element={<AdminContact />} />
              <Route path="chat" element={<AdminChat />} />
            </Route>
          </Routes>
        </Router>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
