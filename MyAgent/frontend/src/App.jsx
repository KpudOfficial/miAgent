import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './auth/components/Signup';
import Login from './auth/components/Login';
import Dashboard from './users/Dashboard'
import Profile from './users/Profile';
import EditCustomer from './users/customers/EditCustomer';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = !!localStorage.getItem('access_token');
  return isLoggedIn ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="App">
        <h1>My Agent</h1>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-customer/:id"
            element={
              <ProtectedRoute>
                <EditCustomer />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;