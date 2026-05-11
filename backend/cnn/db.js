import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config();

const cnnDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGOURL);
        console.log("mongodb is connected");
    }
    catch(err){
        console.log("mongodb is not connected",err);
    }
}

export default cnnDb;