// import React, { useState, FormEvent } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!formData.email.trim() || !formData.password.trim()) {
//       setError('Please fill in both email and password');
//       return;
//     }
//     try {
//       const response = await axios.post('http://localhost:8000/api/login/', formData, {
//         headers: { 'Content-Type': 'application/json' },
//         withCredentials: true,
//       });
//       if (response.status === 200) {
//         localStorage.setItem('token', response.data.token);
//         navigate('/dashboard');
//       } else {
//         setError(response.data.error || 'Login failed');
//       }
//     } catch (err) {
//       setError(err.response?.data?.error || 'Network error or invalid credentials');
//     }
//   };
//   return (
//     <form className="form-container" onSubmit={handleSubmit}>
//       {error && <p className="form-error">{error}</p>}
//       <div className="form-group">
//         <label className="form-label">Email</label>
//         <input
//           className="form-input"
//           name="email"
//           type="email"
//           placeholder="Eg myname@gmail.com"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label className="form-label">Password</label>
//         <input
//           className="form-input"
//           name="password"
//           type="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-actions">
//         <input className="btn-primary" type="submit" value="Login" />
//         <p onClick={()=>navigate('/')}>Don't have an account? <button className='btn-primary'>Signup</button></p>
//       </div>
//     </form>
//   );
// };
// export default Login;



import React, { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./miagent_auth.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      setError("Please fill in both email and password");
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:8000/api/login/",
        formData,
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
      } else {
        setError(response.data.error || "Login failed");
      }
    } catch (err: any) {
      setError(err.response?.data?.error || "Network error or invalid credentials");
    }
  };

  return (
    <div className="auth-page">
      <form className="form-container" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        {error && <p className="form-error">{error}</p>}

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            name="email"
            type="email"
            placeholder="Eg myname@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <input className="btn-primary" type="submit" value="Login" />
          <p>
            Don’t have an account?
            <span onClick={() => navigate("/")}> Signup</span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
