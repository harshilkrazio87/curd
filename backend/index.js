import express from "express";
import userRoutes from "./routes/userRoutes.js";
import {PORT,MONGO_URI} from "./config/db.js";
import mongoose from "mongoose";
import dns from "dns"
import cors from "cors";
dns.setServers(["1.1.1.1","8.8.8.8"])

const app = express();
app.use(cors());
app.use(express.json());

app.use("/users",userRoutes);

mongoose.connect(MONGO_URI).then(()=>{
  console.log("Connected to MongoDB");
  app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((err)=>{
  console.error("Failed to connect to MongoDB", err);
});
