import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const Dashboard = () => {
  const [formData, setFormData] = useState({
    personal_number: '',
    business_number: '',
    email: '',
    location_name: '',
    latitude: 0,
    longitude: 0,
  });
  const [customers, setCustomers] = useState([]);
  const [showCustomers, setShowCustomers] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [agent, setAgent] = useState(null);
  const navigate = useNavigate();
  // Fetch agent profile
  useEffect(() => {
    const fetchAgent = async () => {
      const token = localStorage.getItem('access_token');
      if (!token) {
        setError('Please log in.');
        navigate('/login');
        return;
      }
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/profile/', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAgent(response.data);
      } catch (err) {
        setError('Failed to fetch agent info.');
        navigate('/login');
      }
    };
    fetchAgent();
  }, [navigate]);
  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Get geolocation
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Geolocation:', position.coords);
          setFormData({
            ...formData,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          setMessage('Location captured successfully.');
        },
        (err) => {
          console.error('Geolocation Error:', err);
          setError('Failed to get location: ' + err.message);
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };
  // Submit customer data
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('access_token');
    if (!token) {
      setError('Please log in.');
      return;
    }
    const phoneRegex = /^\+\d{10,15}$/;
    if (!phoneRegex.test(formData.personal_number)) {
      setError("Personal number must start with '+' followed by 10-15 digits.");
      return;
    }
    if (!phoneRegex.test(formData.business_number)) {
      setError("Business number must start with '+' followed by 10-15 digits.");
      return;
    }
    if (!formData.location_name) {
      setError('Location name is required.');
      return;
    }
    if (formData.latitude === 0 || formData.longitude === 0) {
      setError('Please capture valid coordinates.');
      return;
    }
    const payload = {
      personal_number: formData.personal_number,
      business_number: formData.business_number,
      email: formData.email || null,
      location_name: formData.location_name,
      latitude: Number(formData.latitude),
      longitude: Number(formData.longitude),
    };
    console.log('Submitting Payload:', payload);
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/customers/', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      setMessage('Customer added successfully.');
      setFormData({
        personal_number: '',
        business_number: '',
        email: '',
        location_name: '',
        latitude: 0,
        longitude: 0,
      });
    } catch (err) {
      console.error('Error Response:', err.response?.data);
      setError(
        err.response?.data?.personal_number?.[0] ||
        err.response?.data?.business_number?.[0] ||
        err.response?.data?.location_name?.[0] ||
        err.response?.data?.coordinates?.[0] ||
        'Failed to add customer: ' + (err.response?.data?.detail || err.message)
      );
    }
  };
  // Toggle customer list
  const handleViewCustomers = async () => {
    if (showCustomers) {
      setShowCustomers(false);
      return;
    }
    const token = localStorage.getItem('access_token');
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/customers/', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomers(response.data);
      setShowCustomers(true);
    } catch (err) {
      setError('Failed to fetch customers.');
    }
  };
  // View customer details
  const handleViewCustomer = async (id) => {
    const token = localStorage.getItem('access_token');
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/customers/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSelectedCustomer(response.data);
    } catch (err) {
      setError('Failed to fetch customer details.');
    }
  };
  // Logout
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setMessage('Logged out successfully');
    setTimeout(() => navigate('/login'), 1000);
  };
  return (
    <div>
      <h2>Agent Dashboard</h2>
      {agent ? (
        <div>
          <p>Username: {agent.username}</p>
          <p>Email: {agent.email}</p>
        </div>
      ) : (
        <p>Loading agent info...</p>
      )}
      <button onClick={() => navigate('/profile')}>View Full Profile</button>
      <button onClick={handleLogout} style={{ marginLeft: '10px' }}>Logout</button>
      <h3>Add Customer</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Personal Number (e.g., +2341234567890):</label>
          <input
            type="text"
            name="personal_number"
            value={formData.personal_number}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Business Number (e.g., +2349876543210):</label>
          <input
            type="text"
            name="business_number"
            value={formData.business_number}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Email (Optional):</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Location Name:</label>
          <input
            type="text"
            name="location_name"
            value={formData.location_name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <button type="button" onClick={handleGetLocation}>
            Get Current Location
          </button>
          <p>Latitude: {formData.latitude}, Longitude: {formData.longitude}</p>
        </div>
        <button type="submit">Add Customer</button>
      </form>
      {message && <p>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <h3>Customers</h3>
      <button onClick={handleViewCustomers}>
        {showCustomers ? 'Hide Customers' : 'View Customers'}
      </button>
      {showCustomers && (
        <div>
          {customers.length > 0 ? (
            <ul>
              {customers.map((customer) => (
                <li key={customer.id}>
                  {customer.personal_number} - {customer.location_name}
                  <button onClick={() => handleViewCustomer(customer.id)} style={{ marginLeft: '10px' }}>
                    View Details
                  </button>
                  <button
                    onClick={() => navigate(`/edit-customer/${customer.id}`)}
                    style={{ marginLeft: '10px' }}
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No customers added yet.</p>
          )}
        </div>
      )}
      {selectedCustomer && (
        <div>
          <h3>Customer Details</h3>
          <p>Personal Number: {selectedCustomer.personal_number}</p>
          <p>Business Number: {selectedCustomer.business_number}</p>
          <p>Email: {selectedCustomer.email || 'N/A'}</p>
          <p>Location Name: {selectedCustomer.location_name}</p>
          <p>Latitude: {selectedCustomer.latitude}</p>
          <p>Longitude: {selectedCustomer.longitude}</p>
          <button onClick={() => setSelectedCustomer(null)}>Close</button>
        </div>
      )}
    </div>
  );
};
export default Dashboard;