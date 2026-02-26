const { hash } = require("bcryptjs");
const userModel = require("../models/userModel");
const bcrypt=require("bcryptjs");
 const jwt=require("jsonwebtoken");

//////////----------controller for registration ---------////////
const registertionController = async (req, res) => {
    try {

        const {
            userName,
            email,
            phoneNumber,
            dateOfBirth,
            password,
            confirmPassword,
            profileImage
        } = req.body;

        
        //////////--------- check required fields --------////////////
        if (!userName || !email || !phoneNumber || !dateOfBirth || !password || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        //////////--------- password match check --------////////////
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }

        
        //////////---------check existing user --------////////////
        const existing = await userModel.findOne({ email });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }




        /////////--------- hashing the password -------////////
        const salt = bcrypt.genSaltSync(10);
        const hashpassward = bcrypt.hashSync(password, salt);
        //////////---------create new user--------////////////
        const user = await userModel.create({
            userName,
            email,
            phoneNumber,
            dateOfBirth,
            password:hashpassward,
            confirmPassword:hashpassward,
            profileImage   ///------ if not sent → default image will be used ------////
        });

        return res.status(200).json({
            success: true,
            message: "User registered successfully",
            user
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Registration failed",
            error: error.message
        });
    }
};

//////////----------controller for login ---------////////

const loginController = async (req, res) => {
    try {

        const { email, password } = req.body;

        // validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        
        //////////----------check user exist ---------////////
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        
        //////////---------- check password ---------////////
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        ////////// generate token  ---------////////
   

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );
        
        //////////---------- login success---------////////
        user.password = undefined;
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};

//////////----------------export the module ---------/////////
module.exports = { registertionController, loginController };