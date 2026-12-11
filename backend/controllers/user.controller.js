
import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"  
import config from "../config/config.js"
import {z} from "zod"
export const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  // 1. Define validation schema
    const userSchema = z.object({
      firstName: z.string().min(3, {
        message: "First name must be at least 3 characters"
      }),

      lastName: z.string().min(3, {
        message: "Last name must be at least 3 characters"
      }),

      email: z.string().email({
        message: "Invalid email address"
      }),

      password: z.string().min(6, {
        message: "Password must be at least 6 characters"
      })
    });
  const validateData=userSchema.safeParse(req.body)
  if(!validateData.success){
    return res.status(400).json({errors :validateData.error.issues.map(err=>err.message)})
  }



  const hashedPassword=await bcrypt.hash(password,10);
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ error: "User already exists" });
  } 
  const newUser = new User({ firstName, lastName, email, password:
    hashedPassword
   });

  try {
    console
    await newUser.save();
    res.status(201).json({ message: "User created successfully", user: newUser });
  }
  catch(err){
    res.status(500).json({message:"errror in signup"})
  }

}

export const login = async (req, res) => {
  const { email, password } = req.body;
  try{
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid password" });
    }
// Generate a JWT token
    const token = jwt.sign({ userId: user._id },
      config.JWT_SECRET, { expiresIn: '1h' });

      const cookieOptions = {
        expires : new Date(Date.now() + 3600000), // 1 hour
        httpOnly: true, // Cookie accessible only by the server
        secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
        sameSite: 'strict', // Prevent CSRF attacks
      };
      res.cookie("jwt", token, cookieOptions);
    res.status(200).json({ message: "Login successful", user, token });

  }
  catch(err){
    res.status(500).json({message:"errror in login"})
  }

}

export const logout = (req, res) => {

  try{
    
    res.clearCookie("jwt");
    res.status(200).json({ message: "Logout successful" });
  }
  catch(err){
    res.status(500).json({message:"errror in logout"})
  console.log(err)
  }
}


export const purchases = async (req, res) => {
  const userId = req.userId; // Assuming you have a way to get the authenticated user's ID
  try{
    const purchases = await Purchase.find({ userId });

    let purchasedCourses = [];
    for(let i=0;i<purchases.length;i++){
      const course = await Course.findById(purchases[i].courseId);
      purchasedCourses.push(course);
    }
    res.status(200).json({ purchases: purchasedCourses });
  } catch (error) {
    console.error("Error fetching purchases:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}