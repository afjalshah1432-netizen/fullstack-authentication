import express from "express";
import { dash, dashData, login, portal, register } from "../controllers/studentController.js";
import auth from "../middlewars/auth.js";
import upload from "../middlewars/multer.js";

const router=express.Router();

router.post("/register",upload.single("file"),register);
router.post("/login",login);
router.get("/portal",auth,portal);
router.get("/dash",dash);
router.get("/dash-data",dashData);

export default router;