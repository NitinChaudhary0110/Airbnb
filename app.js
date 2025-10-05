if(process.env.NODE_ENV !="production"){
require('dotenv').config();
}



let express = require("express");
// getting-started.js
const mongoose = require('mongoose');


let listingsRoutes=require("./routes/listings.js");
let reviewRoutes=require("./routes/reviews.js");
let userRouter=require("./routes/user.js");
//session flash requirement
let session=require("express-session");
const MongoStore = require('connect-mongo');
let flash = require('connect-flash');

//paaport requirement
let passport=require("passport");
let User=require("./models/user.js");
let LocalStrategy=require("passport-local");



let path = require("path");
let app = express();
let port = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));


let methodOverride = require('method-override');
app.use(methodOverride('_method'));

//ejs-mate
ejsMate = require('ejs-mate');
app.engine('ejs', ejsMate);

//Static file
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "public")));



const db_Url=process.env.ATLASDB_URL;
//DATABASE Connection
main().then((res) => {
    console.log("connect suscessfuly")
})
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect(db_Url);
}



const store=MongoStore.create({
    mongoUrl:db_Url,
    crypto:{
        secret:process.env.SECRECT
    },
    touchAfter:24*3600,
});

store.on("error",()=>{
    console.log("Error in mongoose session store",err);
})

//session 
const sessionoptions={
    store,
  secret: process.env.SECRECT,
  resave: false,
  saveUninitialized: true,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
}




app.use(session(sessionoptions));
app.use(flash());

//passport configuration
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
// use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currentUser=req.user;//made current user available in all ejs file
    next();
})
//------Route-------//

// app.get("/demo",async(req,res)=>{
//     let fakerUser=new User({
//         email:"Student@gmail.com",
//         username:"delta-student"
//     });
//    let registerUser=await User.register(fakerUser,"helloWold");
//    res.send(registerUser);
// })

app.use("/listings",listingsRoutes);
app.use("/listings/:id/reviews",reviewRoutes);
app.use("/",userRouter);



//Error Handling Middleware
app.use((err, req, res, next) => {
    let { statuscode = 500, message = "Something went wrong" } = err;
    res.status(statuscode).render("error.ejs", { message });
})

app.listen(port, () => {
    console.log(`Server start at port ${port}`);
})