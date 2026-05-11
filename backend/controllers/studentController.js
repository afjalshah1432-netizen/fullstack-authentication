import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const register=async(req,res)=>{
    try{
        const {name,email,password,cpassword,city,fees}=req.body;
        const file=req.file;
        console.log(file);
        if(!file){
            return res.status(400).send({msg:"please select file"});
        }
        const exist=await Student.findOne({email});
        if(exist){
            return res.status(400).send({msg:"student already exists"})
        }
        if(password!==cpassword){
            return res.status(400).send({msg:"password does not match"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const totalFees=60000;
        const dueFees=totalFees-fees;
        const student=new Student({name,email,password:hashedPassword,city,fees,dueFees,profilePicPath:file?file.path:""});
        await student.save();
        return res.status(200).send({msg:"student register successfully"});
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'api/student/register' server internal error"})
    }
}


export const login=async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(email=="admin321@gmail.com" && password==process.env.ADMINPASSWORD){
            return res.status(200).send({msg:"admin login successful",user:{email,role:"admin"}});
        }
        const user=await Student.findOne({email});
        if(!user){
            return res.status(400).send({msg:"student not exists please register"})
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).send({msg:"password does not match"})
        }
        const token=jwt.sign({email},process.env.JWTSECRET,{expiresIn:"1d"});
        const userWithoutPassword=await Student.findOne({email}).select("-password");
        return res.status(200).send({msg:"student login successfully",token,user:userWithoutPassword});

    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'api/student/login' server internal error"});
    }
}

export const portal=async(req,res)=>{
    try{
        if(!req.user){
            return res.status(400).send({msg:"token not decoded"});
        }
        const data=await Student.findOne({email:req.user.email});
        if(!data){
            return res.status(400).send({msg:"data is not available"});
        }
        return res.status(200).send(data);
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'api/student/portal' server internal error"});
    }
}

export const dash=async(req,res)=>{
    try{
        let {page,limit,search,city}=req.query;
        page=parseInt(page);
        limit=parseInt(limit);
        let skip=(page-1)*limit;
        let query={};
        if(search){
            query.name={$regex:search, $options:"i"}
        }
        if(city){
            query.city=city
        }
        const data=await Student.find(query).skip(skip).limit(limit);
        const totalStudent=await Student.countDocuments();
        const totalPayment=await Student.aggregate([{$group:{_id:null,totalFees:{$sum:"$fees"}}}]);
        const totalDue=await Student.aggregate([{$group:{_id:null,totalDue:{$sum:"$dueFees"}}}]);
        console.log(totalPayment);
        let totalFees=totalPayment[0].totalFees;
        let totalDues=totalDue[0].totalDue;
        return res.status(200).send({msg:"pagination data is here",totalStudent,page,limit,data,totalDues,totalFees});

    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'api/student/dash' server internal error"});
    }
}

export const dashData=async(req,res)=>{
    try{
        const data=await Student.find();
        if(data==[]){
            return res.status(400).send({msg:"data is empty"})
        }
        return res.status(200).send(data);
    }
    catch(err){
        console.log(err);
        console.log(err.message);
        return res.status(500).send({msg:"'api/student/dash-data' server internal error"});
    }
}