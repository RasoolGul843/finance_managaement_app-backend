

/////////----------- get user info -----------////////

const userModel = require("../models/userModel");

const getUserInfoController = async (req, res) => {
try{
    ////////// find user by id ---------////////
    const user =await userModel.findById({_id:req.user.id});
    ////////  validation for user ---------////////
    if(!user){
        return res.status(400).send({
            success: false,
            message: "User not found"
        })
    }
    ////////// hashing the password ---------////////
    user.password = undefined;
    user.confirmPassword = undefined;

    res.status(200).send({
        success: true,
        message: "User info get successfully",
        user
    })

}
catch(error){
    console.log(error);
 res.status(500).send({
        success: false,
        message: "Error get api",
        error
    })
}

}
//////////----------- update user info controller -----------////////

const updateUserInfoController =async (req,res)=>{
    try{
     /////////////-------------- user finf by id
        const user = await userModel.findById(
            {_id:req.user.id},
          
        )
        /////////// validation for user ---------////////
        if(!user){
            return res.status(400).send({
                success: false,
                message: "User not found"
            })
        }
        /////////// update user info ---------////////
        const {userName,email,phoneNumber} = req.body;
        user.userName = userName || user.userName;
        user.email = email || user.email;
        user.phoneNumber = phoneNumber || user.phoneNumber;
       

        await user.save();
        res.status(200).send({
            success: true,
            message: "User info updated successfully",
            user
        })
    }
    catch(error){
        }    console.log(error);
 res.status(500).send({
        success: false,
        message: "Error update api",
        error
    })
}
////////////----------- export the module -----------////////
module.exports={ getUserInfoController ,updateUserInfoController};