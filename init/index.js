const mongoose = require('mongoose');
let Listing=require("../models/listing.js");
let initData=require("./data.js");


main().then((res)=>{
    console.log("connect suscessfuly")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Airbnb');
}

const initDb = async()=>{
    await Listing.deleteMany({});
   initData.data= initData.data.map((obj)=>({...obj,owner:"68cd2e688ce38b7239a8af33"}));
    await Listing.insertMany(initData.data);
    console.log("data saved");
}

initDb();