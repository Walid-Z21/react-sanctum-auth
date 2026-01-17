import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate, Outlet } from 'react-router-dom';
export default function ProtectedRoute() {
    const {loading,user}=useAuth();
    
    if(loading) return <p>Loading...</p>
    if(!user) return <Navigate to="/login" replace/>

    return <Outlet/>
    
  
}
