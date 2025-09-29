function AdminRoute({ children }) {
  const role = localStorage.getItem('role');
  return role === 'admin' ? children : <Home />;
}

import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import LostAndFound from './pages/LostAndFound';
import Home from './pages/Home';
import ReportItem from './pages/ReportItem';


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/lost-found" element={<LostAndFound />} />
        <Route path="/report" element={
          <AdminRoute><ReportItem /></AdminRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
