import React from 'react'
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export default function Profile() {
    const {user,logout}=useAuth()
    const navigate=useNavigate()
    const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const res = await logout('/logout');
      console.log('Logged out:');
      // Redirect or update auth state
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error.response?.data);
    }
  };
    if (!user) return null; // safety

  return (
    <div>Profile
        <p>{user.email}</p>
        <p>{user.name}</p>
        <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
