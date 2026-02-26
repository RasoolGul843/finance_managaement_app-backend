const express = require("express");
const { getUserInfoController, updateUserInfoController } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();


////////////----------- get user info route -----------////////
router.get("/getuser",authMiddleware, getUserInfoController)

////////////----------- update  user info route -----------////////

router.put("/updateuser",authMiddleware,updateUserInfoController)



module.exports = router;