import User from "../models/Users";
import bcrypt from "bcryptjs";


//POST /api/users/register
export const registerUser = async (req, res) => {

    try{
        const { name, email, password } = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({ message: "Please fill in all fields" });
        }
         
        const existingUser = await User.findOne({ email });
        if(existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        //hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user =  await User.create({
            name,
            email,
            password: hashedPassword,
        });
        res.status(201).json({
            name: user.name,
            email: user.email,  
            message: "User registered successfully" });



    }catch(error) {
        res.status(500).json({ message: "Server error" });
    }
   



}

