import mongoose from "mongoose";

const studentSchame=new mongoose.Schema({
    name:{
        type:String,
        minLength:3,
        maxLength:12,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true,
        minLength:10,
        maxLength:22,
        lowercase:true,
        match:/^[a-z]+[0-9]+@[a-z]+\.[a-z]+/
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    city:{
        type:String,
        minLength:3,
        maxLength:15,
        required:true,
        trim:true
    },
    fees:{
        type:Number,
        min:0,
        max:60000,
        required:true,
    },
    dueFees:{
        type:Number,
        required:true
    },
    role:{
        type:String,
        required:true,
        default:"student",
        enum:["student","admin"]
    },
    profilePicPath:{
        type:String
    }
})

export default mongoose.model("Student1",studentSchame);