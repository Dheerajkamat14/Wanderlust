const mongoose = require("mongoose");
const Listing= require("../models/listing.js");
const initData = require("./data.js");

require("dotenv").config();
const Mongo_URL = process.env.MONGO_URL;



main()
.then(()=>{
    console.log("Database connection successfull");
}).catch((err)=>{
    console.log(err);
})

async function main(){
   await  mongoose.connect(Mongo_URL);

}


const initDB = async ()=>{
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
};

initDB();