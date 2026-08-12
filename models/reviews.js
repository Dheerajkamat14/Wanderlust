const mongoose = require("mongoose");
const schema=mongoose.Schema;
const model=mongoose.model;


const reviewSchema = new schema({
    rating:{
        type:Number,
        min:0,
        max:5,
        required:true,
    },
    comment:{
        type:String,
        required:true,
        trim: true,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
    },
    author:{
        type:schema.Types.ObjectId,
        ref:"User",
        
    },
});


const Review =model("Review",reviewSchema);

module.exports=Review;