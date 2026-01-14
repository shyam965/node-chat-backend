import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import userRouter from "./routes/user.route.js"
import messageRouter from "./routes/message.route.js"


import { server, io, app } from "./socket.js";
dotenv.config();

// database 
connectDB()

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);




app.use("/uploads", express.static("uploads"));

app.use("/api/v1/user", userRouter);
app.use("/api/v1/message", messageRouter)

app.get("/", (_, res) => {
  res.json({ message: "ok" })
})

export const getReceiverSocketId=(receiverId)=>{
  return userSocketMap[receiverId]
}
const userSocketMap={}

io.on("connection", (socket) => {
  console.log("user connected", socket.id)
  const userId=socket.handshake.query.userId
  if(userId!== undefined){
    userSocketMap[userId]=socket.id
  }
  io.emit("getOnlineUsers",Object.keys(userSocketMap))
  socket.on("disconnect",()=>{
    console.log("user disconnected",socket._id)
    delete userSocketMap[userId];
    io.emit("getOnlineUsers",Object.keys(userSocketMap))
  })
})

const port = process.env.PORT || 8000
server.listen(port, () => {
  console.log(`server is running on port ${port}`)
})