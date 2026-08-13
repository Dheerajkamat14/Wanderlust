const mongoose = require("mongoose");
const path = require("path");

const Listing = require("../models/listing.js");
const initData = require("./data.js");
if(process.env.NODE_ENV !== "production") { 
    require("dotenv").config({
         path: path.join(__dirname, "../.env")
    });}


const Mongo_URL = process.env.MONGO_URL;

console.log("Mongo URL:", Mongo_URL);

async function main() {

    await mongoose.connect(Mongo_URL);

    console.log("Database connection successful");

    await initDB();

    await mongoose.connection.close();

    console.log("Database connection closed");
}

const initDB = async () => {

    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6a7b2c1a56291fb0cdbc53e9"
    }));

    await Listing.insertMany(initData.data);

    console.log("Data was initialized");
};

main().catch((err) => {
    console.log(err);
});