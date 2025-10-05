let User =require("../models/user.js");
let passport=require("passport");


module.exports.signupgetRoute=(req,res)=>{
    res.render("user/signup.ejs");

};

module.exports.signupPostRoute=async(req,res,next)=>{

    try{
  let {username,email,password}=req.body;
  const newUser=new User({email,username});
  const registerUser=await User.register(newUser,password);
  console.log(registerUser);
  req.login(registerUser,(err)=>{
    if(err) return next(err);
    req.flash("success","Welcome to wanderlust")
    res.redirect("/listings");
  })
    }
    catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }

};


module.exports.loginGetRoute=(req,res,next)=>{
    res.render("user/login.ejs");
}

module.exports.loginPostRoute=async(req,res)=>{
req.flash("success","Welcome back to Wanderlust");
let redirectUrl=res.locals.redirectUrl || "/listings";
res.redirect(redirectUrl);
};


module.exports.logoutRoute=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
          return  next(err);
        }
        req.flash("success","you are Logged out ");
        res.redirect("/listings");
    })
}
