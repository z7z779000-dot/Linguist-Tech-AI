import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import axios from 'axios'
import Dashboard from './Dashboard'

function Login({ setAuth, setUserData }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'register';
    const payload = isLogin ? { email, password } : { name, email, password };

    try {
      const response = await axios.post(`http://localhost:8000/api/v1/users/${endpoint}`, payload);
      if(isLogin) {
        // نأخذ بيانات المستخدم اللي رجعت من السيرفر
        setUserData(response.data.user || { name: 'User' }); 
        setAuth(true);
      } else {
        setIsLogin(true);
        setMessage('Success! You can login now.');
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <div style={loginContainer}>
      <div style={loginBox}>
        <h2 style={{ color: '#2d3436', marginBottom: '10px' }}>Linguist Tech</h2>
        <p style={{ color: '#636e72', marginBottom: '20px' }}>{isLogin ? 'Welcome back! Please login' : 'Create your account'}</p>
        
        {message && <div style={msgBox}>{message}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && <input type="text" placeholder="Full Name" style={inputS} value={name} onChange={(e)=>setName(e.target.value)} required />}
          <input type="email" placeholder="Email Address" style={inputS} value={email} onChange={(e)=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" style={inputS} value={password} onChange={(e)=>setPassword(e.target.value)} required />
          <button type="submit" style={mainBtn}>{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>
        
        <p style={{ marginTop: '20px', cursor: 'pointer', color: '#0984e3' }} onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New here? Create account" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

// الستايلات الاحترافية
const loginContainer = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#dfe6e9' };
const loginBox = { backgroundColor: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 15px 35px rgba(0,0,0,0.1)', width: '380px', textAlign: 'center' };
const inputS = { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '10px', border: '1px solid #dfe6e9', outline: 'none' };
const mainBtn = { width: '100%', padding: '12px', backgroundColor: '#6c5ce7', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' };
const msgBox = { padding: '10px', backgroundColor: '#ffeaa7', borderRadius: '8px', color: '#d63031', marginBottom: '15px' };

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={!isAuthenticated ? <Login setAuth={setIsAuthenticated} setUserData={setUserData} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard user={userData} /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App