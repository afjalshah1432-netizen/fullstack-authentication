import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
dotenv.config();
import cnnDb from "./cnn/db.js";
import studentRoutes from "./routes/studentRoutes.js"

const app=express();
app.use(cors());
app.use(helmet({
    crossOriginResourcePolicy:false
}));
app.use(express.json());
app.use("/uploads",express.static("uploads"));
cnnDb();

app.use("/api/student",studentRoutes);


app.listen(process.env.PORT,()=>{
    console.log(`server runs at ${process.env.PORT}`);
})