let express = require("express");
let router=express.Router();
let User =require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
let passport=require("passport");
const { saveredirectUrl } = require("../middleware.js");
const userController=require("../controller/user.js");


//signup
router.route("/signup")
.get((userController.signupgetRoute))
.post(wrapAsync(userController.signupPostRoute));

//login
router.route("/login")
.get(userController.loginGetRoute)
.post(saveredirectUrl,
  passport.authenticate("local", {failureRedirect:"/login",failureFlash:true}),(userController.loginPostRoute));


//Logout-Route

router.get("/logout",userController.logoutRoute);

module.exports=router;