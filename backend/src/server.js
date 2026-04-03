import express from 'express'
import dotenv from 'dotenv'
import cookieParser from "cookie-parser";
import cors from 'cors'

import authRoutes from './routes/authRoutes.js'
import messageRoutes from './routes/messageRoutes.js'
import connectDB from './lib/db.js'
import { app,server } from './lib/socket.js';
import path from 'path'

dotenv.config()


const port = process.env.PORT
const __dirname = path.resolve()

await connectDB()

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true,
}))

app.use('/api/auth',authRoutes);
app.use('/api/messages',messageRoutes);

if (process.env.NODE_ENV === "production") {
  // Serve static files from frontend
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // FIXED: catch-all route
  app.get("/*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"));
  });
}


server.listen(port,() => {
    console.log("server is lisiting on port:" + port);
})


