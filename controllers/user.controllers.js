import { User } from "../models/user.model.js"
import bcrypt from "bcrypt";
import genrateAccessToken from "../utils/genrateAccessToken.js";
import mongoose from "mongoose";

export const userControllesResgister = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, password } = req.body


        if (!firstName || !lastName || !email || !phone || !password) {
            return res.status(400).json({ message: "Please fill all fields." })
        }

        const exitinguser = await User.findOne({ email: email })
        if (exitinguser) {
            return res.status(400).json({ message: "Email already exists." })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        // const confirmPasswordhashedPassword = await bcrypt.hash(password, 10)
        const user = new User({
            firstName,
            lastName,
            email,
            phone,
            password: hashedPassword,
            // confirmPassword: confirmPasswordhashedPassword

        })
        await user.save()


        return res.status(201).json({
            message: "User created successfully",
            user

        })

    } catch (error) {
        return res.status(500).json({
            message: "internal server error",
            error: error.message,

            success: false
        })
    }
}


export const Login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Not found user" })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }
        const token = await genrateAccessToken(user._id)
        return res.status(200).json({ message: "Login successfully", user: user, token })


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "internal server error",
            error: error.message,

            success: false

        })
    }
}


export const updateProfile = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        console.log(name, email, phone, "kksk")
        const userId = req.id;

        const updatedData = { name, email, phone };


        if (req.file) {
            updatedData.profileImg = req.file.path;
        }

        const user = await User.findByIdAndUpdate(userId, updatedData, { new: true });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "Profile updated successfully", user });
    } catch (error) {
        return res.status(500).json({ message: "Error updating profile", error: error.message });
    }
};


export const getProfile = async (req, res) => {
    try {
        const id = req.query.id || req.id;

        const result = [
            {
                '$match': {
                    '_id': new mongoose.Types.ObjectId(id)
                }
            }, {
                '$addFields': {
                    '_id': {
                        '$toString': '$_id'
                    }
                }
            }
        ]
        const profile = await User.aggregate(result)
        return res.status(200).json({
            message: "comment fetch successfully", profile
        })

    } catch (error) {
        return res.status(500).json({
            error: error.message,
            success: false
        })
    }
}



// user get 
export const getUser = async (req, res) => {
    try {
        const result = [
            {
                '$addFields': {
                    '_id': {
                        '$toString': '$_id'
                    }
                }
            }
        ]

        const user = await User.aggregate(result)
        return res.status(200).json({
            message: "successfully get user",  data: user
        })
    } catch (error) {
        res.status(500).json({
            error: error.message,
            success: false
        })
    }
}