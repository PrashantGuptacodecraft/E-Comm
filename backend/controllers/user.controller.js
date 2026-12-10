
import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
export const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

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