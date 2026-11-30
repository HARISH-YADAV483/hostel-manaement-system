import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Mess from './pages/Mess';
import Complaint from './pages/Complaint';
import Chatroom from './pages/Chatroom';
import Facilities from './pages/Facilities';
import Superfood from './pages/Superfood';
import Pro from './pages/Pro';
import Contribute from './pages/Contribute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/mess" element={<Mess />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/chatroom" element={<Chatroom />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/superfood" element={<Superfood />} />
          <Route path="/pro" element={<Pro />} />
          <Route path="/contribute" element={<Contribute />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
