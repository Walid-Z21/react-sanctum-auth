import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";


const AuthContext=createContext();

export const AuthProvider=({children})=>{
    const [user,setUser]=useState('');
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState('');
    useEffect(() => {
  const fetchUser = async () => {
    try {
      setLoading(true);
      const res = await api.get('/user');
      setUser(res.data.data);
    } catch (err) {
      // Only log non-401 errors
      if (err.response?.status !== 401) {
        console.error("Unexpected auth error:", err);
      }
      // Always set user to null on error (including 401)
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  fetchUser();
}, []);

       const login = async (credentials) => {
    try {
      setLoading(true);
      setError("");
      const response = await api.post("/login", credentials);
      setUser(response.data.data);
      return response.data.data
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Invalid email or password");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async (credentials) => {
    try {
      setLoading(true);
      setError("");
      const response = await api.post("/register", credentials);
      setUser(response.data.data);
    } catch (err) {
      if (err.response?.status === 422) {
        const errors = err.response.data.errors;
        setError(Object.values(errors).flat()[0]);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);
      await api.post("/logout");
      setUser(null);
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoading(false);
    }
  }; 

    return(
        <AuthContext.Provider value={{loading,error,user,login,register,logout}}>
            {children}
        </AuthContext.Provider>
    )

}

export const useAuth = () =>useContext(AuthContext);