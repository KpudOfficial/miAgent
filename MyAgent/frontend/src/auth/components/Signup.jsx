 import { useState } from 'react';
  import axios from 'axios';
  const Signup = () => {
    const [formData, setFormData] = useState({
      username: '',
      email: '',
      password: '',
      password_confirm: '',
    });
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const response = await axios.post('http://127.0.0.1:8000/api/signup/', formData);
        setMessage(response.data.message); // "User created successfully"
        setErrors({});
        setFormData({ username: '', email: '', password: '', password_confirm: '' });
      } catch (error) {
        if (error.response?.data) {
          setErrors(error.response.data); // Field-specific errors
          setMessage('Signup failed. Please check the errors below.');
        } else {
          setErrors({});
          setMessage('Signup failed. Please try again.');
        }
      }
    };
    return (
      <div>
        <h2>Sign Up</h2>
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
            {errors.username && <p style={{ color: 'red' }}>{errors.username[0]}</p>}
          </div>
          <div>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            {errors.email && <p style={{ color: 'red' }}>{errors.email[0]}</p>}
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
            {errors.password && <p style={{ color: 'red' }}>{errors.password[0]}</p>}
          </div>
          <div>
            <label>Confirm Password:</label>
            <input
              type="password"
              name="password_confirm"
              value={formData.password_confirm}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit">Sign Up</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    );
  };
  export default Signup;