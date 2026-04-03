import {create} from 'zustand'
import {axiosInstance} from '../lib/axios.js'
import toast from 'react-hot-toast'
import {io} from "socket.io-client"
// import { data } from 'react-router-dom'

const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:3000" : "/";

export const useAuthStore = create((set,get) => ({
  authUser: null,
  isSignedUp: false,
  isLoggedIn: false,
  isUpdatedProfile: false,
  isCheckingAuth: true,
  onlineUsers: [],
  socket: null,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check")
      set({authUser: res.data })
      get().connectSocket()
    } catch (error) {
        console.log("Error in checkAuth:", error);
      set({ authUser: null });  
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async(data) => {
    set({isSignedUp:true})
    try {
        // here passed the data which user send us 
        const res = await axiosInstance.post("/auth/register",data)
        set({authUser: res.data});
        toast.success("Account created succesfully")
        get().connectSocket()
    } catch (error) {
        toast.error(error.response.data.message);
    } finally {
      set({ isSignedUp: false });
    }
  },

  login: async(data) => {
    set({isLoggedIn: true});
    try {
      const res = await axiosInstance.post("/auth/login",data)
      set({authUser:res.data})
      toast.success("Logged in succesfully")
      get().connectSocket()
    } catch (error) {
      toast.error(error.response.data.message);
    } finally{
      set({ isLoggedIn: false });
    }
  },

  logout: async() => {
    try {
      await axiosInstance.post("/auth/logout")
      set({ authUser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket()
    } catch (error) {
      toast.error(error.response.data.message); 
    }
  },

  updateProfile: async(data) => {
    set({isUpdatedProfile:true})
    try {
      const res = await axiosInstance.put("/auth/update-profile",data)
      set({authUser:res.data});
      toast.success("Profile updated successfully"); 
    } catch (error) {
      console.log("error in update profile:", error);
      toast.error(error.response.data.message); 
    } finally{
      set({ isUpdatedProfile: false });
    }
  },

  connectSocket: () => {
    const {authUser} = get()
    if(!authUser || get().socket?.connected) return;

    const socket = io(BASE_URL, {
      query: {
        userId: authUser._id
      },
    });

    socket.connect()
    set({socket: socket})

    socket.on("getOnlineUsers", (userIds) => {
      set({onlineUsers: userIds})
    });
  },
  disconnectSocket: () => {
    if(get().socket?.connected) get().socket.disconnect();
  }
}))