import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Routes, Route, useNavigate, Navigate} from "react-router-dom";
import Login from './pages/Login';
import SettingsPages from './pages/SettingsPages';
import Profile from './pages/Profile';
import Signup from './pages/Signup';
import HomePage from './pages/HomePage';
import { useAuthStore } from './store/useAuthStore';
import { Loader } from 'lucide-react';
import {Toaster} from 'react-hot-toast';
import { useThemeStore } from './store/useThemeStore';

function App() {
  const {authUser,checkAuth,isCheckingAuth,onlineUsers} = useAuthStore()
  const {theme} = useThemeStore()

  console.log({onlineUsers});


  useEffect(() => {
    checkAuth()
  },[checkAuth])

  console.log({authUser});

  if(isCheckingAuth && !authUser) {
     return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }
  

  return (
    <>
    <div data-theme={theme}>
      <Navbar/>
      <Routes>
        <Route path="/" element={authUser ? <HomePage/> : <Navigate to={"/login"}/>} />
        <Route path="/signup" element={!authUser? <Signup/> : <Navigate to={"/"}/>} />
        <Route path="/login" element={!authUser? <Login/> : <Navigate to={"/"}/>} />
        <Route path="/settings" element={<SettingsPages/>} />
        <Route path="/profile" element={authUser? <Profile/> : <Navigate to={"/login"}/>} />
      </Routes>
    </div>

    <Toaster/>
    </>
  )
}

export default App
