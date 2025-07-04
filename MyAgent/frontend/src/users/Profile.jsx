 import { useState, useEffect } from 'react';
    import axios from 'axios';
    const Profile = () => {
      const [profile, setProfile] = useState(null);
      const [error, setError] = useState('');
      useEffect(() => {
        const fetchProfile = async () => {
          const token = localStorage.getItem('access_token');
          if (!token) {
            setError('Please log in to view your profile.');
            return;
          }
          try {
            const response = await axios.get('http://127.0.0.1:8000/api/profile/', {
              headers: { Authorization: `Bearer ${token}` },
            });
            setProfile(response.data);
          } catch (err) {
            setError('Failed to fetch profile. Please log in again.');
          }
        };
        fetchProfile();
      }, []);
      return (
        <div>
          <h2>Profile</h2>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {profile ? (
            <div>
              <p>Username: {profile.username}</p>
              <p>Email: {profile.email}</p>
            </div>
          ) : (
            !error && <p>Loading...</p>
          )}
        </div>
      );
    };
    export default Profile;