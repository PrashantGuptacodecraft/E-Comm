import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
// import {z} from "zod"
import { v2 as cloudinary } from 'cloudinary';
dotenv.config();
const app = express(); 
import fileUpload from "express-fileupload"; 
const PORT = process.env.PORT || 3000;
const MONGODB_URL = process.env.MONGODB_URL;
import courseRoutes from "./routes/course.routes.js";
import userRoutes from "./routes/user.routes.js";

try {
  await mongoose.connect(MONGODB_URL);
} catch (error) {
  console.error("Error connecting to MongoDB:", error);
}

app.use(express.json());
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: '/tmp/',
}))

//define routes
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/course", courseRoutes);


cloudinary.config({ 
        cloud_name: process.env.Claude_name, 
        api_key: process.env.Claude_api_key, 
        api_secret: process.env.Claude_api_secret // Click 'View API Keys' above to copy your API secret
    });


app.get("/", (req, res) => {  
  res.send("Hello, World!");
});

app.listen(PORT, () => {  
  console.log(`Server is running on http://localhost:${PORT}`);
});