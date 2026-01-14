import { Router } from "express";
import { getProfile, getUser, Login, updateProfile, userControllesResgister } from "../controllers/user.controllers.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

// import isAuthenticated from "../middleware/isAuthenticated.js";
// import upload from "../middleware/multer.js";

const router=Router()

router.post("/signup",userControllesResgister)
router.post("/login",Login)
router.get("/user-get",isAuthenticated,getUser)
// router.put("/profile-update",isAuthenticated,upload.single("profileImg"),updateProfile)
// router.get("/getprofile",isAuthenticated,getProfile)


export default router;