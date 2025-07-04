import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
const EditCustomer = () => {
const { id } = useParams();
const navigate = useNavigate();
const [formData, setFormData] = useState({
    personal_number: '',
    business_number: '',
    email: '',
    location_name: '',
    latitude: 0,
    longitude: 0,
});
const [message, setMessage] = useState('');
const [error, setError] = useState('');
// Fetch customer data
useEffect(() => {
    const fetchCustomer = async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
        setError('Please log in.');
        navigate('/login');
        return;
    }
    try {
        const response = await axios.get(`http://127.0.0.1:8000/api/customers/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
        });
        setFormData(response.data);
    } catch (err) {
        setError('Failed to fetch customer.');
        navigate('/dashboard');
    }
    };
    fetchCustomer();
}, [id, navigate]);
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
// Submit updated customer data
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
    const response = await axios.put(`http://127.0.0.1:8000/api/customers/${id}/`, payload, {
        headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        },
    });
    setMessage('Customer updated successfully.');
    setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
    console.error('Error Response:', err.response?.data);
    setError(
        err.response?.data?.personal_number?.[0] ||
        err.response?.data?.business_number?.[0] ||
        err.response?.data?.location_name?.[0] ||
        err.response?.data?.coordinates?.[0] ||
        'Failed to update customer: ' + (err.response?.data?.detail || err.message)
    );
    }
};
return (
    <div>
    <h2>Edit Customer</h2>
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
            value={formData.email || ''}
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
        <button type="submit">Update Customer</button>
        <button onClick={() => navigate('/dashboard')} style={{ marginLeft: '10px' }}>
        Cancel
        </button>
    </form>
    {message && <p>{message}</p>}
    {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
);
};
export default EditCustomer;