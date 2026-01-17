// src/components/Register.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // optional, for redirect
import api from '../api';
import { useAuth } from '../context/AuthContext';
export default function Register() {
  const {register}=useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // if using React Router

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await register({
        name,
        email,
        password,
        password_confirmation: passwordConfirmation, // ← must match Laravel's "confirmed" rule
      });

      console.log('Registration successful:', res.data);
      // Optional: redirect to dashboard or show success message
      navigate('/'); 
    } catch (error) {
      console.error('Registration failed:', error.response?.data);
      alert(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full Name"
        required
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <input
        type="password"
        value={passwordConfirmation}
        onChange={(e) => setPasswordConfirmation(e.target.value)}
        placeholder="Confirm Password"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}