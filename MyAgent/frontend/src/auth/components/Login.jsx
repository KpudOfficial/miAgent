 import { useState } from 'react';
  import axios from 'axios';
  import { useNavigate } from 'react-router-dom';
  const Login = () => {
    const [formData, setFormData] = useState({
      username: '',
      password: '',
    });
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/login/', formData);
        const { access, refresh } = response.data;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
        setMessage('Login successful!');
        setTimeout(() => navigate('/dashboard'), 1000); // Redirect to dashboard
      } catch (error) {
        setMessage(error.response?.data?.detail || 'Login failed');
      }
    };
    return (
      <div>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Username:</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    );
  };
  export default Login;