// import React, { useState, ChangeEvent, FormEvent } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// const Signup = () => {
//     const baseUrl = 'http://localhost:8000';
//   const [submitted, setSubmitted] = useState(false);
//   const [userInfo, setUserInfo] = useState({
//     username: '',
//     email: '',
//     password: '',
//     cpassword: '',
//     passcode: '',
//     cpasscode: '',
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const validateStep1 = () => {
//     if (userInfo.username.trim().length <= 3) {
//       setError('Enter a valid username (more than 3 characters)');
//       return false;
//     }
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(userInfo.email.trim())) {
//       setError('Enter a valid email');
//       return false;
//     }
//     if (userInfo.password.trim().length < 8) {
//       setError('Password must be at least 8 characters');
//       return false;
//     }
//     if (userInfo.password !== userInfo.cpassword) {
//       setError('Password and confirm password must match');
//       return false;
//     }
//     setError('');
//     return true;
//   };
//   const validateStep2 = () => {
//     const passcodeRegex = /^\d{6}$/;
//     if (!passcodeRegex.test(userInfo.passcode)) {
//       setError('Passcode must be exactly 6 digits');
//       return false;
//     }
//     if (userInfo.passcode !== userInfo.cpasscode) {
//       setError('Passcode and confirm passcode must match');
//       return false;
//     }
//     setError('');
//     return true;
//   };
//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     setUserInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };
//   const handleNextClick = () => {
//     if (validateStep1()) {
//       setSubmitted(true);
//     }
//   };
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!validateStep1() || !validateStep2()) {
//       return;
//     }
//     const payload = {
//       name: userInfo.username,
//       email: userInfo.email,
//       password: userInfo.password,
//       passcode: userInfo.passcode,
//     };
//     try {
//       const response = await axios.post(`${baseUrl}/api/register/`, payload, {
//         headers: { 'Content-Type': 'application/json' },
//       });
//       if (response.status === 201) {
//         localStorage.setItem('token', response.data.token);
//         navigate('/dashboard');
//       } else {
//         setError(response.data.errors || 'Registration failed');
//       }
//     } catch (err) {
//       setError(err.response?.data?.errors || 'Network error');
//       console.log(err)
//     }
//   };
//   return (
//     <form className="form-container" onSubmit={handleSubmit}>
//       {error && <p className="form-error">{error}</p>}
//       <div className="form-group">
//         <label className="form-label">Username</label>
//         <input
//           className="form-input"
//           name="username"
//           type="text"
//           placeholder="Eg Chitoh Ninson"
//           value={userInfo.username}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label className="form-label">Email</label>
//         <input
//           className="form-input"
//           name="email"
//           type="email"
//           placeholder="Eg myname@gmail.com"
//           value={userInfo.email}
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
//           value={userInfo.password}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label className="form-label">Confirm Password</label>
//         <input
//           className="form-input"
//           name="cpassword"
//           type="password"
//           value={userInfo.cpassword}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       {!submitted && (
//         <div className="form-actions">
//           <button className="btn-primary" type="button" onClick={handleNextClick}>
//             Next
//           </button>
//         </div>
//       )}
//       {submitted && (
//         <section className="form-step-two">
//           <div className="form-group">
//             <label className="form-label">Passcode</label>
//             <input
//               className="form-input"
//               name="passcode"
//               type="password"
//               value={userInfo.passcode}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-group">
//             <label className="form-label">Confirm Passcode</label>
//             <input
//               className="form-input"
//               name="cpasscode"
//               type="password"
//               value={userInfo.cpasscode}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="form-actions">
//             <input className="btn-primary" type="submit" value="Submit" />
//             <p onClick={()=>navigate('/login')}>Already have an Account <span className='btn-primary'>Login</span></p>
//           </div>
//         </section>
//       )}
//     </form>
//   );
// };
// export default Signup;





import React, { useState, ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./miagent_auth.css";

const Signup = () => {
  const baseUrl = "http://localhost:8000";
  const [submitted, setSubmitted] = useState(false);
  const [userInfo, setUserInfo] = useState({
    username: "",
    email: "",
    password: "",
    cpassword: "",
    passcode: "",
    cpasscode: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validateStep1 = () => {
    if (userInfo.username.trim().length <= 3) {
      setError("Enter a valid username (more than 3 characters)");
      return false;
    }
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailRegex.test(userInfo.email.trim())) {
      setError("Enter a valid email");
      return false;
    }
    if (userInfo.password.trim().length < 8) {
      setError("Password must be at least 8 characters");
      return false;
    }
    if (userInfo.password !== userInfo.cpassword) {
      setError("Password and confirm password must match");
      return false;
    }
    setError("");
    return true;
  };

  const validateStep2 = () => {
    const passcodeRegex = /^\\d{6}$/;
    if (!passcodeRegex.test(userInfo.passcode)) {
      setError("Passcode must be exactly 6 digits");
      return false;
    }
    if (userInfo.passcode !== userInfo.cpasscode) {
      setError("Passcode and confirm passcode must match");
      return false;
    }
    setError("");
    return true;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUserInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleNextClick = () => {
    if (validateStep1()) setSubmitted(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateStep1() || !validateStep2()) return;

    const payload = {
      name: userInfo.username,
      email: userInfo.email,
      password: userInfo.password,
      passcode: userInfo.passcode,
    };

    try {
      const response = await axios.post(`${baseUrl}/api/register/`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      if (response.status === 201) {
        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
      } else {
        setError(response.data.errors || "Registration failed");
      }
    } catch (err: any) {
      setError(err.response?.data?.errors || "Network error");
    }
  };

  return (
    <div className="auth-page">
      <form className="form-container" onSubmit={handleSubmit}>
        <h1>Create Your Account</h1>
        {error && <p className="form-error">{error}</p>}

        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            className="form-input"
            name="username"
            type="text"
            placeholder="Eg Chitoh Ninson"
            value={userInfo.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            name="email"
            type="email"
            placeholder="Eg myname@gmail.com"
            value={userInfo.email}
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
            value={userInfo.password}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Confirm Password</label>
          <input
            className="form-input"
            name="cpassword"
            type="password"
            value={userInfo.cpassword}
            onChange={handleChange}
            required
          />
        </div>

        {!submitted && (
          <div className="form-actions">
            <button className="btn-primary" type="button" onClick={handleNextClick}>
              Next
            </button>
          </div>
        )}

        {submitted && (
          <section className="form-step-two">
            <div className="form-group">
              <label className="form-label">Passcode</label>
              <input
                className="form-input"
                name="passcode"
                type="password"
                value={userInfo.passcode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Passcode</label>
              <input
                className="form-input"
                name="cpasscode"
                type="password"
                value={userInfo.cpasscode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <input className="btn-primary" type="submit" value="Submit" />
              <p>
                Already have an account?
                <span onClick={() => navigate("/login")}> Login</span>
              </p>
            </div>
          </section>
        )}
      </form>
    </div>
  );
};

export default Signup;
