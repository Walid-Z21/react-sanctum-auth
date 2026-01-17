import { Routes,Route } from "react-router-dom"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import Profile from "./pages/Profile.jsx"
import ProtectedRoute from "./pages/ProtectedRoute.jsx"
function App() {

  return (
    <Routes>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route element={<ProtectedRoute/>}>
        <Route path="/" element={<Profile/>}/>
      </Route>
    </Routes>
  )
}

export default App
